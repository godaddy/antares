import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';
import assume from 'assume';
import { ComposedExample } from '../examples/composed';
import { DefaultExample } from '../examples/default';
import { ControlledExample } from '../examples/controlled';
import { MultipleExample } from '../examples/multiple';
import { FormExample } from '../examples/form';
import { InvalidExample } from '../examples/invalid';
import { InteriorExample } from '../examples/interior';
import { NestedPopoverExample } from '../examples/nested-popover';

describe('@godaddy/antares', function antares() {
  describe('#Select', function selectSuite() {
    it('keeps field typography on both trigger variants without affecting sibling controls', async function triggerTypography() {
      const { container, getByRole } = await render(<InteriorExample />);
      container.style.fontWeight = '300';
      container.style.setProperty('--ux-9wtaa3', 'monospace');
      container.style.setProperty('--ux-hm1ty7', '1.75');
      container.style.setProperty('--font-action-family', 'serif');
      container.style.setProperty('--font-action-weight', '900');
      container.style.setProperty('--font-action-line-height', '3');

      for (const name of [/Coffee/, /Country code/]) {
        const style = getComputedStyle(getByRole('button', { name }).element());
        expect(style.fontFamily).toBe('monospace');
        expect(style.fontWeight).toBe('300');
        expect(parseFloat(style.lineHeight) / parseFloat(style.fontSize)).toBe(1.75);
        expect(style.columnGap).toBe('4px');
      }

      const sibling = getComputedStyle(getByRole('button', { name: 'Clear' }).element());
      expect(sibling.fontFamily).toBe('serif');
      expect(sibling.fontWeight).toBe('900');
      expect(parseFloat(sibling.lineHeight) / parseFloat(sibling.fontSize)).toBe(3);
    });

    it('lets a later consumer class override typography on both trigger variants', async function triggerClassName() {
      const { getByRole } = await render(<InteriorExample triggerClassName="select-trigger-override" />);
      const stylesheet = document.createElement('style');
      stylesheet.textContent = '.select-trigger-override { font-family: monospace; font-weight: 900; line-height: 2; }';
      document.head.append(stylesheet);

      try {
        for (const name of [/Coffee/, /Country code/]) {
          const style = getComputedStyle(getByRole('button', { name }).element());
          expect(style.fontFamily).toBe('monospace');
          expect(style.fontWeight).toBe('900');
          expect(parseFloat(style.lineHeight) / parseFloat(style.fontSize)).toBe(2);
        }
      } finally {
        stylesheet.remove();
      }
    });

    it('opens at least 186px wide and never narrower than a trigger that stands alone', async function standaloneWidth() {
      const { getByRole } = await render(<InteriorExample />);
      const trigger = getByRole('button', { name: /Coffee/ }).element() as HTMLElement;

      for (const width of [120, 320]) {
        trigger.style.inlineSize = `${width}px`;
        await userEvent.click(trigger);

        const popover = getByRole('listbox').element().closest('[data-trigger]') as HTMLElement;
        await expect.poll(() => popover.getBoundingClientRect().width).toBeCloseTo(Math.max(186, width), 0);
        await userEvent.keyboard('{Escape}');
        await expect.element(getByRole('listbox')).not.toBeInTheDocument();
      }
    });

    it('lines up with the whole field when the Select is a control in another field', async function frameWidth() {
      const { getByRole } = await render(<InteriorExample />);
      const trigger = getByRole('button', { name: /Country code/ }).element();
      const frame = getByRole('textbox').element().parentElement as HTMLElement;
      frame.style.inlineSize = '300px';
      frame.style.marginInlineStart = '40px';
      await userEvent.click(trigger);

      const popover = getByRole('listbox').element().closest('[data-trigger]') as HTMLElement;
      await expect.poll(() => popover.getAnimations().length).toBe(0);
      expect(popover.getBoundingClientRect().width).toBeCloseTo(frame.getBoundingClientRect().width, 0);
      expect(popover.getBoundingClientRect().left).toBeCloseTo(frame.getBoundingClientRect().left, 0);
    });

    it('keeps a popover nested in the field anchored to its own button', async function nestedPopover() {
      const { getByRole } = await render(<NestedPopoverExample />);
      const frame = getByRole('group').element() as HTMLElement;
      frame.style.inlineSize = '240px';
      frame.style.marginInlineStart = '40px';
      const help = getByRole('button', { name: 'About roasts' }).element();
      await userEvent.click(help);

      const popover = getByRole('dialog', { name: 'About roasts' }).element().closest('[data-trigger]') as HTMLElement;
      await expect.poll(() => popover.getAnimations().length).toBe(0);
      const button = help.getBoundingClientRect();
      const panel = popover.getBoundingClientRect();
      expect(panel.left + panel.width / 2).toBeCloseTo(button.left + button.width / 2, 0);
      expect(panel.width).toBeLessThan(186);
    });

    it('renders the basic example', async function basicRender() {
      await render(<DefaultExample />);

      const trigger = page.getByRole('button');
      assume(trigger).is.not.equal(null);
    });

    it('preserves the accessible description after selection', async function accessibleDescription() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const trigger = page.getByRole('button');
      await expect.element(trigger).toHaveAccessibleDescription('Select your favorite coffee');

      await user.click(trigger);
      await user.click(page.getByRole('option', { name: 'Espresso' }));

      await expect.element(trigger).toHaveAccessibleName('Espresso Coffee');
      await expect.element(trigger).toHaveAccessibleDescription('Select your favorite coffee');
    });

    it('updates the controlled selection on click', async function controlledInteraction() {
      await render(<ControlledExample />);

      const trigger = page.getByRole('button', { name: /Latte/ });
      await userEvent.setup().click(trigger);

      const espresso = page.getByRole('option', { name: 'Espresso' });
      await userEvent.setup().click(espresso);

      const updated = page.getByRole('button', { name: /Espresso/ });
      assume(updated).is.not.equal(null);
    });

    it('selects an option from a composed interior', async function composedInteraction() {
      await render(<ComposedExample />);

      await userEvent.setup().click(page.getByRole('button', { name: /pick a drink/i }));
      await userEvent.setup().click(page.getByRole('option', { name: 'Tea' }));

      assume(page.getByRole('button', { name: /tea/i })).is.not.equal(null);
    });

    it('toggles items in multiple selection', async function multipleInteraction() {
      await render(<MultipleExample />);

      const trigger = page.getByRole('button');
      await userEvent.setup().click(trigger);

      const espresso = page.getByRole('option', { name: 'Espresso' });
      await userEvent.setup().click(espresso);

      const selected = document.querySelectorAll('[role="option"][data-selected="true"]');
      assume(selected.length).greaterThan(0);
    });

    it('marks the field invalid when a required select fails validation on submit', async function submitInvalid() {
      const { container } = await render(<FormExample />);

      const submit = page.getByRole('button', { name: 'Submit' });
      await userEvent.setup().click(submit);

      const field = container.querySelector('[data-interior="box"]') as HTMLElement;
      assume(field.hasAttribute('data-invalid')).equals(true);
      await expect
        .element(page.getByRole('button', { name: /Pick a drink/ }))
        .toHaveAccessibleDescription('Please select an item in the list.');
    });

    it('marks the field invalid from the controlled isInvalid prop', async function controlledInvalid() {
      const { container } = await render(<InvalidExample />);

      const field = container.querySelector('[data-interior="box"]') as HTMLElement;
      assume(field.hasAttribute('data-invalid')).equals(true);
      await expect
        .element(page.getByRole('button', { name: /Pick a drink/ }))
        .toHaveAccessibleDescription('Please choose a drink');
    });
  });
});
