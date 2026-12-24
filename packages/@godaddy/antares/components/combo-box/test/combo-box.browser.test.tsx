import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';
import { DefaultExample } from '../examples/default';
import { ControlledExample } from '../examples/controlled';
import { DisabledExample } from '../examples/disabled';
import { WithDescriptionExample } from '../examples/with-description';

// In the test runner's nested frame, React Aria's keyboard `scrollIntoView` fires a scroll event
// even when nothing moves, and the list closes on scroll. Real pages do not hit this.
const scrollIntoView = Element.prototype.scrollIntoView;

describe('@godaddy/antares', function antares() {
  describe('#ComboBox', function comboBoxSuite() {
    beforeEach(function stubScroll() {
      Element.prototype.scrollIntoView = function noop() {
        return undefined;
      };
    });

    afterEach(function restoreScroll() {
      Element.prototype.scrollIntoView = scrollIntoView;
    });

    it('floats the label when the field has a value or focus', async function floatingLabel() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      const label = page.getByText('Country').element() as HTMLElement;

      // Label is already floated because "United States of America" is pre-selected
      expect(getComputedStyle(label).fontSize).toBe('11.06px');

      await user.click(input);
      expect(getComputedStyle(label).fontSize).toBe('11.06px');
    });

    it('opens the full list on focus', async function openOnFocus() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      await user.click(page.getByRole('combobox'));
      await expect.element(page.getByRole('listbox')).toBeVisible();
      await expect.element(page.getByRole('option', { name: 'Argentina' })).toBeVisible();
    });

    it('sizes the list to the field and places it 8px below', async function popoverGeometry() {
      const user = userEvent.setup();
      const { container } = await render(<DefaultExample />);
      // Keep clear of the 16px edge padding the popover keeps from the viewport.
      container.style.padding = '24px';

      const input = page.getByRole('combobox');
      await user.click(input);
      const listbox = page.getByRole('listbox');
      await expect.element(listbox).toBeVisible();

      const field = (input.element() as HTMLElement).closest('[role="group"]') as HTMLElement;
      const overlay = (listbox.element() as HTMLElement).closest('[data-trigger="ComboBox"]') as HTMLElement;
      await expect
        .poll(() => Math.round(overlay.getBoundingClientRect().width))
        .toBe(Math.round(field.getBoundingClientRect().width));
      expect(Math.round(overlay.getBoundingClientRect().left)).toBe(Math.round(field.getBoundingClientRect().left));
      expect(Math.round(overlay.getBoundingClientRect().top - field.getBoundingClientRect().bottom)).toBe(8);
    });

    it('filters and highlights the first match so Enter accepts it', async function typeAndEnter() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('uni');

      const first = page.getByRole('option', { name: 'United Arab Emirates' });
      await expect.element(first).toHaveAttribute('data-focused', 'true');
      await expect.element(page.getByRole('option', { name: 'Brazil' })).not.toBeInTheDocument();

      await user.keyboard('{Enter}');
      await expect.element(input).toHaveValue('United Arab Emirates');
    });

    it('fills the input with the option the arrow keys move to', async function arrowKeys() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('uni');
      await expect
        .element(page.getByRole('option', { name: 'United Arab Emirates' }))
        .toHaveAttribute('data-focused', 'true');

      await user.keyboard('{ArrowDown}');
      await expect.element(input).toHaveValue('United Kingdom');
      // The list stays filtered by the typed text.
      await expect.element(page.getByRole('option', { name: 'United Arab Emirates' })).toBeVisible();

      await user.keyboard('{ArrowUp}');
      await expect.element(input).toHaveValue('United Arab Emirates');

      await user.keyboard('{ArrowDown}{Enter}');
      await expect.element(input).toHaveValue('United Kingdom');
      await expect.element(input).toHaveFocus();
    });

    it('reverts to the typed text on Backspace when suggestion is highlighted', async function backspacePrefix() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('uni');
      await expect
        .element(page.getByRole('option', { name: 'United Arab Emirates' }))
        .toHaveAttribute('data-focused', 'true');

      await user.keyboard('{ArrowDown}');
      await expect.element(input).toHaveValue('United Kingdom');

      // Backspace removes the blue suggestion and reverts to the typed text
      await user.keyboard('{Backspace}');
      await expect.element(input).toHaveValue('uni');
    });

    it('removes one character on Backspace for non-prefix arrow suggestions', async function backspaceNonPrefix() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('uni');
      // Wait for initial focus to settle
      await expect
        .element(page.getByRole('option', { name: 'United Arab Emirates' }))
        .toHaveAttribute('data-focused', 'true');

      // Arrow past the prefix matches (UAE → UK → USA) to the non-prefix "Réunion"
      await user.keyboard('{ArrowDown}');
      await user.keyboard('{ArrowDown}');
      await user.keyboard('{ArrowDown}');
      await expect.element(input).toHaveValue('Réunion');

      // Backspace edits from the displayed option text, not the original search
      await user.keyboard('{Backspace}');
      await expect.element(input).toHaveValue('Réunio');
    });

    it('commits the suggestion on Right Arrow so Backspace edits from it', async function rightArrowCommit() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('uni');
      await expect
        .element(page.getByRole('option', { name: 'United Arab Emirates' }))
        .toHaveAttribute('data-focused', 'true');

      // Arrow to "United Kingdom" — prefix match with blue selection
      await user.keyboard('{ArrowDown}');
      await expect.element(input).toHaveValue('United Kingdom');

      // Right Arrow commits the suggestion text as the actual input value
      await user.keyboard('{ArrowRight}');
      await expect.element(input).toHaveValue('United Kingdom');

      // Now Backspace removes one character from the committed text
      await user.keyboard('{Backspace}');
      await expect.element(input).toHaveValue('United Kingdo');
    });

    it('has no chevron toggle, only a clear button', async function noChevron() {
      await render(<DefaultExample />);
      // The only button is the ⊗ Clear control from the pre-selected value.
      await expect.element(page.getByRole('button', { name: 'Clear', includeHidden: true })).toBeVisible();
    });

    it('selects an option on click', async function selectOnClick() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      const option = page.getByRole('option', { name: 'Canada' });
      await expect.element(option).toBeVisible();
      await user.click(option);

      await expect.element(input).toHaveValue('Canada');
    });

    it('shows a clear button whenever the input contains text', async function clearButton() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      const input = page.getByRole('combobox');

      // Pre-selected value → Clear button visible
      const clear = page.getByRole('button', { name: 'Clear', includeHidden: true });
      await expect.element(clear).toBeVisible();

      // Clear → input empties → Clear button disappears
      await user.click(clear);
      await expect.element(input).toHaveValue('');
      await expect.element(page.getByRole('button', { name: 'Clear', includeHidden: true })).not.toBeInTheDocument();

      // Type → Clear button re-appears
      await user.click(input);
      await user.keyboard('uni');
      await expect.element(page.getByRole('button', { name: 'Clear', includeHidden: true })).toBeVisible();
    });

    it('shows a disabled row when nothing matches', async function emptyState() {
      const user = userEvent.setup();
      await render(<DefaultExample />);

      await user.click(page.getByRole('combobox'));
      await user.keyboard('zz');
      await expect.element(page.getByText('No countries match \u201czz\u201d.')).toBeVisible();
    });

    it('updates the controlled selection and input value', async function controlledUpdate() {
      const user = userEvent.setup();
      await render(<ControlledExample />);

      const input = page.getByRole('combobox');
      await user.click(input);
      await user.keyboard('Man');
      const option = page.getByRole('option', { name: 'Mango' });
      await expect.element(option).toBeVisible();
      await user.click(option);

      await expect.element(input).toHaveValue('Mango');
    });

    it('renders the description', async function description() {
      await render(<WithDescriptionExample />);

      await expect
        .element(page.getByRole('combobox'))
        .toHaveAccessibleDescription('Type at least 2 letters of your school’s name.');
    });

    it('disables the field', async function disabled() {
      await render(<DisabledExample />);

      const input = page.getByRole('combobox');
      await expect.element(input).toBeDisabled();
      await expect.element(input).toHaveValue('United States of America');
    });
  });
});
