import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';
import { ColumnPinningFixture } from './fixtures/column-pinning.tsx';

const scenarios = [
  { virtualized: false, dir: 'ltr', planMinimum: 120 },
  { virtualized: false, dir: 'rtl', planMinimum: 120 },
  { virtualized: true, dir: 'ltr', planMinimum: 120 },
  { virtualized: true, dir: 'rtl', planMinimum: 120 },
  { virtualized: true, dir: 'ltr', planMinimum: undefined },
  { virtualized: true, dir: 'rtl', planMinimum: undefined }
] as const;

describe('@godaddy/antares', function packageTests() {
  describe('#Table column pinning', function columnPinningTests() {
    afterEach(async function restoreWindowing() {
      await cleanup();
      vi.unstubAllGlobals();
    });

    it.each(scenarios)(
      'restores leading columns in $dir with virtualized=$virtualized and minWidth=$planMinimum',
      async function responsivePinning({ virtualized, dir, planMinimum }) {
        if (virtualized) vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
        const reserve = planMinimum ?? 75;
        const accountThreshold = 160 + reserve;
        const fullThreshold = 64 + accountThreshold;
        const { getByRole, rerender } = await render(
          <ColumnPinningFixture width={420} dir={dir} virtualized={virtualized} planMinimum={planMinimum} />
        );
        const grid = getByRole('grid', { name: 'Pinned billing accounts' }).element();
        const port = virtualized ? grid : grid.parentElement!;
        const account = getByRole('rowheader', { name: 'Account 1' });
        const record = getByRole('row', { name: 'Account 1', exact: true });

        function distanceFromStart(column: string) {
          const cell = grid.querySelector(`[role="columnheader"][data-key="${column}"]`);
          if (!cell) return NaN;
          const boundary = port.getBoundingClientRect().left + port.clientLeft;
          const rect = cell.getBoundingClientRect();
          return dir === 'ltr' ? rect.left - boundary : boundary + port.clientWidth - rect.right;
        }

        async function resize(width: number) {
          await rerender(
            <ColumnPinningFixture width={width} dir={dir} virtualized={virtualized} planMinimum={planMinimum} />
          );
          await expect.poll(() => port.clientWidth).toBe(width);
          await expect.poll(() => port.scrollWidth).toBe(636);
        }

        async function scrollFromStart(fromStart: number) {
          const offset = (dir === 'rtl' ? -1 : 1) * fromStart;
          port.scrollLeft = offset;
          await expect.poll(() => port.scrollLeft).toBe(offset);
        }

        async function scrollToEnd() {
          await scrollFromStart(port.scrollWidth - port.clientWidth);
        }

        async function expectAccountState() {
          await expect.element(getByRole('columnheader', { name: 'Account' })).toHaveAttribute('aria-colindex', '2');
          await expect.element(account).toHaveFocus();
          await expect.element(record).toHaveAttribute('aria-selected', 'true');
        }

        account.element().focus({ preventScroll: true });
        await resize(fullThreshold + 4);
        await scrollToEnd();
        await expect.poll(() => Math.abs(distanceFromStart('select'))).toBeLessThan(2);
        await expect.poll(() => Math.abs(distanceFromStart('account') - 64)).toBeLessThan(2);
        await expectAccountState();

        await resize(fullThreshold - 4);
        await scrollFromStart(32);
        await expect.poll(() => Math.abs(distanceFromStart('select') + 32)).toBeLessThan(2);
        await scrollToEnd();
        await expect.poll(() => Math.abs(distanceFromStart('account'))).toBeLessThan(2);
        await expectAccountState();

        await resize(accountThreshold + 4);
        await scrollToEnd();
        await expect.poll(() => Math.abs(distanceFromStart('account'))).toBeLessThan(2);
        await expectAccountState();

        await resize(accountThreshold - 4);
        await scrollFromStart(32);
        await expect.poll(() => Math.abs(distanceFromStart('select') + 32)).toBeLessThan(2);
        await expect.poll(() => Math.abs(distanceFromStart('account') - 32)).toBeLessThan(2);
        await scrollToEnd();
        await expect.poll(() => distanceFromStart('account')).toBeLessThan(-2);
        await expectAccountState();

        await resize(420);
        await scrollToEnd();
        await expect.poll(() => Math.abs(distanceFromStart('select'))).toBeLessThan(2);
        await expect.poll(() => Math.abs(distanceFromStart('account') - 64)).toBeLessThan(2);
        await expectAccountState();
      }
    );

    it('updates the horizontal control when a virtual column changes width', async function virtualColumnResize() {
      vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
      const { getByRole, rerender } = await render(<ColumnPinningFixture width={520} dir="ltr" virtualized />);
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      const grid = getByRole('grid', { name: 'Pinned billing accounts' }).element();
      const fee = getByRole('columnheader', { name: 'Monthly fee' }).element();
      await expect.element(rail).toHaveAttribute('aria-valuemax', '116');
      rail.element().focus();
      await userEvent.keyboard('{End}');
      await expect.poll(() => grid.scrollLeft).toBe(116);

      await rerender(<ColumnPinningFixture width={520} dir="ltr" virtualized feeWidth={292} />);
      await expect.poll(() => grid.scrollWidth).toBe(736);
      expect(getByRole('columnheader', { name: 'Monthly fee' }).element()).toBe(fee);
      await expect.element(rail).toHaveAttribute('aria-valuemax', '216');
      await userEvent.keyboard('{End}');
      await expect.poll(() => grid.scrollLeft).toBe(216);
    });
  });
});
