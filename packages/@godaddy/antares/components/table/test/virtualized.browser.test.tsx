import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { cleanup, render } from 'vitest-browser-react';
import { VirtualizedExample } from '../examples/virtualized.tsx';
import { OverlaidFooterFixture } from './fixtures/overlay-tables.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table in Virtualizer', function virtualTableTests() {
    beforeEach(function enableWindowing() {
      vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
    });

    afterEach(async function restoreWindowing() {
      await cleanup();
      vi.unstubAllGlobals();
    });

    it('keeps the header in view and preserves selection across distant rows', async function scrollCollection() {
      const { getByRole } = await render(<VirtualizedExample />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const firstCheckbox = getByRole('checkbox', { name: 'Select Account 1' });
      const header = getByRole('columnheader', { name: 'Account' });
      firstCheckbox.element().focus();
      await userEvent.keyboard(' ');
      await expect.element(firstCheckbox).toBeChecked();
      expect(grid.getAttribute('aria-rowcount')).toBe('2001');
      expect(grid.getAttribute('aria-colcount')).toBe('5');
      expect(grid.querySelectorAll('[role="row"]').length).toBeLessThan(100);
      grid.scrollTop = grid.scrollHeight;
      const last = getByRole('rowheader', { name: 'Account 1000' });
      await expect.element(last).toBeVisible();
      expect(last.element().closest('[role="row"]')).toHaveAttribute('data-key', 'ac-1000');
      expect(Math.abs(header.element().getBoundingClientRect().top - grid.getBoundingClientRect().top)).toBeLessThan(2);
      last.element().focus();
      await expect.element(firstCheckbox).not.toBeInTheDocument();
      grid.scrollTop = 0;
      await expect.element(firstCheckbox).toBeChecked();
    });

    it('moves keyboard focus to rows beyond the initial window', async function keyboardScroll() {
      const { getByRole } = await render(<VirtualizedExample />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const first = getByRole('rowheader', { name: 'Account 1' });
      await expect.element(first).toBeVisible();
      first.element().focus();
      await userEvent.keyboard('{ArrowDown>16/}');
      const focused = getByRole('rowheader', { name: 'Account 17' });
      await expect.element(focused).toHaveFocus();
      expect(grid.scrollTop).toBeGreaterThan(0);
      const cell = focused.element().getBoundingClientRect();
      expect(cell.top).toBeLessThan(grid.getBoundingClientRect().bottom);
      expect(cell.bottom).toBeGreaterThan(grid.getBoundingClientRect().top);
    });
    it('keeps the header and horizontal control in reach during page scroll', async function pageFlow() {
      const { getByRole } = await render(
        <article style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
          <VirtualizedExample pageFlow />
        </article>
      );
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const heading = getByRole('columnheader', { name: 'Account' });
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      try {
        window.scrollTo(0, 1800);
        await expect.poll(() => window.scrollY).toBeGreaterThan(1000);
        await expect.element(rail).toBeVisible();
        await expect.poll(() => Math.abs(heading.element().getBoundingClientRect().top)).toBeLessThan(3);
        rail.element().focus();
        await userEvent.keyboard('{End}');
        await expect.poll(() => grid.scrollLeft).toBe(grid.scrollWidth - grid.clientWidth);
        await expect
          .poll(() => heading.element().getBoundingClientRect().left)
          .toBeGreaterThanOrEqual(grid.getBoundingClientRect().left);
      } finally {
        window.scrollTo(0, 0);
      }
    });

    it('retains an unsaved value and expanded detail when a record leaves the window', async function recycleDraftAndDetail() {
      const { getByRole, getByText } = await render(<VirtualizedExample />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const editor = getByRole('textbox', { name: 'Plan for Account 2' });
      grid.scrollLeft = grid.scrollWidth;
      const trigger = getByRole('button', { name: 'Details Account 2' });
      await expect.element(trigger).toBeVisible();
      await expect.poll(() => getComputedStyle(trigger.element()).pointerEvents).toBe('auto');
      trigger.element().focus({ preventScroll: true });
      await userEvent.keyboard('{Enter}');
      const detail = getByText('Billing preferences and renewal history for Account 2.');
      await expect.element(detail).toBeVisible();
      grid.scrollLeft = 0;
      await editor.fill('Retained draft');
      getByRole('rowheader', { name: 'Account 2' }).element().focus();
      grid.scrollTop = grid.scrollHeight;
      const last = getByRole('rowheader', { name: 'Account 1000' });
      await expect.element(last).toBeVisible();
      last.element().focus();
      await expect.element(editor).not.toBeInTheDocument();
      grid.scrollTop = 0;
      await expect.element(editor).toHaveValue('Retained draft');
      await expect.element(detail).toBeVisible();
    });

    it('keeps the virtual horizontal bar above an overlaid footer as it grows', async function virtualFooter() {
      const { getByRole } = await render(
        <OverlaidFooterFixture>
          {(footerRef) => <VirtualizedExample pageFlow footerRef={footerRef} />}
        </OverlaidFooterFixture>
      );
      await getByRole('button', { name: 'Review with overlaid actions' }).click();
      const dialog = getByRole('dialog', { name: 'Review accounts' });
      const rail = dialog.getByRole('scrollbar', { name: 'Horizontal table scroll' });
      const grid = dialog.getByRole('treegrid').element();
      const resize = dialog.getByRole('button', { name: 'Resize footer' });
      const footer = resize.element().closest('[style*="position: absolute"]');
      if (!footer) throw new Error('Overlaid footer is missing');
      await expect.element(rail).toBeVisible();
      rail.element().focus();
      await userEvent.keyboard('{End}');
      await expect.poll(() => grid.scrollLeft).toBe(grid.scrollWidth - grid.clientWidth);
      const offset = grid.scrollLeft;
      await resize.click();
      await expect
        .poll(() => Math.abs(rail.element().getBoundingClientRect().bottom - footer.getBoundingClientRect().top))
        .toBeLessThan(2);
      expect(grid.scrollLeft).toBe(offset);
      await dialog.getByRole('button', { name: 'Finish review' }).click();
      await expect.element(getByRole('button', { name: 'Review with overlaid actions' })).toHaveFocus();
    });
  });
});
