import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { cleanup, render } from 'vitest-browser-react';
import { VirtualizedExample } from '../examples/virtualized.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table virtualized detail selection', function virtualizedDetailSelectionTests() {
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
  });
});
