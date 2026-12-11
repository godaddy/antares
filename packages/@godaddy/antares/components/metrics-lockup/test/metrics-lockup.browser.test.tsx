import type { CSSProperties } from 'react';
import { render } from 'vitest-browser-react';
import { beforeEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { resetPointer } from '#test/utils/test-helpers.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { WithTrendExample } from '../examples/with-trend.tsx';
import { CompactExample } from '../examples/compact.tsx';
import { PlaygroundExample } from '../examples/metrics-lockup-playground.tsx';

describe('@godaddy/antares', function antares() {
  beforeEach(resetPointer);
  describe('#MetricsLockup', function metricsLockupTests() {
    it('renders title, value, and description', async function rendersBasic() {
      const { getByText } = await render(<DefaultExample />);

      await expect.element(getByText('Total Revenue')).toBeVisible();
      await expect.element(getByText('$1,234.56')).toBeVisible();
      await expect.element(getByText('vs. last month')).toBeVisible();
    });

    it('mutes the title and description from the surrounding text color', async function passiveText() {
      const { getByText } = await render(
        <div style={{ color: 'rgb(255, 255, 255)', '--ux-1m9ys0v': 'rgb(118, 118, 118)' } as CSSProperties}>
          <DefaultExample />
        </div>
      );
      const probe = document.createElement('span');
      probe.style.color = 'color-mix(in oklch, transparent, rgb(255, 255, 255) 60%)';
      document.body.append(probe);
      const expected = getComputedStyle(probe).color;
      probe.remove();

      expect(getComputedStyle(getByText('Total Revenue').element()).color).toBe(expected);
      expect(getComputedStyle(getByText('vs. last month').element()).color).toBe(expected);
    });

    it('shows tooltip on focus of info trigger', async function showsTooltip() {
      const { container, getByRole } = await render(<DefaultExample />);
      container.tabIndex = -1;
      container.focus();
      await expect.element(container).toHaveFocus();

      await userEvent.keyboard('{Tab}');
      await expect.element(getByRole('button', { name: 'More information' })).toHaveFocus();
      await expect
        .element(getByRole('tooltip'))
        .toHaveTextContent('The total revenue across all products for the selected period.');
    });

    it('pins tooltip open on click and unpins on second click', async function pinsTooltip() {
      const { getByRole } = await render(<DefaultExample />);
      const button = getByRole('button', { name: 'More information' });

      await userEvent.click(button);

      await expect.element(getByRole('tooltip')).toBeVisible();

      // tooltip stays visible even without focus/hover
      await userEvent.tab();
      await expect.element(getByRole('tooltip')).toBeVisible();

      // second click unpins
      await userEvent.click(button);

      await expect.element(getByRole('tooltip')).not.toBeInTheDocument();
    });

    it('hides tooltip on Escape', async function hidesOnEscape() {
      const { container, getByRole } = await render(<DefaultExample />);
      container.tabIndex = -1;
      container.focus();
      await expect.element(container).toHaveFocus();

      await userEvent.keyboard('{Tab}');

      await expect.element(getByRole('button', { name: 'More information' })).toHaveFocus();
      await expect.element(getByRole('tooltip')).toBeVisible();

      await userEvent.keyboard('{Escape}');

      await expect.element(getByRole('tooltip')).not.toBeInTheDocument();
    });

    it('renders trend icon for positive trend', async function rendersTrendPositive() {
      const { container, getByRole, getByText } = await render(<WithTrendExample />);

      await expect.element(getByRole('heading', { level: 3, name: 'Conversion Rate' })).toBeVisible();
      await expect.element(getByText('+3.2% vs. last month')).toBeVisible();
      expect(container.innerHTML).toContain('data-trend="positive"');
    });

    it('renders trend icon for negative trend', async function rendersTrendNegative() {
      const { container } = await render(<CompactExample />);

      expect(container.innerHTML).toContain('data-trend="negative"');
    });

    it('renders trend icon for neutral trend', async function rendersTrendNeutral() {
      const { container } = await render(<PlaygroundExample trend="neutral" />);

      expect(container.innerHTML).toContain('data-trend="neutral"');
    });

    it('renders the compact value and description side by side below the title', async function rendersCompactInline() {
      const { getByText } = await render(<CompactExample />);
      const title = getByText('Sessions').element().getBoundingClientRect();
      const value = getByText('8,021').element().getBoundingClientRect();
      const description = getByText('-12% vs. last week').element().getBoundingClientRect();

      expect(value.top).toBeGreaterThanOrEqual(title.bottom);
      expect(description.left).toBeGreaterThan(value.right);
      expect(description.top).toBeLessThan(value.bottom);
      expect(description.bottom).toBeGreaterThan(value.top);
    });

    it('renders a numeric zero on its own', async function rendersZeroValue() {
      const { container, getByText, getByRole } = await render(<PlaygroundExample title="" value={0} description="" />);

      await expect.element(getByText('0', { exact: true })).toBeVisible();
      await expect.element(getByRole('button')).not.toBeInTheDocument();
      expect(container.textContent).toBe('0');
    });
  });
});
