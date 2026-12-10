import { render } from 'vitest-browser-react';
import { beforeAll, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import assume from 'assume';
import { preloadTestIcons } from '#test/utils/test-helpers.tsx';
import { InteractiveExample } from '../examples/interactive.tsx';
import { DisabledExample } from '../examples/disabled.tsx';
import { OverflowExample } from '../examples/overflow.tsx';
import { ContentBoxHostExample } from '../examples/content-box-host.tsx';
import { VerticalExample } from '../examples/vertical.tsx';

describe('@godaddy/antares', function antares() {
  beforeAll(preloadTestIcons);

  describe('#ProgressSteps', function progressStepsTests() {
    it('moves focus between interactive steps with Tab', async function tabNavigation() {
      const user = userEvent.setup();
      const { container } = await render(<InteractiveExample />);
      container.tabIndex = -1;
      container.focus();
      await expect.element(container).toHaveFocus();

      const cart = page.getByRole('button', { name: '1. Cart' });
      const shipping = page.getByRole('button', { name: '2. Shipping' });

      await user.tab();
      await expect.element(cart).toHaveFocus();

      await user.tab();
      await expect.element(shipping).toHaveFocus();
    });

    it('activates a step with click, firing onPress (currentStep moves)', async function clickActivates() {
      const user = userEvent.setup();
      await render(<InteractiveExample />);

      assume(document.querySelector('[aria-current="step"]')?.textContent).includes('2. Shipping');

      await user.click(page.getByRole('button', { name: '1. Cart' }));
      assume(document.querySelector('[aria-current="step"]')?.textContent).includes('1. Cart');
    });

    it('activates a focused step with the Enter key', async function enterActivates() {
      const user = userEvent.setup();
      await render(<InteractiveExample />);

      const review = page.getByRole('button', { name: '4. Review' });
      await review.element().focus();
      await user.keyboard('{Enter}');
      assume(document.querySelector('[aria-current="step"]')?.textContent).includes('4. Review');
    });

    it('activates a focused step with the Space key', async function spaceActivates() {
      const user = userEvent.setup();
      await render(<InteractiveExample />);

      const payment = page.getByRole('button', { name: '3. Payment' });
      await payment.element().focus();
      await user.keyboard(' ');
      assume(document.querySelector('[aria-current="step"]')?.textContent).includes('3. Payment');
    });

    it('marks disabled steps as disabled and skips them when tabbing', async function disabledSteps() {
      const user = userEvent.setup();
      const { container } = await render(<DisabledExample />);
      container.tabIndex = -1;
      container.focus();
      await expect.element(container).toHaveFocus();

      const payment = page.getByRole('button', { name: '3. Payment' });
      const review = page.getByRole('button', { name: '4. Review' });
      assume(payment.element().hasAttribute('disabled')).equals(true);
      assume(review.element().hasAttribute('disabled')).equals(true);

      const cart = page.getByRole('button', { name: '1. Cart' });
      const shipping = page.getByRole('button', { name: '2. Shipping' });
      const list = page.getByRole('list');

      await user.tab();
      await expect.element(cart).toHaveFocus();
      await user.tab();
      await expect.element(shipping).toHaveFocus();
      // Tabbing past the last enabled step skips both disabled steps and exits the step list.
      await user.tab();
      assume(list.element().contains(document.activeElement)).equals(false);
    });

    it('keeps full titles and scrolls horizontal steps that overflow', async function overflow() {
      const user = userEvent.setup();
      await render(<OverflowExample />);
      const list = page.getByRole('list').element();
      const title = page.getByText(/Choose a domain/).element();
      const previous = page.getByLabelText('Scroll previous');

      assume(title.scrollWidth).is.most(title.clientWidth);
      assume(list.parentElement?.hasAttribute('data-overflow-end')).equals(true);
      await expect.element(previous).toHaveAttribute('disabled');

      await user.click(page.getByLabelText('Scroll next'));
      await expect.element(previous).not.toHaveAttribute('disabled');
    });

    it('has no scroll controls when horizontal steps fit', async function fits() {
      const { innerWidth, innerHeight } = window;
      await page.viewport(1280, 720);
      await render(<OverflowExample maxWidth="1200px" />);

      assume(page.getByLabelText('Scroll next').query()).equals(null);
      await page.viewport(innerWidth, innerHeight);
    });

    it('fits steps without scroll controls in a content-box host', async function contentBoxHost() {
      const { innerWidth, innerHeight } = window;
      await page.viewport(1280, 720);
      await render(<ContentBoxHostExample />);
      const viewport = page.getByRole('list').element().parentElement;
      if (!viewport) throw new Error('Scroll area viewport not found');

      assume(viewport.scrollWidth).is.most(viewport.clientWidth);
      await page.viewport(innerWidth, innerHeight);
    });

    it('names its scroll controls with overflowLabels', async function customOverflowLabels() {
      await render(<OverflowExample overflowLabels={{ previous: 'Anterior', next: 'Siguiente' }} />);

      await expect.element(page.getByLabelText('Siguiente')).toBeVisible();
      await expect.element(page.getByLabelText('Anterior')).toBeVisible();
    });

    it('does not scroll vertical steps', async function vertical() {
      await render(<VerticalExample />);

      assume(page.getByLabelText('Scroll next').query()).equals(null);
      assume(page.getByRole('list').element().parentElement?.tagName).equals('NAV');
    });
  });
});
