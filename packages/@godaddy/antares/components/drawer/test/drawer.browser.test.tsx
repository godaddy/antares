import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { cdp, page, userEvent } from 'vitest/browser';
import { I18nProvider } from 'react-aria-components';
import assume from 'assume';
import { DefaultOpenExample } from '../examples/default-open.tsx';
import { PlacementsExample } from '../examples/placements.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { BottomSheetExample } from '../examples/bottom-sheet.tsx';
import { PlaygroundExample } from '../examples/drawer-playground.tsx';
import { PreventDismissalExample } from '../examples/prevent-dismissal.tsx';
import { NestedExample } from '../examples/nested.tsx';
import { FilteredDismissExample } from '../examples/filtered-dismiss.tsx';
import { NestedPopoverExample } from '../examples/nested-popover.tsx';
import { ScrollableExample } from '../examples/scrollable.tsx';
import { LayerPropsExample } from '../examples/layer-props.tsx';
import { IntrinsicSizingExample } from '../examples/intrinsic-sizing.tsx';
import { ENTER_TIMEOUT } from '#test/utils/test-helpers.tsx';

/** Sheet only takes focus and handles Escape once its slide settles. */
async function waitForEntered(name?: string) {
  await vi.waitFor(
    function entered() {
      const dialog = name ? page.getByRole('dialog', { name }).query() : document.querySelector('[role="dialog"]');
      assume(dialog?.contains(document.activeElement)).is.true();
    },
    { timeout: ENTER_TIMEOUT }
  );
}

describe('@godaddy/antares', function antares() {
  describe('#Drawer', function drawerTests() {
    describe.each(['left', 'right', 'top', 'bottom'] as const)('%s sizing', function oversizedTests(placement) {
      describe.each([1000, 'min-content', 'max-content', 'fit-content'])('%s minimum', function minimumTests(minSize) {
        it.each(['Escape', 'close button', 'swipe'])(
          'closes an oversized drawer with %s and restores focus',
          async function oversizedClose(method) {
            const viewport = { width: innerWidth, height: innerHeight };
            await page.viewport(800, 600);
            try {
              const { getByRole } = await render(<IntrinsicSizingExample placement={placement} minSize={minSize} />);
              const trigger = getByRole('button', { name: 'Open drawer' });
              await trigger.click();
              await waitForEntered();

              const dialog = getByRole('dialog');
              const panel = dialog.element().parentElement!;
              const horizontal = placement === 'left' || placement === 'right';
              expect(horizontal ? panel.offsetWidth : panel.offsetHeight).toBeLessThanOrEqual(
                horizontal ? innerWidth : innerHeight
              );
              if (typeof minSize === 'number') {
                expect(horizontal ? panel.offsetWidth : panel.offsetHeight).toBe(horizontal ? innerWidth : innerHeight);
              }
              await expect
                .poll(
                  function entered() {
                    const box = panel.getBoundingClientRect();
                    return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
                  },
                  { timeout: ENTER_TIMEOUT }
                )
                .toBe(true);

              if (method === 'Escape') {
                await userEvent.keyboard('{Escape}');
              } else if (method === 'close button') {
                await getByRole('button', { name: 'Close' }).click();
              } else {
                const scroller = panel.closest<HTMLElement>('[data-sheet-scroll]')!;
                const end = placement === 'left' || placement === 'top';
                scroller.scrollTo({ top: end ? scroller.scrollHeight : 0, left: end ? scroller.scrollWidth : 0 });
              }

              await expect.element(dialog).not.toBeInTheDocument();
              await expect.element(trigger).toHaveFocus();
            } finally {
              await page.viewport(viewport.width, viewport.height);
            }
          }
        );
      });

      it.each(['max-content', 'fit-content'])(
        'preserves %s minimum sizing below the viewport',
        async function intrinsicMinimum(minSize) {
          const { getByRole } = await render(
            <IntrinsicSizingExample placement={placement} minSize={minSize} maxSize={40} contentSize={200} />
          );
          await getByRole('button', { name: 'Open drawer' }).click();
          await waitForEntered();

          const dialog = getByRole('dialog');
          const panel = dialog.element().parentElement!;
          const horizontal = placement === 'left' || placement === 'right';
          const size = horizontal ? panel.offsetWidth : panel.offsetHeight;
          expect(size).toBeGreaterThanOrEqual(200);
          expect(size).toBeLessThan(400);
          expect(horizontal ? getComputedStyle(panel).minInlineSize : getComputedStyle(panel).minBlockSize).toBe(
            minSize
          );

          await userEvent.keyboard('{Escape}');
          await expect.element(dialog).not.toBeInTheDocument();
        }
      );
    });

    it('opens DefaultExample and renders drawer content', async function openDefault() {
      const { getByRole } = await render(<DefaultExample />);

      await getByRole('button', { name: 'Open drawer' }).click();

      await vi.waitFor(async function open() {
        const dialog = getByRole('dialog').query();
        assume(dialog).is.not.equal(null);
        assume(dialog?.textContent).includes('Drawer content goes here.');
      });
      await waitForEntered();
    });

    it('opens DefaultExample with Enter key', async function keyboardOpen() {
      const { getByRole } = await render(<DefaultExample />);

      await userEvent.keyboard('{Tab}');
      await userEvent.keyboard('{Enter}');

      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();
    });

    it('closes DefaultExample with Escape key', async function keyboardClose() {
      const { getByRole } = await render(<DefaultExample />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();

      await userEvent.keyboard('{Escape}');
      await vi.waitFor(async function close() {
        assume(getByRole('dialog').query()).equals(null);
      });
    });

    it('closes BottomSheetExample when close button is pressed', async function closeButton() {
      const { getByRole } = await render(<BottomSheetExample />);

      await getByRole('button', { name: 'Open bottom sheet' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();

      await getByRole('button', { name: 'Close' }).click();
      await vi.waitFor(async function close() {
        assume(getByRole('dialog').query()).equals(null);
      });
    });

    it.each([
      ['right', undefined, undefined],
      ['right', 'min-content', 'min-content'],
      ['bottom', 'min-content', 'min-content'],
      ['right', 'max-content', 'max-content'],
      ['bottom', 'max-content', 'max-content'],
      ['right', 'fit-content', 'fit-content'],
      ['bottom', 'fit-content', 'fit-content'],
      ['right', 'max-content', 40]
    ] as const)(
      'opens PlaygroundExample with %s sizing (%s, %s)',
      async function playground(placement, minSize, maxSize) {
        const { getByRole } = await render(
          <PlaygroundExample placement={placement} minSize={minSize} maxSize={maxSize} />
        );

        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();

        const dialog = getByRole('dialog');
        await expect.element(dialog).toHaveTextContent('Drawer content!');
        const panel = dialog.element().parentElement!;
        const style = getComputedStyle(panel);
        const horizontal = placement === 'right';
        if (minSize) expect(horizontal ? style.minInlineSize : style.minBlockSize).toBe(minSize);
        if (typeof maxSize === 'string') expect(horizontal ? style.maxInlineSize : style.maxBlockSize).toBe(maxSize);
        if (maxSize === 40) expect(panel.offsetWidth).toBeGreaterThan(40);
        if (maxSize === 'min-content' && horizontal) {
          const range = document.createRange();
          range.selectNodeContents(dialog.getByText('Drawer content!').element());
          expect(range.getClientRects().length).toBeGreaterThan(1);
        }
      }
    );

    it('closes DefaultExample when the backdrop is pressed', async function backdropClose() {
      const { getByRole } = await render(<DefaultExample />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await waitForEntered();

      await userEvent.click(document.body, { position: { x: 10, y: 10 } });
      await vi.waitFor(async function close() {
        assume(getByRole('dialog').query()).equals(null);
      });
    });

    it('prevents backdrop dismiss with preventDismissal', async function noBackdropClose() {
      const { getByRole } = await render(<PreventDismissalExample />);

      await getByRole('button', { name: 'Open' }).click();
      await waitForEntered();

      await userEvent.click(document.body, { position: { x: 10, y: 10 } });
      await new Promise(function settle(r) {
        setTimeout(r, 600);
      });
      assume(getByRole('dialog').query()).is.not.equal(null);
    });

    it('prevents Escape dismiss with preventDismissal', async function noEscape() {
      const { getByRole } = await render(<PreventDismissalExample />);

      await getByRole('button', { name: 'Open' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();

      await userEvent.keyboard('{Escape}');
      await new Promise(function settle(r) {
        setTimeout(r, 600);
      });
      assume(getByRole('dialog').query()).is.not.equal(null);

      await getByRole('button', { name: 'Close' }).click();
      await vi.waitFor(async function close() {
        assume(getByRole('dialog').query()).equals(null);
      });
    });

    it('stacks a nested drawer and returns to the parent on close', async function nested() {
      const { getByRole } = await render(<NestedExample />);

      await getByRole('button', { name: 'Open settings' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog', { name: 'Settings' }).query()).is.not.equal(null);
      });
      await waitForEntered();

      await getByRole('button', { name: 'Account' }).click();
      await vi.waitFor(async function nestedOpen() {
        assume(getByRole('dialog', { name: 'Account' }).query()).is.not.equal(null);
      });
      await waitForEntered('Account');

      const parent = getByRole('dialog', { name: 'Settings', includeHidden: true })
        .element()
        .closest('[data-stack-index]');
      const child = getByRole('dialog', { name: 'Account' }).element().closest('[data-stack-index]');
      assume(parent?.getAttribute('data-stack-index')).equals('0');
      assume(parent?.hasAttribute('data-has-descendants')).is.true();
      assume(child?.getAttribute('data-stack-index')).equals('1');

      await userEvent.keyboard('{Escape}');
      await vi.waitFor(async function nestedClose() {
        assume(getByRole('dialog', { name: 'Account' }).query()).equals(null);
      });
      assume(getByRole('dialog', { name: 'Settings' }).query()).is.not.equal(null);
    });

    it('shouldCloseOnInteractOutside filters dismiss', async function filteredDismiss() {
      const { getByRole } = await render(<FilteredDismissExample />);

      await getByRole('button', { name: 'Open' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();

      await userEvent.click(document.body, { position: { x: 10, y: 10 } });

      await new Promise(function settle(r) {
        setTimeout(r, 600);
      });
      assume(getByRole('dialog').query()).is.not.equal(null);
    });

    it('popover inside drawer does not close drawer', async function nestedPopover() {
      const { getByRole, getByText } = await render(<NestedPopoverExample />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog', { name: 'Nested popover' }).query()).is.not.equal(null);
      });
      await waitForEntered();

      await getByRole('button', { name: 'Open popover' }).click();
      await vi.waitFor(async function popoverOpen() {
        assume(getByText('Popover inside drawer').query()).is.not.equal(null);
      });

      assume(getByRole('dialog', { name: 'Nested popover' }).query()).is.not.equal(null);
    });

    it('scrolls the Content region while the title row stays pinned', async function scrollableContent() {
      const { getByRole } = await render(<ScrollableExample />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog', { name: 'Terms' }).query()).is.not.equal(null);
      });
      await waitForEntered();

      const dialog = getByRole('dialog', { name: 'Terms' }).element();
      const content = dialog.querySelector('section') as HTMLElement;
      assume(getComputedStyle(content).overflowY).equals('auto');

      // The title row is a content-sized grid track, so it cannot be squeezed by the content:
      // the scrolling region ends inside the panel rather than overflowing it.
      const title = dialog.querySelector('[slot="title"]') as HTMLElement;
      assume(title.getBoundingClientRect().bottom <= content.getBoundingClientRect().top).is.true();
      assume(content.getBoundingClientRect().bottom <= dialog.getBoundingClientRect().bottom).is.true();
    });

    it('routes className and each layer bag to its own element', async function layerProps() {
      const dialogRef = createRef<HTMLElement>();
      const { getByRole } = await render(<LayerPropsExample dialogRef={dialogRef} />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await vi.waitFor(async function open() {
        assume(getByRole('dialog').query()).is.not.equal(null);
      });
      await waitForEntered();

      const dialog = document.querySelector('.custom-dialog') as HTMLElement;
      const container = document.querySelector('.custom-container') as HTMLElement;
      const overlay = document.querySelector('.custom-overlay') as HTMLElement;

      assume(dialog?.getAttribute('role')).equals('dialog');
      assume(dialogRef.current).equals(dialog);
      assume(container?.contains(dialog as Node)).is.true();
      assume(overlay?.contains(container as Node)).is.false();

      assume(container.className.split(' ').length).is.above(1);
      assume(overlay.className.split(' ').length).is.above(1);

      assume(container.lang).equals('fr');
      assume(getComputedStyle(container).outlineOffset).equals('7px');
      assume(getComputedStyle(container).maxInlineSize).equals('300px');
      assume(getComputedStyle(dialog).outlineOffset).equals('5px');
      assume(getComputedStyle(overlay).backgroundColor).equals('rgb(1, 2, 3)');
    });

    it('opens uncontrolled with defaultOpen', async function defaultOpen() {
      const { getByRole } = await render(<DefaultOpenExample />);

      await waitForEntered('Welcome');
      await getByRole('button', { name: 'Close' }).click();
      await expect.element(getByRole('dialog', { name: 'Welcome' })).not.toBeInTheDocument();
    });

    it('dims the page behind the root drawer only', async function backdrop() {
      const { getByRole } = await render(<NestedExample />);

      await getByRole('button', { name: 'Open settings' }).click();
      await waitForEntered('Settings');
      await getByRole('button', { name: 'Account' }).click();
      await waitForEntered('Account');

      function backdropOf(name: string) {
        const dialog = getByRole('dialog', { name, includeHidden: true }).element();
        return dialog.closest('[data-sheet-scroll]')!.parentElement!.querySelector(':scope > [data-stack-index]')!;
      }
      expect(getComputedStyle(backdropOf('Settings')).backgroundColor).toBe('rgba(0, 0, 0, 0.6)');
      expect(getComputedStyle(backdropOf('Account')).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    });

    it('keeps a left drawer on the left in a right-to-left locale', async function rtl() {
      const { getByRole } = await render(
        <I18nProvider locale="ar-EG">
          <PlacementsExample />
        </I18nProvider>
      );

      await getByRole('button', { name: 'Open left' }).click();
      await waitForEntered('left drawer');

      const panel = getByRole('dialog', { name: 'left drawer' }).element().parentElement!;
      assume(panel.getAttribute('dir')).equals('rtl');
      await expect.poll(() => Math.round(panel.getBoundingClientRect().left)).toBe(0);
    });

    describe('default sizing', function defaultSizing() {
      async function openIntrinsic(placement: 'left' | 'right' | 'top', width: number, height: number) {
        await page.viewport(width, height);
        const { getByRole } = await render(<IntrinsicSizingExample placement={placement} />);
        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();
        const panel = getByRole('dialog').element().parentElement!;
        await expect
          .poll(
            function rested() {
              const box = panel.getBoundingClientRect();
              return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
            },
            { timeout: ENTER_TIMEOUT }
          )
          .toBe(true);
        return panel.getBoundingClientRect();
      }

      it.each([
        [800, 600],
        [375, 667]
      ])('stops a tall top drawer 5rem from the bottom at %sx%s', async function topGap(width, height) {
        const viewport = { width: innerWidth, height: innerHeight };
        try {
          const box = await openIntrinsic('top', width, height);
          expect(Math.round(box.top)).toBe(0);
          expect(Math.round(box.bottom)).toBe(height - 80);
          expect(Math.round(box.width)).toBe(width);
        } finally {
          await page.viewport(viewport.width, viewport.height);
        }
      });

      it.each([
        ['left', 800, 400],
        ['right', 800, 400],
        ['right', 375, 300]
      ] as const)('limits a wide %s drawer at %spx to %spx', async function sideWidth(placement, width, expected) {
        const viewport = { width: innerWidth, height: innerHeight };
        try {
          const box = await openIntrinsic(placement, width, 600);
          expect(Math.round(box.width)).toBe(expected);
          expect(Math.round(box.height)).toBe(600);
        } finally {
          await page.viewport(viewport.width, viewport.height);
        }
      });

      it.each(['left', 'right'] as const)(
        'spans the full height with short content on the %s',
        async function short(p) {
          const { getByRole } = await render(<PlaygroundExample placement={p} />);
          await getByRole('button', { name: 'Open drawer' }).click();
          await waitForEntered();

          const panel = getByRole('dialog').element().parentElement!;
          expect(Math.round(panel.getBoundingClientRect().height)).toBe(innerHeight);
        }
      );
    });

    describe('safe areas', function safeAreas() {
      const insets = { top: 44, right: 30, bottom: 34, left: 20 };
      const facing = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
      type Placement = keyof typeof facing;

      async function withInsets(run: () => Promise<void>) {
        const session = cdp() as unknown as { send: (method: string, params?: unknown) => Promise<unknown> };
        await session.send('Emulation.setSafeAreaInsetsOverride', { insets });
        try {
          await run();
        } finally {
          await session.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
        }
      }

      async function openAtRest(placement: Placement, minSize?: string) {
        const { getByRole } = await render(<IntrinsicSizingExample placement={placement} minSize={minSize} />);
        await getByRole('button', { name: 'Open drawer' }).click();
        await waitForEntered();
        const panel = getByRole('dialog').element().parentElement!;
        await expect
          .poll(
            function rested() {
              const box = panel.getBoundingClientRect();
              return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
            },
            { timeout: ENTER_TIMEOUT }
          )
          .toBe(true);

        for (const control of [
          getByRole('heading', { name: 'Intrinsic sizing' }),
          getByRole('button', { name: 'Close' })
        ]) {
          const box = control.element().getBoundingClientRect();
          expect(box.top).toBeGreaterThanOrEqual(insets.top);
          expect(box.left).toBeGreaterThanOrEqual(insets.left);
          expect(box.right).toBeLessThanOrEqual(innerWidth - insets.right);
          expect(box.bottom).toBeLessThanOrEqual(innerHeight - insets.bottom);
        }
        return panel;
      }

      it.each(['top', 'bottom', 'left', 'right'] as const)(
        'pads the safe areas a %s drawer touches and keeps its controls inside them',
        async function clear(placement) {
          await withInsets(async function run() {
            const panel = await openAtRest(placement);

            const style = getComputedStyle(panel);
            for (const edge of ['top', 'right', 'bottom', 'left'] as const) {
              const expected = edge === facing[placement] ? 0 : insets[edge];
              expect(style.getPropertyValue(`padding-${edge}`)).toBe(`${expected}px`);
            }
            if (placement === 'top' || placement === 'bottom') {
              const box = panel.getBoundingClientRect();
              const gap = placement === 'top' ? innerHeight - box.bottom : box.top;
              expect(Math.round(gap)).toBe(80 + insets[facing[placement]]);
            }
          });
        }
      );

      it.each(['top', 'bottom', 'left', 'right'] as const)(
        'stops a full-size %s drawer at the safe area on the edge facing the page',
        async function fullSize(placement) {
          await withInsets(async function run() {
            const box = (await openAtRest(placement, '100vmax')).getBoundingClientRect();
            const gap = {
              top: innerHeight - box.bottom,
              bottom: box.top,
              left: innerWidth - box.right,
              right: box.left
            };
            expect(Math.round(gap[placement])).toBe(insets[facing[placement]]);
          });
        }
      );
    });
  });
});
