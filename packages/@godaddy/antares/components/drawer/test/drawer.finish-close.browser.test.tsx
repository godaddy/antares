import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';
import { DefaultExample } from '../examples/default.tsx';
import { NestedExample } from '../examples/nested.tsx';
import { PlacementsExample } from '../examples/placements.tsx';
import { PreventDismissalExample } from '../examples/prevent-dismissal.tsx';
import { RejectedDismissalExample } from '../examples/rejected-dismissal.tsx';
import { ENTER_TIMEOUT } from '#test/utils/test-helpers.tsx';

const NativeObserver = window.IntersectionObserver;

/** Withholds the off-screen report for the sheet content, as Sheet misses it in adobe/react-spectrum#10897. */
class WithholdingObserver extends NativeObserver {
  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    let hasEntered = false;
    super(function withhold(entries, observer) {
      const kept = entries.filter(function keep(entry) {
        if (!(entry.target as HTMLElement).hasAttribute('data-sheet-content')) return true;
        hasEntered ||= entry.intersectionRatio > 0;
        return !hasEntered || entry.intersectionRatio > 0;
      });
      if (kept.length) callback(kept, observer);
    }, options);
  }
}

describe('@godaddy/antares', function antares() {
  describe('#Drawer finish close', function finishCloseTests() {
    let listeners: AbortController;

    beforeEach(function withhold() {
      window.IntersectionObserver = WithholdingObserver;
      listeners = new AbortController();
    });

    afterEach(function restore() {
      window.IntersectionObserver = NativeObserver;
      listeners.abort();
    });

    it.each(['Escape', 'swipe'])(
      'unmounts and restores focus when Sheet misses the %s exit',
      async function missedExit(method) {
        const { getByRole } = await render(<DefaultExample />);
        const trigger = getByRole('button', { name: 'Open drawer' });

        await trigger.click();
        const dialog = getByRole('dialog');
        await expect.element(dialog).toHaveFocus();

        if (method === 'Escape') {
          await userEvent.keyboard('{Escape}');
        } else {
          dialog.element().closest<HTMLElement>('[data-sheet-scroll]')!.scrollTo({ top: 0, left: 0 });
        }
        await expect.element(dialog).not.toBeInTheDocument();
        await expect.element(trigger).toHaveFocus();
      }
    );

    it.each(['left', 'right', 'top', 'bottom'] as const)(
      'recovers a missed swipe exit from a controlled %s drawer',
      async function missedControlledExit(placement) {
        const { getByRole } = await render(<PlacementsExample />);
        const trigger = getByRole('button', { name: `Open ${placement}` });

        await trigger.click();
        const dialog = getByRole('dialog', { name: `${placement} drawer` });
        await expect.element(dialog).toHaveFocus();

        const scroller = dialog.element().closest<HTMLElement>('[data-sheet-scroll]')!;
        await expect
          .poll(
            function entered() {
              const box = dialog.element().getBoundingClientRect();
              return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
            },
            { timeout: ENTER_TIMEOUT }
          )
          .toBe(true);
        const end = placement === 'top' || placement === 'left';
        scroller.scrollTo({
          top: end ? scroller.scrollHeight : 0,
          left: end ? scroller.scrollWidth : 0
        });

        await expect.element(dialog).not.toBeInTheDocument();
        await expect.element(trigger).toHaveFocus();
      }
    );

    it('recovers only the top nested drawer when Sheet misses its swipe exit', async function missedNestedExit() {
      const { getByRole } = await render(<NestedExample />);

      await getByRole('button', { name: 'Open settings' }).click();
      const parent = getByRole('dialog', { name: 'Settings' });
      await expect.element(parent).toHaveFocus();

      const trigger = getByRole('button', { name: 'Account' });
      await trigger.click();
      const child = getByRole('dialog', { name: 'Account' });
      await expect.element(child).toHaveFocus();

      child.element().closest<HTMLElement>('[data-sheet-scroll]')!.scrollTo({ top: 0 });

      await expect.element(child).not.toBeInTheDocument();
      await expect.element(parent).toBeVisible();
      await expect.element(trigger).toHaveFocus();
    });

    it('restores a rejected swipe when Sheet misses its exit', async function missedRejectedExit() {
      const { getByRole } = await render(<RejectedDismissalExample />);

      await getByRole('button', { name: 'Open' }).click();
      const dialog = getByRole('dialog', { name: 'Guarded' });
      await expect.element(dialog).toHaveFocus();

      const scroller = dialog.element().closest<HTMLElement>('[data-sheet-scroll]')!;
      const rest = scroller.scrollLeft;
      scroller.scrollTo({ left: 0 });
      expect(scroller.scrollLeft).toBe(0);
      await expect
        .poll(function restored() {
          return scroller.scrollLeft;
        })
        .toBe(rest);

      await getByRole('button', { name: 'Discard' }).click();
      await expect.element(dialog).not.toBeInTheDocument();
    });

    it('keeps a preventDismissal drawer open when it is swiped away while entering', async function preventedEntering() {
      const { getByRole } = await render(<PreventDismissalExample />);
      // Swipe mid-slide, however slow the machine is. The drawer counts as shown only after it handles a
      // scroll that reveals it, and this capturing listener runs first, so swipe on the next one.
      const swiped = new Promise<void>(function swipeWhileEntering(resolve) {
        let hasShown = false;
        document.addEventListener(
          'scroll',
          function onScroll(event) {
            const scroller = event.target;
            if (!(scroller instanceof HTMLElement) || !scroller.hasAttribute('data-sheet-scroll')) return;
            const panel = scroller.querySelector('[data-sheet-content]')?.parentElement;
            if (!panel) return;
            const box = panel.getBoundingClientRect();
            if (box.left >= innerWidth || box.right <= innerWidth || !panel.closest('[data-entering]')) return;
            if (!hasShown) {
              hasShown = true;
              return;
            }
            listeners.abort();
            scroller.scrollTo({ left: 0 });
            resolve();
          },
          { capture: true, signal: listeners.signal }
        );
      });

      await getByRole('button', { name: 'Open' }).click();
      const dialog = getByRole('dialog', { name: 'Unsaved changes' });
      await swiped;
      await expect
        .poll(
          function atRest() {
            const panel = dialog.element().parentElement!;
            const box = panel.getBoundingClientRect();
            return !panel.closest('[data-entering]') && box.left >= 0 && box.right <= innerWidth;
          },
          { timeout: ENTER_TIMEOUT }
        )
        .toBe(true);
      await expect.element(dialog).toBeInTheDocument();
    });

    it('preserves preventDismissal when observer reports are withheld', async function preventedExit() {
      const { getByRole } = await render(<PreventDismissalExample />);

      await getByRole('button', { name: 'Open' }).click();
      const dialog = getByRole('dialog', { name: 'Unsaved changes' });
      await expect.element(dialog).toHaveFocus();

      const scroller = dialog.element().closest<HTMLElement>('[data-sheet-scroll]')!;
      scroller.scrollTo({ left: 0 });
      await new Promise(function settle(resolve) {
        setTimeout(resolve, 600);
      });
      await expect.element(dialog).toBeVisible();

      await getByRole('button', { name: 'Close' }).click();
      await expect.element(dialog).not.toBeInTheDocument();
    });
  });
});
