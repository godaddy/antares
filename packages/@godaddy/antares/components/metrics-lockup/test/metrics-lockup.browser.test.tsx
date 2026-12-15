import type { CSSProperties } from 'react';
import { render } from 'vitest-browser-react';
import { beforeEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { preloadTestIcons, resetPointer, resolveColor } from '#test/utils/test-helpers.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { WithInfoExample } from '../examples/with-info.tsx';
import { WithTrendExample } from '../examples/with-trend.tsx';
import { CompactExample } from '../examples/compact.tsx';
import { PlaygroundExample } from '../examples/metrics-lockup-playground.tsx';
import { OtherTooltipExample } from '../examples/other-tooltip.tsx';
import { OpenInfoTooltipExample } from '../examples/open-info-tooltip.tsx';

function trendIcon(container: HTMLElement, icon: string) {
  const element = container.querySelector(`svg[data-icon="${icon}"]`);
  if (!element) throw new Error(`Trend icon ${icon} not found`);
  return element;
}

describe('@godaddy/antares', function antares() {
  beforeEach(resetPointer);
  describe('#MetricsLockup', function metricsLockupTests() {
    it('renders title, value, and description', async function rendersBasic() {
      const { getByRole, getByText } = await render(<DefaultExample />);

      await expect.element(getByRole('heading', { level: 3, name: 'Total Revenue' })).toBeVisible();
      await expect.element(getByText('$1,234.56')).toBeVisible();
      await expect.element(getByText('vs. last month')).toBeVisible();
    });

    it('keeps value digits the same width', async function tabularValue() {
      const { getByText } = await render(<DefaultExample />);

      expect(getComputedStyle(getByText('$1,234.56').element()).fontVariantNumeric).toBe('tabular-nums');
    });

    it('mutes the title and description from the surrounding text color', async function passiveText() {
      const { getByText } = await render(
        <div style={{ color: 'rgb(255, 255, 255)', '--ux-1m9ys0v': 'rgb(118, 118, 118)' } as CSSProperties}>
          <PlaygroundExample />
        </div>
      );
      const expected = resolveColor('color-mix(in oklch, transparent, rgb(255, 255, 255) 60%)');

      expect(getComputedStyle(getByText('Total Revenue').element()).color).toBe(expected);
      expect(getComputedStyle(getByText('vs. last month').element()).color).toBe(expected);
    });

    it('shows tooltip on focus of info trigger', async function showsTooltip() {
      const { container, getByRole } = await render(<WithInfoExample />);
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
      const { getByRole } = await render(<WithInfoExample />);
      const button = getByRole('button', { name: 'More information' });

      await userEvent.click(button);

      await expect.element(getByRole('tooltip')).toBeVisible();
      await expect.element(button).toHaveAttribute('aria-pressed', 'true');

      // tooltip stays visible even without focus/hover
      await userEvent.tab();
      await expect.element(getByRole('tooltip')).toBeVisible();

      // second click unpins
      await userEvent.click(button);

      await expect.element(getByRole('tooltip')).not.toBeInTheDocument();
      await expect.element(button).toHaveAttribute('aria-pressed', 'false');
    });

    it("lets the info trigger's own isOpen win over the pin", async function localIsOpenWins() {
      const { getByRole } = await render(<OpenInfoTooltipExample />);

      await expect
        .element(getByRole('tooltip'))
        .toHaveTextContent('The total revenue across all products for the selected period.');
    });

    it('pins only the info tooltip', async function pinsOnlyInfo() {
      const { getByRole } = await render(<OtherTooltipExample />);
      const info = getByRole('tooltip', { name: 'The total revenue across all products for the selected period.' });
      const other = getByRole('tooltip', { name: 'Compared with the previous calendar month.' });

      await userEvent.click(getByRole('button', { name: 'More information' }));

      await expect.element(info).toBeVisible();
      await expect.element(other).not.toBeInTheDocument();

      await userEvent.tab();
      await expect.element(other).toBeVisible();
      await expect.element(info).toBeVisible();
    });

    it('hides tooltip on Escape', async function hidesOnEscape() {
      const { container, getByRole } = await render(<WithInfoExample />);
      container.tabIndex = -1;
      container.focus();
      await expect.element(container).toHaveFocus();

      await userEvent.keyboard('{Tab}');

      await expect.element(getByRole('button', { name: 'More information' })).toHaveFocus();
      await expect.element(getByRole('tooltip')).toBeVisible();

      await userEvent.keyboard('{Escape}');

      await expect.element(getByRole('tooltip')).not.toBeInTheDocument();
    });

    it('colors a positive trend icon', async function rendersTrendPositive() {
      const { container, getByRole, getByText } = await render(<WithTrendExample />);

      await expect.element(getByRole('heading', { level: 3, name: 'Conversion Rate' })).toBeVisible();
      await expect.element(getByText('+3.2% vs. last month')).toBeVisible();
      expect(getComputedStyle(trendIcon(container, 'arrow-up')).color).toBe(
        resolveColor('var(--color-feedback-success-text, var(--ux-1ep3kxj, #00a63f))')
      );
    });

    it('colors a negative trend icon', async function rendersTrendNegative() {
      const { container } = await render(<CompactExample />);

      expect(getComputedStyle(trendIcon(container, 'arrow-down')).color).toBe(
        resolveColor('var(--color-feedback-critical-text, var(--ux-1fhc073, #db1802))')
      );
    });

    it('mutes a neutral trend icon like the description', async function rendersTrendNeutral() {
      const { container, getByText } = await render(<PlaygroundExample trend="neutral" />);

      expect(getComputedStyle(trendIcon(container, 'minus')).color).toBe(
        getComputedStyle(getByText('vs. last month').element()).color
      );
    });

    it('sizes a trend icon that has its own width and height', async function trendIconSize() {
      preloadTestIcons();
      const { container } = await render(<PlaygroundExample trend="neutral" />);
      await expect.poll(() => trendIcon(container, 'minus').getAttribute('width')).toBe('24');

      const { width, height } = trendIcon(container, 'minus').getBoundingClientRect();
      expect([width, height]).toEqual([20, 20]);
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

    it('styles a heading title like the description', async function headingTitle() {
      const { getByRole, getByText } = await render(<WithTrendExample />);
      const title = getComputedStyle(getByRole('heading', { level: 3, name: 'Conversion Rate' }).element());
      const description = getComputedStyle(getByText('+3.2% vs. last month').element());

      expect(title.color).toBe(description.color);
      expect(title.fontSize).toBe(description.fontSize);
      expect(title.marginBlockStart).toBe('0px');
    });
  });
});
