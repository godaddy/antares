import {
  Calendar,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { cleanup, render } from 'vitest-browser-react';
import { VirtualizedExample } from '../examples/virtualized.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table virtualized composition', function virtualizedCompositionTests() {
    beforeEach(function enableWindowing() {
      vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
    });

    afterEach(async function restoreWindowing() {
      await cleanup();
      vi.unstubAllGlobals();
    });

    it('keeps expanded details focusable while excluding them from selection', async function focusDisabledSelectionRow() {
      const { getByRole } = await render(
        <VirtualizedExample recordCount={3} defaultExpandedKeys={['ac-1']} defaultSelectedKeys={['ac-1']} />
      );
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      const account = getByRole('rowheader', { name: 'Account 1' }).element();
      const accountRow = account.closest('[role="row"]');
      const checkbox = getByRole('checkbox', { name: 'Select Account 1' });
      const detailRow = grid.querySelector<HTMLElement>('[role="row"][data-key="ac-1-details"]');
      if (!detailRow) throw new Error('Expanded detail row is missing');
      const detailCell = detailRow.querySelector<HTMLElement>('[role="gridcell"]');
      if (!detailCell) throw new Error('Expanded detail cell is missing');

      await expect.element(checkbox).toBeChecked();
      expect(detailRow.getAttribute('aria-selected')).toBe('false');
      expect(detailRow.getAttribute('aria-labelledby')).toBeNull();
      expect(detailRow.getAttribute('aria-label')).toBe('Details for Account 1');

      account.focus();
      await userEvent.keyboard('{ArrowDown}');
      await expect.poll(() => document.activeElement).toBe(detailCell);

      await userEvent.keyboard(' ');
      expect(detailRow.getAttribute('aria-selected')).toBe('false');
      await expect.element(checkbox).toBeChecked();

      await userEvent.click(detailCell);
      expect(detailRow.getAttribute('aria-selected')).toBe('false');
      detailCell.focus();
      await userEvent.keyboard('{ArrowUp}');
      await expect.poll(() => (document.activeElement as HTMLElement | null)?.closest('[role="row"]')).toBe(accountRow);
    });

    it('preserves the appearance of a calendar inside a virtual cell', async function scopedVirtualStyles() {
      const { getByRole } = await render(
        <Virtualizer layout={TableLayout}>
          <Table aria-label="Booking schedule" style={{ blockSize: 420 }}>
            <TableHeader>
              <TableColumn id="booking" isRowHeader>
                Booking
              </TableColumn>
            </TableHeader>
            <TableBody>
              <TableRow id="booking-1" textValue="Booking 1">
                <TableCell>
                  <Calendar aria-label="Booking date" />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Virtualizer>
      );
      const calendar = getByRole('grid', { name: /^Booking date,/ }).element();
      const dateCell = calendar.querySelector('td[role="gridcell"]');
      if (!dateCell) throw new Error('Calendar date cell is missing');

      expect(getComputedStyle(dateCell).paddingInlineStart).toBe('0px');
      expect(getComputedStyle(dateCell).borderBlockStartWidth).toBe('0px');
      const enclosingCell = getByRole('grid', { name: 'Booking schedule' })
        .element()
        .querySelector('div[role="rowheader"]');
      if (!enclosingCell) throw new Error('Table row header is missing');
      expect(getComputedStyle(enclosingCell).borderBlockStartWidth).toBe('1px');
    });
  });
});
