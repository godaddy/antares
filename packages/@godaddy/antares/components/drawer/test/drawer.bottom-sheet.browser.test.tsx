import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { cdp, page, userEvent } from 'vitest/browser';
import assume from 'assume';
import { PlaygroundExample } from '../examples/drawer-playground.tsx';
import { TallBottomSheetExample } from '../examples/tall-bottom-sheet.tsx';
import { IntrinsicSizingExample } from '../examples/intrinsic-sizing.tsx';
import { ENTER_TIMEOUT } from '#test/utils/test-helpers.tsx';

type Session = { send: (method: string, params?: unknown) => Promise<unknown> };

const GAP = 80;

async function waitForEntered() {
  await vi.waitFor(
    function entered() {
      assume(document.querySelector('[role="dialog"]')?.contains(document.activeElement)).is.true();
    },
    { timeout: ENTER_TIMEOUT }
  );
}

async function withViewport(width: number, height: number, run: () => Promise<void>) {
  const viewport = { width: innerWidth, height: innerHeight };
  await page.viewport(width, height);
  try {
    await run();
  } finally {
    await page.viewport(viewport.width, viewport.height);
  }
}

/** Runs with a touch screen as the primary pointer, so `(pointer: coarse)` matches. */
async function withCoarsePointer(run: () => Promise<void>) {
  const session = cdp() as unknown as Session;
  await session.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  try {
    await run();
  } finally {
    await session.send('Emulation.setTouchEmulationEnabled', { enabled: false });
  }
}

/** Undoes the test page's global `border-box` reset, which the library doesn't ship. */
function removeBoxSizingReset() {
  const style = document.createElement('style');
  style.textContent = '*, *::before, *::after { box-sizing: content-box; }';
  document.head.append(style);
  return function restore() {
    style.remove();
  };
}

function getPanel() {
  return page.getByRole('dialog').element().parentElement!;
}

/** The panel rests once it sits flush with the bottom edge. */
async function waitForRest() {
  await expect.poll(() => Math.round(getPanel().getBoundingClientRect().bottom)).toBe(innerHeight);
}

/** The handle's computed style, or `undefined` when the dialog draws none. */
function getHandle() {
  const style = getComputedStyle(page.getByRole('dialog').element(), '::before');
  return style.content === 'none' ? undefined : style;
}

async function openTallSheet() {
  const { getByRole } = await render(<TallBottomSheetExample />);
  const trigger = getByRole('button', { name: 'Open tall bottom sheet' });
  await trigger.click();
  await waitForEntered();
  await waitForRest();
  return trigger;
}

describe('@godaddy/antares', function antares() {
  describe('#Drawer bottom sheet', function bottomSheetTests() {
    it('renders a decorative handle centered at the top of a bottom drawer on touch screens', async function handle() {
      await withCoarsePointer(async function run() {
        const { getByRole } = await render(<PlaygroundExample placement="bottom" showTitle />);
        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();

        const handle = getHandle();
        assume(handle).is.not.equal(undefined);
        expect(handle!.width).toBe('40px');
        expect(handle!.height).toBe('4px');
        expect(handle!.top).toBe('8px');
        expect(handle!.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');

        const dialog = page.getByRole('dialog').element();
        const sideSpace = (dialog.clientWidth - 40) / 2;
        expect(Math.abs(Number.parseFloat(handle!.marginLeft) - sideSpace)).toBeLessThanOrEqual(1);
        expect(Math.abs(Number.parseFloat(handle!.marginRight) - sideSpace)).toBeLessThanOrEqual(1);

        // React Aria animates and closes the sheet by tracking the dialog, so the handle must sit inside it.
        const box = dialog.getBoundingClientRect();
        expect(box.top - getPanel().getBoundingClientRect().top).toBeLessThanOrEqual(1);
        const title = getByRole('heading', { name: 'Drawer title' }).element().getBoundingClientRect();
        expect(title.top - box.top).toBeGreaterThanOrEqual(12);
      });
    });

    it('keeps the handle opaque in forced colors', async function forcedColors() {
      const session = cdp() as unknown as Session;
      await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
      try {
        await withCoarsePointer(async function run() {
          const { getByRole } = await render(<PlaygroundExample placement="bottom" />);
          await getByRole('button', { name: 'Open drawer' }).click();
          await waitForEntered();

          expect(matchMedia('(forced-colors: active)').matches).toBe(true);
          const background = getHandle()!.backgroundColor;
          expect(background).toMatch(/^rgb\(/);
          expect(background).not.toBe(getComputedStyle(getPanel()).backgroundColor);
        });
      } finally {
        await session.send('Emulation.setEmulatedMedia', { features: [] });
      }
    });

    it('renders no handle or handle space on a bottom drawer with a mouse', async function fineHandle() {
      const { getByRole } = await render(<PlaygroundExample placement="bottom" />);
      await getByRole('button', { name: 'Open drawer' }).click();
      await waitForEntered();

      expect(matchMedia('(pointer: fine)').matches).toBe(true);
      assume(getHandle()).equals(undefined);
      expect(getComputedStyle(page.getByRole('dialog').element()).paddingTop).toBe('0px');
    });

    it.each(['left', 'right', 'top'] as const)('renders no handle on a %s drawer', async function noHandle(placement) {
      await withCoarsePointer(async function run() {
        const { getByRole } = await render(<PlaygroundExample placement={placement} />);
        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();

        assume(getHandle()).equals(undefined);
      });
    });

    it('renders no handle when preventDismissal is set', async function noHandlePrevented() {
      await withCoarsePointer(async function run() {
        const { getByRole } = await render(<PlaygroundExample placement="bottom" preventDismissal />);
        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();

        assume(getHandle()).equals(undefined);
      });
    });

    it.each([
      ['bottom', '16px', '0px'],
      ['top', '0px', '16px'],
      ['left', '0px', '0px'],
      ['right', '0px', '0px']
    ] as const)('rounds a %s drawer', async function rounding(placement, top, bottom) {
      const { getByRole } = await render(<PlaygroundExample placement={placement} />);
      await getByRole('button', { name: 'Open drawer' }).click();
      await waitForEntered();

      const style = getComputedStyle(getPanel());
      expect([style.borderTopLeftRadius, style.borderTopRightRadius]).toEqual([top, top]);
      expect([style.borderBottomLeftRadius, style.borderBottomRightRadius]).toEqual([bottom, bottom]);
    });

    it.each([
      [800, 600],
      [375, 667]
    ])('stops a tall bottom drawer 5rem from the top at %sx%s', async function heightLimit(width, height) {
      await withViewport(width, height, async function run() {
        await openTallSheet();

        const box = getPanel().getBoundingClientRect();
        expect(Math.round(box.top)).toBe(GAP);
        expect(Math.round(box.bottom)).toBe(height);
      });
    });

    it('keeps the height limit when the viewport resizes while open', async function resize() {
      await withViewport(800, 600, async function run() {
        await openTallSheet();

        await page.viewport(375, 667);
        await expect.poll(() => Math.round(getPanel().getBoundingClientRect().top)).toBe(GAP);
        await expect.poll(() => Math.round(getPanel().getBoundingClientRect().bottom)).toBe(667);
      });
    });

    it('lets a short bottom drawer size to its content', async function shortSheet() {
      const { getByRole } = await render(<PlaygroundExample placement="bottom" />);
      await getByRole('button', { name: 'Open drawer' }).click();
      await waitForEntered();
      await waitForRest();

      expect(getPanel().getBoundingClientRect().top).toBeGreaterThan(innerHeight / 2);
      expect(Math.round(getPanel().getBoundingClientRect().width)).toBe(innerWidth);
    });

    it('scrolls long content while the title stays pinned', async function scrolls() {
      await withViewport(375, 667, async function run() {
        await openTallSheet();

        const dialog = page.getByRole('dialog', { name: 'Order details' }).element();
        const content = dialog.querySelector('section') as HTMLElement;
        const title = page.getByRole('heading', { name: 'Order details' }).element();
        const titleTop = title.getBoundingClientRect().top;
        expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);

        content.scrollTop = content.scrollHeight;
        await expect.poll(() => content.scrollTop).toBeGreaterThan(0);
        expect(title.getBoundingClientRect().top).toBe(titleTop);
        expect(content.getBoundingClientRect().bottom).toBeLessThanOrEqual(dialog.getBoundingClientRect().bottom);
        expect(dialog.getBoundingClientRect().bottom).toBeLessThanOrEqual(getPanel().getBoundingClientRect().bottom);
      });
    });

    it('keeps clear of the safe areas on a page without a box-sizing reset', async function safeAreas() {
      const session = cdp() as unknown as Session;
      await session.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 44, bottom: 34 } });
      const restore = removeBoxSizingReset();
      try {
        await withViewport(375, 667, async function run() {
          await openTallSheet();

          const panel = getPanel();
          const dialog = page.getByRole('dialog').element();
          expect(Math.round(panel.getBoundingClientRect().top)).toBe(GAP + 44);
          expect(getComputedStyle(panel).paddingBlockEnd).toBe('34px');
          expect(Math.round(dialog.getBoundingClientRect().bottom)).toBeLessThanOrEqual(667 - 34);
        });
      } finally {
        restore();
        await session.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
      }
    });

    it('fits an intrinsic minimum within the viewport alongside the handle and safe areas without a box-sizing reset', async function intrinsic() {
      const session = cdp() as unknown as Session;
      await session.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 44, bottom: 34 } });
      const restore = removeBoxSizingReset();
      try {
        await withCoarsePointer(async function coarse() {
          await withViewport(375, 667, async function run() {
            const { getByRole } = await render(<IntrinsicSizingExample placement="bottom" minSize="max-content" />);
            await getByRole('button', { name: 'Open drawer' }).click();
            await waitForEntered();
            await waitForRest();

            assume(getHandle()).is.not.equal(undefined);
            expect(getPanel().offsetHeight).toBe(667 - 44);
          });
        });
      } finally {
        restore();
        await session.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
      }
    });

    it.each(['close button', 'Escape', 'tap above the sheet', 'swipe'])(
      'closes a tall bottom drawer with %s and restores focus',
      async function closes(method) {
        await withViewport(375, 667, async function run() {
          const trigger = await openTallSheet();
          const dialog = page.getByRole('dialog', { name: 'Order details' });

          if (method === 'close button') {
            await page.getByRole('button', { name: 'Close' }).click();
          } else if (method === 'Escape') {
            await userEvent.keyboard('{Escape}');
          } else if (method === 'tap above the sheet') {
            await userEvent.click(document.body, { position: { x: 187, y: GAP / 2 } });
          } else {
            dialog.element().closest<HTMLElement>('[data-sheet-scroll]')!.scrollTo({ top: 0 });
          }

          await expect.element(dialog).not.toBeInTheDocument();
          await expect.element(trigger).toHaveFocus();
        });
      }
    );

    it('traps focus inside the bottom drawer', async function focusTrap() {
      await withViewport(375, 667, async function run() {
        await openTallSheet();
        const dialog = page.getByRole('dialog', { name: 'Order details' }).element();

        for (let i = 0; i < 4; i++) {
          await userEvent.keyboard('{Tab}');
          assume(dialog.contains(document.activeElement)).is.true();
        }
      });
    });
  });
});
