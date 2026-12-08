import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { cleanup, render } from 'vitest-browser-react';
import { Button } from '@godaddy/antares';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { DocumentScrollExample } from '../examples/document-scroll.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { PlaygroundExample } from '../examples/table-playground.tsx';
import { PinnedExample } from '../examples/pinned.tsx';
import { SelectionAndSortingExample } from '../examples/selection-and-sorting.tsx';
import { TanStackTableExample } from '../examples/tanstack-table.tsx';
import { ControlledTableFixture, ExpandedPinnedReportFixture } from './fixtures/table-test-states.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table', function tableTests() {
    it('preserves a selected account when the order changes', async function selectAndSort() {
      const { getByRole } = await render(<SelectionAndSortingExample />);
      const andrea = getByRole('checkbox', { name: 'Select Andrea' });
      andrea.element().focus();
      await userEvent.keyboard(' ');
      await expect.element(andrea).toBeChecked();
      await expect.element(getByRole('checkbox', { name: 'Select All' })).toBePartiallyChecked();
      const fee = getByRole('columnheader', { name: 'Monthly fee' });
      await fee.click();
      await expect.element(fee).toHaveAttribute('aria-sort', 'ascending');
      await expect.element(andrea).toBeChecked();
    });

    it('reveals detail content through its disclosure', async function expand() {
      const { getByRole } = await render(<ExpandableExample />);
      const details = getByRole('button', { name: 'Details Queen' });
      await details.click();
      await expect.element(getByRole('button', { name: 'Manage account' })).toBeVisible();
      await details.click();
      await expect.element(getByRole('button', { name: 'Manage account' })).not.toBeInTheDocument();
    });

    it('sorts all accounts before paging and retains selection by account ID', async function paginatedSelection() {
      const { getByRole, getByText } = await render(<TanStackTableExample />);
      await getByRole('columnheader', { name: 'Monthly fee' }).click();
      const selectPage = getByRole('checkbox', { name: 'Select this page' });
      await expect.element(getByRole('rowheader', { name: 'Queen' })).toBeVisible();
      await expect.element(getByRole('rowheader', { name: 'Andrea' })).toBeVisible();
      selectPage.element().focus();
      await userEvent.keyboard(' ');
      await expect.element(getByText('2 accounts selected')).toBeVisible();
      await getByRole('button', { name: 'Next page' }).click();
      await expect.element(getByRole('rowheader', { name: 'Veronica' })).toBeVisible();
      await expect.element(selectPage).not.toBeChecked();
      await getByRole('button', { name: 'Previous page' }).click();
      await expect.element(selectPage).toBeChecked();
    });

    it('hydrates the server-rendered grid without losing controlled state', async function hydrateTable() {
      const response = await fetch(new URL('./__snapshots__/table-ordinary.ssr.txt', import.meta.url));
      expect(response.ok).toBe(true);
      const server = new DOMParser().parseFromString(await response.text(), 'text/html');
      expect(server.querySelector('[role="treegrid"]')).toHaveAttribute('aria-label', 'Controlled accounts');
      expect(server.querySelector('[role="columnheader"][aria-sort]')).toHaveAttribute('aria-sort', 'descending');
      expect(server.querySelector('[data-key="beatriz"]')).toHaveAttribute('aria-expanded', 'true');
      const serverDetailRow = server.querySelector('[data-key="beatriz-details"]');
      const serverDetailLabelId = serverDetailRow?.getAttribute('aria-labelledby');
      expect(serverDetailLabelId).toBeTruthy();
      expect(server.getElementById(serverDetailLabelId!)).toHaveTextContent('Details for Beatriz');

      const container = document.createElement('div');
      // The Node project snapshots unscoped CSS modules and unloaded icons.
      container.innerHTML = renderToString(<ControlledTableFixture />);
      document.body.append(container);
      const onRecoverableError = vi.fn();
      const consoleError = vi.spyOn(console, 'error');
      let root: Root | undefined;
      try {
        root = hydrateRoot(container, <ControlledTableFixture />, { onRecoverableError });
        const grid = page.getByRole('treegrid', { name: 'Controlled accounts' });
        await expect
          .element(grid.getByRole('columnheader', { name: 'Fee' }))
          .toHaveAttribute('aria-sort', 'descending');
        await expect.element(grid.getByRole('rowheader', { name: 'Beatriz' })).toBeVisible();
        const detailRow = grid.getByRole('row', { name: 'Details for Beatriz' }).element();
        const detailLabelId = detailRow.getAttribute('aria-labelledby');
        expect(detailLabelId).toBeTruthy();
        expect(document.getElementById(detailLabelId!)).toHaveTextContent('Details for Beatriz');
        await expect.element(grid.getByRole('checkbox', { name: 'Select Beatriz' })).toBeChecked();
        const action = grid.getByRole('button', { name: 'Manage Beatriz' });
        await action.click();
        await expect.element(action).toHaveFocus();
        expect(onRecoverableError).not.toHaveBeenCalled();
        expect(consoleError).not.toHaveBeenCalled();
      } finally {
        root?.unmount();
        container.remove();
        consoleError.mockRestore();
      }
    });

    it('reaches the last column from a clipped table using the horizontal control', async function visibleRail() {
      try {
        const { getByRole } = await render(
          <div style={{ inlineSize: '18rem', blockSize: '8rem', overflow: 'hidden' }} data-testid="table-clip">
            <PlaygroundExample maxBlockSize="14rem" stickyHeader pinnedColumns={2} />
          </div>
        );
        const grid = getByRole('grid', { name: 'Account renewals' }).element();
        const port = grid.parentElement;
        if (!port) throw new Error('Table scroll region is missing');
        const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
        await expect.element(rail).toBeVisible();
        expect(port.scrollWidth).toBeGreaterThan(port.clientWidth);
        const clip = page.getByTestId('table-clip').element();
        await expect
          .poll(() => Math.abs(rail.element().getBoundingClientRect().bottom - clip.getBoundingClientRect().bottom))
          .toBeLessThan(1);
        rail.element().focus();
        await userEvent.keyboard('{End}');
        await expect.poll(() => port.scrollLeft).toBe(port.scrollWidth - port.clientWidth);
        await userEvent.keyboard('{Home}');
        await expect.poll(() => port.scrollLeft).toBe(0);
      } finally {
        await cleanup();
        window.scrollTo(0, 0);
      }
    });

    it('continues past the report when its horizontal control has focus', async function leaveFocusedScrollbar() {
      const { getByRole } = await render(
        <article style={{ inlineSize: '20rem' }}>
          <DocumentScrollExample showReportEnd={false} />
          <section style={{ minBlockSize: 'calc(100vh + 2rem)', paddingBlockStart: '1rem' }}>
            <Button>Continue after the report</Button>
          </section>
        </article>
      );
      const grid = getByRole('grid', { name: 'Renewals by account' }).element();
      const port = grid.parentElement!;
      port.style.scrollbarWidth = 'none';
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      const next = getByRole('button', { name: 'Continue after the report' });

      try {
        window.scrollTo({ top: 500, behavior: 'instant' });
        await expect.element(rail).toBeVisible();
        const scrollbar = rail.element();
        scrollbar.focus({ preventScroll: true });
        await userEvent.keyboard('{End}');
        const horizontalEnd = port.scrollWidth - port.clientWidth;
        await expect.poll(() => port.scrollLeft).toBe(horizontalEnd);

        const after = window.scrollY + port.getBoundingClientRect().bottom + 4;
        window.scrollTo({ top: after, behavior: 'instant' });
        await expect.poll(() => scrollbar.hasAttribute('hidden')).toBe(true);
        expect(Math.abs(window.scrollY - after)).toBeLessThan(2);
        await userEvent.keyboard('{Tab}');
        await expect.element(next).toHaveFocus();
        expect(Math.abs(window.scrollY - after)).toBeLessThan(2);
        expect(port.scrollLeft).toBe(horizontalEnd);
      } finally {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });

    it('keeps the leading record and its identifying column in a scrolling panel', async function pinnedIntersection() {
      const { getByRole } = await render(<PinnedExample />);
      const grid = getByRole('grid', { name: 'Account renewals' }).element();
      const port = grid.parentElement!;
      const first = getByRole('rowheader', { name: 'Andrea' }).element();
      const heading = getByRole('columnheader', { name: 'Name' }).element();
      port.scrollTop = port.scrollHeight;
      port.scrollLeft = port.scrollWidth;
      await expect
        .poll(function pinnedBounds() {
          const viewport = port.getBoundingClientRect();
          const header = heading.getBoundingClientRect();
          const leading = first.getBoundingClientRect();
          return Math.max(
            Math.abs(header.top - viewport.top),
            Math.abs(header.bottom - leading.top),
            viewport.left - leading.left,
            leading.right - viewport.right,
            leading.bottom - viewport.bottom
          );
        })
        .toBeLessThan(2);
      expect(port.scrollTop).toBeGreaterThan(0);
      expect(port.scrollLeft).toBeGreaterThan(0);
    });

    it('stacks pinned rows past an expanded detail and releases them at the end of the report', async function releaseExpandedPins() {
      const { getByRole, getByText } = await render(
        <article>
          <ExpandedPinnedReportFixture />
          <section aria-label="After the report" style={{ minBlockSize: '100vh' }} />
        </article>
      );
      const grid = getByRole('treegrid', { name: 'Pinned accounts' }).element();
      const heading = getByRole('columnheader', { name: 'Account' });
      const first = getByRole('rowheader', { name: 'Account 1', exact: true });
      const second = getByRole('rowheader', { name: 'Account 2', exact: true });

      function rowGaps() {
        const header = heading.element().getBoundingClientRect();
        const leading = first.element().getBoundingClientRect();
        const following = second.element().getBoundingClientRect();
        return Math.max(Math.abs(header.bottom - leading.top), Math.abs(leading.bottom - following.top));
      }

      try {
        await expect.element(getByText('Account history')).toBeVisible();
        expect(rowGaps()).toBeGreaterThan(10);

        window.scrollTo({ top: 440, behavior: 'instant' });
        await expect.poll(() => Math.abs(heading.element().getBoundingClientRect().top)).toBeLessThan(3);
        await expect.poll(rowGaps).toBeLessThan(3);

        const reportEnd = window.scrollY + grid.getBoundingClientRect().bottom;
        window.scrollTo({ top: reportEnd - 50, behavior: 'instant' });
        await expect.poll(() => heading.element().getBoundingClientRect().top).toBeLessThan(-10);
        await expect.poll(rowGaps).toBeLessThan(3);
        await expect
          .poll(() => Math.abs(second.element().getBoundingClientRect().bottom - grid.getBoundingClientRect().bottom))
          .toBeLessThan(3);
      } finally {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });

    it('keeps the last compact row clear of an auxiliary scrollbar in a bounded panel', async function finalRow() {
      const { getByRole } = await render(
        <div style={{ inlineSize: '20rem' }}>
          <PlaygroundExample size="sm" maxBlockSize="10rem" />
        </div>
      );
      const grid = getByRole('grid', { name: 'Account renewals' }).element();
      const port = grid.parentElement!;
      port.style.scrollbarWidth = 'none';
      await expect.poll(() => port.hasAttribute('data-table-overlay-scrollbar')).toBe(true);

      port.scrollTop = port.scrollHeight;
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      const lastRow = getByRole('rowheader', { name: 'Zachary' });
      await expect.element(rail).toBeVisible();
      await expect
        .poll(() => lastRow.element().getBoundingClientRect().bottom - rail.element().getBoundingClientRect().top)
        .toBeLessThanOrEqual(1);
    });

    it('updates the horizontal control when an RTL ancestor starts clipping the panel', async function rtlClip() {
      const { getByRole, getByTestId } = await render(
        <div dir="rtl" style={{ inlineSize: '18rem', blockSize: '8rem' }} data-testid="rtl-panel">
          <PlaygroundExample maxBlockSize="14rem" pinnedColumns={2} />
        </div>
      );
      const clip = getByTestId('rtl-panel').element() as HTMLElement;
      const grid = getByRole('grid', { name: 'Account renewals' }).element();
      const port = grid.parentElement!;
      clip.style.overflow = 'hidden';
      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      await expect.element(rail).toBeVisible();
      await expect
        .poll(() => Math.abs(rail.element().getBoundingClientRect().bottom - clip.getBoundingClientRect().bottom))
        .toBeLessThan(1);
      rail.element().focus();
      await userEvent.keyboard('{End}');
      await expect.poll(() => port.scrollLeft).toBe(port.clientWidth - port.scrollWidth);
      await userEvent.keyboard('{Home}');
      await expect.poll(() => port.scrollLeft).toBe(0);
    });

    it('pins the leading record without the header and respects the table direction', async function leadingRow() {
      const { getByRole, getByTestId } = await render(
        <div style={{ inlineSize: '20rem', blockSize: '10rem', overflowY: 'auto' }} data-testid="report">
          <PlaygroundExample dir="rtl" stickyHeader={false} pinnedRows={1} />
        </div>
      );
      const report = getByTestId('report').element();
      const grid = getByRole('grid', { name: 'Account renewals' }).element();
      const port = grid.parentElement!;
      const lead = getByRole('rowheader', { name: 'Andrea' });
      const heading = getByRole('columnheader', { name: 'Name' });
      report.scrollTop = 120;

      await expect
        .poll(() => Math.abs(lead.element().getBoundingClientRect().top - report.getBoundingClientRect().top))
        .toBeLessThan(2);
      expect(heading.element().getBoundingClientRect().bottom).toBeLessThan(report.getBoundingClientRect().top);

      const rail = getByRole('scrollbar', { name: 'Horizontal table scroll' });
      rail.element().focus();
      await userEvent.keyboard('{End}');
      await expect.poll(() => port.scrollLeft).toBe(port.clientWidth - port.scrollWidth);
    });
  });
});
