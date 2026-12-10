import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { cleanup, render } from 'vitest-browser-react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { VirtualizedExample } from '../examples/virtualized.tsx';
import { VirtualizedDocumentExample } from '../examples/virtualized-document.tsx';
import { OverlaidFooterExample } from '../examples/overlaid-footer.tsx';
import { VirtualizedHydrationFixture, VirtualizedPopoverFixture } from './fixtures/virtualized-table-states.tsx';

const virtualSnapshots = [
  { mode: 'bounded', url: new URL('./__snapshots__/table-virtual-bounded.ssr.txt', import.meta.url) },
  { mode: 'page-flow', url: new URL('./__snapshots__/table-virtual-page-flow.ssr.txt', import.meta.url) },
  { mode: 'modal', url: new URL('./__snapshots__/table-virtual-modal.ssr.txt', import.meta.url) }
] as const;

describe('@godaddy/antares', function packageTests() {
  describe('#Table in Virtualizer', function virtualTableTests() {
    beforeEach(function enableWindowing() {
      vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
    });

    afterEach(async function restoreWindowing() {
      await cleanup();
      vi.unstubAllGlobals();
    });

    it.each(virtualSnapshots)(
      'preserves the populated $mode grid through SSR and hydration',
      async function hydrateVirtualTable({ mode, url }) {
        const response = await fetch(url);
        expect(response.ok).toBe(true);
        const server = new DOMParser().parseFromString(await response.text(), 'text/html');
        const serverGrid = server.querySelector('[role="treegrid"]');
        expect(serverGrid).toHaveAttribute('aria-label', 'Account directory');
        expect(serverGrid).toHaveAttribute('aria-rowcount', '73');
        expect(serverGrid).toHaveAttribute('aria-colcount', '5');
        expect(serverGrid?.querySelectorAll('[role="row"]').length).toBe(1);
        expect(serverGrid?.querySelector('[role="columnheader"][aria-colindex="2"]')).toHaveTextContent('Account');

        const fixture = <VirtualizedHydrationFixture mode={mode} />;
        const container = document.createElement('div');
        // Render with the same CSS modules and icon assets that the Browser project will hydrate.
        container.innerHTML = renderToString(fixture);
        document.body.append(container);
        const consoleError = vi.spyOn(console, 'error');
        const onRecoverableError = vi.fn();
        let root: Root | undefined;
        try {
          const grid = page.getByRole('treegrid', { name: 'Account directory' });
          const preHydrationGrid = grid.element();

          root = hydrateRoot(container, fixture, { onRecoverableError });
          const first = grid.getByRole('row', { name: 'Account 1', exact: true });
          const account = first.getByRole('rowheader', { name: 'Account 1' });
          await expect.element(account).toBeVisible();
          expect(grid.element()).toBe(preHydrationGrid);
          await expect.element(first).toHaveAttribute('data-key', 'ac-1');
          await expect.element(first).toHaveAttribute('aria-expanded', 'true');
          await expect.element(first.getByRole('checkbox', { name: 'Select Account 1' })).toBeChecked();
          await expect.element(account).toHaveAttribute('aria-colindex', '2');
          const detail = grid.getByText('Billing preferences and renewal history for Account 1.');
          await expect.element(detail).toBeVisible();
          account.element().focus();
          await userEvent.keyboard('{ArrowDown}');
          await expect.element(detail).toHaveFocus();
          expect(onRecoverableError).not.toHaveBeenCalled();
          expect(consoleError).not.toHaveBeenCalled();
        } finally {
          root?.unmount();
          container.remove();
          consoleError.mockRestore();
          window.scrollTo(0, 0);
        }
      }
    );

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
      header.element().focus({ preventScroll: true });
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

    it('moves focus to a visible cell when filtering removes a popover anchor', async function removedAnchor() {
      const { getByRole, rerender } = await render(<VirtualizedPopoverFixture showEditedAccount />);
      const grid = getByRole('grid', { name: 'Filtered billing accounts' }).element();
      const trigger = getByRole('button', { name: 'Edit Account 1 plan' });
      await trigger.click();
      const draft = getByRole('textbox', { name: 'Plan draft' });
      await draft.fill('Retained draft');
      await userEvent.keyboard('{ArrowLeft}');

      grid.scrollTop = 1600;
      await expect.poll(() => grid.scrollTop).toBe(1600);
      await expect.element(draft).toHaveValue('Retained draft');
      await rerender(<VirtualizedPopoverFixture showEditedAccount={false} />);
      await expect.element(draft).not.toBeInTheDocument();
      await expect
        .poll(function visiblePlanCellIsFocused() {
          const focused = document.activeElement;
          if (!focused?.hasAttribute('data-plan-cell')) return false;
          const cell = focused.getBoundingClientRect();
          const bounds = grid.getBoundingClientRect();
          const style = getComputedStyle(focused);
          return cell.top >= bounds.top && cell.bottom <= bounds.bottom && style.outlineStyle === 'solid';
        })
        .toBe(true);
      expect(grid.scrollTop).toBe(1600);

      await rerender(<VirtualizedPopoverFixture showEditedAccount />);
      getByRole('columnheader', { name: 'Plan' }).element().focus({ preventScroll: true });
      grid.scrollTo({ top: 0, behavior: 'instant' });
      await expect.poll(() => grid.scrollTop).toBe(0);
      await trigger.click();
      await expect.element(draft).toHaveValue('Retained draft');
      await userEvent.keyboard('{Escape}');
    });

    it('reveals the entire final virtual row above the auxiliary scrollbar', async function finalVirtualRow() {
      const { getByRole } = await render(
        <div style={{ inlineSize: '22rem' }}>
          <VirtualizedExample recordCount={40} />
        </div>
      );
      const grid = getByRole('treegrid', { name: 'Account directory' }).element() as HTMLElement;
      grid.style.scrollbarWidth = 'none';
      await expect.poll(() => grid.hasAttribute('data-table-overlay-scrollbar')).toBe(true);

      grid.scrollTop = grid.scrollHeight;
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      const lastRow = getByRole('rowheader', { name: 'Account 40' });
      await expect.element(rail).toBeVisible();
      await expect.element(lastRow).toBeVisible();
      // Measuring the final window can refine its estimated height and leave more room to scroll.
      grid.scrollTop = grid.scrollHeight;
      await expect
        .poll(() => lastRow.element().getBoundingClientRect().bottom - rail.element().getBoundingClientRect().top)
        .toBeLessThanOrEqual(1);
    });

    it('retains the leading body row at the top of a distant window', async function keepLeadingRow() {
      const { getByRole, rerender } = await render(<VirtualizedExample pinnedRows={1} />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const leading = getByRole('rowheader', { name: 'Account 1' });
      const heading = getByRole('columnheader', { name: 'Account' });
      grid.scrollTop = grid.scrollHeight;
      await expect.element(getByRole('rowheader', { name: 'Account 1000' })).toBeVisible();
      await expect
        .poll(function pinnedBounds() {
          const viewport = grid.getBoundingClientRect();
          const header = heading.element().getBoundingClientRect();
          const first = leading.element().getBoundingClientRect();
          return Math.max(
            Math.abs(header.top - viewport.top),
            Math.abs(header.bottom - first.top),
            first.bottom - viewport.bottom
          );
        })
        .toBeLessThan(3);

      grid.scrollTop = 0;
      await rerender(<VirtualizedExample pinnedRows={0} />);
      await expect.poll(() => grid.querySelector('[data-table-virtual-row]')).toBeNull();
      grid.scrollTop = grid.scrollHeight;
      await expect.element(leading).not.toBeInTheDocument();
    });
    it('keeps the header and horizontal control in reach during page scroll', async function pageFlow() {
      const { getByRole, getByText } = await render(
        <article style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
          <VirtualizedDocumentExample />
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
        const scrollbar = rail.element();
        scrollbar.focus({ preventScroll: true });
        await userEvent.keyboard('{End}');
        await expect.poll(() => grid.scrollLeft).toBe(grid.scrollWidth - grid.clientWidth);
        await expect
          .poll(() => Math.abs(heading.element().getBoundingClientRect().left - grid.getBoundingClientRect().left))
          .toBeLessThan(2);

        const reportEnd = getByText('End of account billing report').element();
        reportEnd.scrollIntoView({ block: 'start', behavior: 'instant' });
        await expect.poll(() => scrollbar.hasAttribute('hidden')).toBe(true);
        expect(Math.abs(reportEnd.getBoundingClientRect().top)).toBeLessThan(24);
        expect(grid.scrollLeft).toBe(grid.scrollWidth - grid.clientWidth);
      } finally {
        window.scrollTo(0, 0);
      }
    });

    it('keeps the virtual header pinned when row pinning changes during document scroll', async function repinAtScroll() {
      const { getByRole, rerender } = await render(<VirtualizedExample pageFlow recordCount={40} />);
      const header = getByRole('columnheader', { name: 'Account' });
      try {
        window.scrollTo({ top: 600, behavior: 'instant' });
        await expect.poll(() => Math.abs(header.element().getBoundingClientRect().top)).toBeLessThan(3);
        await rerender(<VirtualizedExample pageFlow recordCount={40} pinnedRows={1} />);
        expect(Math.abs(header.element().getBoundingClientRect().top)).toBeLessThan(3);
      } finally {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });

    it('releases the header and both pinned rows together past an expanded virtual detail', async function releasePinnedGroup() {
      const { getByRole, getByText } = await render(
        <article>
          <VirtualizedExample pageFlow pinnedRows={2} recordCount={40} />
          <section style={{ minBlockSize: '100vh' }} aria-label="After the report" />
        </article>
      );
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const header = getByRole('columnheader', { name: 'Account' });
      const first = getByRole('rowheader', { name: 'Account 1' });
      const second = getByRole('rowheader', { name: 'Account 2' });
      const after = getByRole('region', { name: 'After the report' }).element();

      function groupBounds() {
        return [header, first, second].map((item) => item.element().getBoundingClientRect());
      }

      function rowGaps() {
        const [heading, leading, following] = groupBounds();
        return Math.max(Math.abs(heading.bottom - leading.top), Math.abs(leading.bottom - following.top));
      }

      function scrollToRemainingSpace(space: number) {
        window.scrollTo({ top: window.scrollY + after.getBoundingClientRect().top - space, behavior: 'instant' });
      }

      try {
        const firstRecord = getByRole('row', { name: 'Account 1', exact: true });
        firstRecord.element().focus();
        await userEvent.keyboard('{ArrowRight}');
        await expect.element(getByText('Billing preferences and renewal history for Account 1.')).toBeVisible();
        await expect.poll(rowGaps).toBeGreaterThan(10);

        window.scrollTo({ top: 600, behavior: 'instant' });
        await expect.poll(() => Math.abs(groupBounds()[0].top)).toBeLessThan(3);
        await expect.poll(rowGaps).toBeLessThan(3);

        scrollToRemainingSpace(90);
        await expect.poll(() => groupBounds()[0].top).toBeLessThan(-10);
        await expect.poll(rowGaps).toBeLessThan(3);
        await expect
          .poll(function measureRelease() {
            const contentBottom =
              grid.getBoundingClientRect().bottom - parseFloat(getComputedStyle(grid).paddingBlockEnd);
            return Math.abs(groupBounds()[2].bottom - contentBottom);
          })
          .toBeLessThan(3);

        scrollToRemainingSpace(-10);
        await expect.poll(() => after.getBoundingClientRect().top).toBeLessThanOrEqual(1);
        await expect.poll(() => groupBounds()[2].bottom).toBeLessThanOrEqual(1);
      } finally {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });

    it('retains an unsaved value and expanded detail when a record leaves the window', async function recycleDraftAndDetail() {
      const original = { width: window.innerWidth, height: window.innerHeight };
      await page.viewport(900, 700);
      const { getByRole, getByText } = await render(<VirtualizedExample />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const editor = getByRole('textbox', { name: 'Plan for Account 2' });
      const row = getByRole('row', { name: 'Account 2' });
      try {
        await expect.element(row).toHaveAttribute('aria-expanded', 'false');
        row.element().focus();
        await userEvent.keyboard('{ArrowRight}');
        await expect.element(row).toHaveAttribute('aria-expanded', 'true');
        const detail = getByText('Billing preferences and renewal history for Account 2.');
        await expect.element(detail).toBeVisible();
        expect(detail.element().closest('[data-table-virtual-pin]')).toBeNull();
        await editor.fill('Retained draft');
        await expect.element(editor).toHaveValue('Retained draft');
        grid.focus({ preventScroll: true });
        grid.scrollTo({ top: 12000, behavior: 'instant' });
        await expect.poll(() => grid.scrollTop).toBeGreaterThan(1000);
        function distantRow() {
          return [...grid.querySelectorAll<HTMLElement>('[role="rowheader"]')].find(function visibleCell(cell) {
            const rect = cell.getBoundingClientRect();
            const bounds = grid.getBoundingClientRect();
            return rect.top >= bounds.top + 56 && rect.bottom < bounds.bottom;
          });
        }
        await expect.poll(distantRow).toBeInstanceOf(HTMLElement);
        expect(distantRow()?.textContent).not.toBe('Account 2');
        distantRow()?.focus({ preventScroll: true });
        await expect.element(editor).not.toBeInTheDocument();
        getByRole('columnheader', { name: 'Account' }).element().focus({ preventScroll: true });
        grid.scrollTo({ top: 0, behavior: 'instant' });
        await expect.poll(() => grid.scrollTop).toBeLessThan(2);
        await expect.element(editor).toHaveValue('Retained draft');
        await expect.element(detail).toBeVisible();
      } finally {
        await page.viewport(original.width, original.height);
      }
    });

    it('keeps the virtual horizontal bar above an overlaid footer as it grows', async function virtualFooter() {
      const { getByRole } = await render(
        <OverlaidFooterExample>
          {(footerRef) => <VirtualizedExample pageFlow footerRef={footerRef} />}
        </OverlaidFooterExample>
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
