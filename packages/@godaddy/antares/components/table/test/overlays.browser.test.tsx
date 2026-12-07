import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { OverlaysExample } from './fixtures/overlay-tables';

describe('@godaddy/antares', function packageTests() {
  describe('#Table in overlays', function overlayTests() {
    it('keeps modal actions reachable while the surrounding content scrolls to the last record', async function readLastRecord() {
      const { getByRole } = await render(<OverlaysExample />);
      const trigger = getByRole('button', { name: 'Review renewals' });
      await trigger.click();
      const dialog = getByRole('dialog', { name: 'Monthly renewals' });
      const grid = dialog.getByRole('grid').element();
      let scroller = grid.parentElement;
      while (
        scroller &&
        !(scroller.scrollHeight > scroller.clientHeight && /auto|scroll/.test(getComputedStyle(scroller).overflowY))
      ) {
        scroller = scroller.parentElement;
      }
      expect(scroller).toBeInstanceOf(HTMLElement);
      expect(dialog.element().contains(scroller)).toBe(true);
      const done = dialog.getByRole('button', { name: 'Done' });
      const close = dialog.getByRole('button', { name: 'Close' });
      expect(scroller!.contains(done.element())).toBe(false);
      expect(scroller!.contains(close.element())).toBe(false);
      scroller!.scrollTop = scroller!.scrollHeight;
      const lastRow = dialog.getByRole('rowheader', { name: 'Account 36' });
      await expect
        .poll(() => lastRow.element().getBoundingClientRect().bottom)
        .toBeLessThanOrEqual(scroller!.getBoundingClientRect().bottom + 1);
      await done.click();
      await expect.element(trigger).toHaveFocus();
    });

    it('opens a short passive reference and returns focus to its trigger', async function readReference() {
      const { getByRole } = await render(<OverlaysExample />);
      const trigger = getByRole('button', { name: 'Compare plans' });
      await trigger.click();
      const summary = getByRole('table', { name: 'Plan prices' });
      await expect.element(summary.getByRole('rowheader', { name: 'Plus' })).toBeVisible();
      expect(summary.element().querySelector('a,button,input,select,textarea,[tabindex]')).toBeNull();
      await userEvent.keyboard('{Escape}');
      await expect.element(trigger).toHaveFocus();
    });
  });
});
