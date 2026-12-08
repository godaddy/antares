import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { DocumentScrollExample } from '../examples/document-scroll.tsx';
import { OverlaidFooterExample } from '../examples/overlaid-footer.tsx';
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

    it('reveals the final row action above an overlaid footer', async function overlaidAction() {
      const { getByRole } = await render(<OverlaysExample />);
      await getByRole('button', { name: 'Review with overlaid actions' }).click();
      const dialog = getByRole('dialog', { name: 'Review accounts' });
      const rail = dialog.getByRole('scrollbar', { name: 'Horizontal table scroll' });
      await expect.element(rail).toBeVisible();
      rail.element().focus();
      await userEvent.keyboard('{End}');
      const resize = dialog.getByRole('button', { name: 'Resize footer' });
      await resize.click();
      const final = dialog.getByRole('button', { name: 'Open Account 36' });
      const footer = resize.element().closest('[style*="position: absolute"]')!;
      final.element().focus();
      await expect.element(final).toHaveFocus();
      await expect
        .poll(() => final.element().getBoundingClientRect().bottom <= footer.getBoundingClientRect().top + 1)
        .toBe(true);
      await final.click();
    });

    it('continues to the modal footer when a focused scrollbar leaves view', async function leaveModalTable() {
      const { getByRole, getByText } = await render(
        <OverlaidFooterExample>
          {(footerRef) => (
            <>
              <DocumentScrollExample footerRef={footerRef} showReportEnd={false} />
              <p style={{ minBlockSize: '16rem' }}>End of the report</p>
            </>
          )}
        </OverlaidFooterExample>
      );
      const trigger = getByRole('button', { name: 'Review with overlaid actions' });
      await trigger.click();
      const dialog = getByRole('dialog', { name: 'Review accounts' });
      const rail = dialog.getByRole('scrollbar', { name: 'Horizontal table scroll' });
      await expect.element(rail).toBeVisible();
      const scrollbar = rail.element();
      const port = dialog.getByRole('grid', { name: 'Renewals by account' }).element().parentElement!;
      scrollbar.focus({ preventScroll: true });
      await userEvent.keyboard('{End}');
      const horizontalEnd = port.scrollWidth - port.clientWidth;
      await expect.poll(() => port.scrollLeft).toBe(horizontalEnd);

      const reportEnd = getByText('End of the report').element();
      reportEnd.scrollIntoView({ block: 'start', behavior: 'instant' });
      await expect.poll(() => scrollbar.hasAttribute('hidden')).toBe(true);
      await userEvent.keyboard('{Tab}');
      await expect.element(dialog.getByRole('button', { name: 'Resize footer' })).toHaveFocus();
      expect(port.scrollLeft).toBe(horizontalEnd);
      await userEvent.keyboard('{Escape}');
      await expect.element(trigger).toHaveFocus();
    });
  });
});
