import { expect, vi } from 'vitest';
import { cdp, page } from 'vitest/browser';
import { set } from '#components/icon';

type CdpSession = { send: (method: string, params?: unknown) => Promise<unknown> };

/**
 * Upper bound for an overlay to finish sliding in. Pass it to `vi.waitFor` and `expect.poll`, whose
 * 1s default is shorter than a drawer's slide-in on a loaded CI runner.
 */
export const ENTER_TIMEOUT = 5000;

/**
 * Wait for overlays to finish entering or exiting, for running time-based animations to finish,
 * and for the next paint. Use before a screenshot instead of a fixed delay: the Visual project
 * turns CSS motion off, so this resolves as soon as the UI is at rest, however slow the machine.
 *
 * @example
 * ```tsx
 * import { waitForSettled } from '#test/utils/test-helpers.tsx';
 *
 * await getByRole('button', { name: 'Open drawer' }).click();
 * await waitForSettled();
 * await expect(document.body).toMatchScreenshot('open');
 * ```
 */
export async function waitForSettled() {
  await vi.waitFor(
    function settled() {
      if (document.querySelector('[data-entering], [data-exiting]')) {
        throw new Error('Expected overlays to finish entering and exiting');
      }
    },
    { timeout: ENTER_TIMEOUT }
  );
  await Promise.all(
    document
      .getAnimations()
      .filter(function willFinish(animation) {
        // Scroll-driven animations follow scroll position and never finish on their own.
        const isTimeBased = animation.timeline instanceof DocumentTimeline;
        return isTimeBased && animation.effect?.getComputedTiming().endTime !== Infinity;
      })
      .map((animation) => animation.finished.catch(() => undefined))
  );
  await document.fonts.ready;
  await new Promise(function nextPaint(resolve) {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });
}

/**
 * Wait for focus to move into the dialog named `name`, or into any dialog. Sheet moves focus into a
 * drawer and handles Escape only once its slide settles.
 */
export async function waitForEntered(name?: string) {
  await vi.waitFor(
    function entered() {
      const dialog = name ? page.getByRole('dialog', { name }).query() : document.querySelector('[role="dialog"]');
      if (!dialog?.contains(document.activeElement)) throw new Error('Expected focus inside the dialog');
    },
    { timeout: ENTER_TIMEOUT }
  );
}

/** Wait until `element` lies entirely inside the viewport, as a drawer does once it has slid in. */
export async function waitForOnScreen(element: Element) {
  await expect
    .poll(
      function onScreen() {
        const box = element.getBoundingClientRect();
        return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
      },
      { timeout: ENTER_TIMEOUT }
    )
    .toBe(true);
}

/** Run `run` at a `width` by `height` viewport, then restore the previous size. */
export async function withViewport(width: number, height: number, run: () => Promise<void>) {
  const viewport = { width: innerWidth, height: innerHeight };
  await page.viewport(width, height);
  try {
    await run();
  } finally {
    await page.viewport(viewport.width, viewport.height);
  }
}

/** Turn on a touch screen as the primary pointer, so `(pointer: coarse)` matches, or turn it off. */
export function setTouchEmulation(enabled: boolean) {
  return (cdp() as unknown as CdpSession).send('Emulation.setTouchEmulationEnabled', { enabled, maxTouchPoints: 1 });
}

/** Run `run` with a touch screen as the primary pointer. */
export async function withTouchEmulation(run: () => Promise<void>) {
  await setTouchEmulation(true);
  try {
    await run();
  } finally {
    await setTouchEmulation(false);
  }
}

/** Run `run` with the safe-area insets, in px, overridden. */
export async function withSafeAreaInsets(
  insets: { top?: number; right?: number; bottom?: number; left?: number },
  run: () => Promise<void>
) {
  const session = cdp() as unknown as CdpSession;
  await session.send('Emulation.setSafeAreaInsetsOverride', { insets });
  try {
    await run();
  } finally {
    await session.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
  }
}

/**
 * Move the pointer near the top-left corner of the page to take it off whatever
 * it currently hovers. Moving inside the document before returning to (0, 0)
 * ensures a pointermove event even when that corner lands on the iframe boundary
 * in the scaled Browser UI. React Aria needs that movement to restore pointer
 * modality before hover starts, for example when opening a tooltip.
 *
 * The corner is not empty: anything rendered at the top-left ends up hovered
 * instead. Use `resetPointer()` when a test asserts that nothing is hovered.
 *
 * @example
 * ```tsx
 * import { resetHover } from '#test/utils/test-helpers.tsx';
 *
 * beforeEach(resetHover);
 * ```
 */
export async function resetHover() {
  const document = page.getByRole('document');
  await document.hover({ position: { x: 8, y: 8 } });
  await document.hover({ position: { x: 0, y: 0 } });
}

/**
 * Move the pointer outside the test document, where no element can be under it.
 * `force` allows targeting a point outside the document's bounds. Use
 * from a `beforeEach` hook in tests that assert an un-hovered state, because
 * Vitest runs every test file of a session in the same page: the pointer is
 * left wherever the previous file dropped it, and Chromium re-runs its hit test
 * when a document mounts under a resting pointer, so an element can render
 * hovered before the test touches it.
 *
 * Leaving the viewport means the next pointer event over an element is its
 * `pointerenter`, with no `pointermove` before it. React Aria reads the
 * interaction modality on hover start, so tests that expect hover to open a
 * tooltip need `resetHover()` instead.
 *
 * @example
 * ```tsx
 * import { resetPointer } from '#test/utils/test-helpers.tsx';
 *
 * beforeEach(resetPointer);
 * ```
 */
export function resetPointer() {
  return page.getByRole('document').hover({ position: { x: -1, y: -1 }, force: true });
}

/**
 * Resolve a CSS color, including `var()` and `color-mix()` values, to the color
 * the browser computes for it in this document, so it can be compared with an
 * element's computed color.
 *
 * @example
 * ```tsx
 * expect(getComputedStyle(icon).color).toBe(resolveColor('var(--color-feedback-critical-text, #db1802)'));
 * ```
 */
export function resolveColor(color: string) {
  const probe = document.createElement('span');
  probe.style.color = color;
  document.body.append(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved;
}

/**
 * Register the icon glyphs used across the test suite.
 *
 * CDN icons are loaded asynchronously over the network and are not available in
 * the test browser, so tests that render an `Icon` must preload the glyphs they
 * use. Rather than duplicate the SVG markup in every test file, register the
 * shared set here and call `preloadTestIcons()` from a `beforeAll` hook.
 *
 * Each glyph is the SVG file the CDN serves for that icon, copied from the network
 * response: a `viewBox` and no `width` or `height`. The `Icon` component sizes
 * such glyphs to `1lh`, the same way it does in production.
 *
 * @example
 * ```tsx
 * import { preloadTestIcons } from '#test/utils/test-helpers.tsx';
 *
 * beforeAll(preloadTestIcons);
 * ```
 */
export function preloadTestIcons() {
  set({
    alert: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 13.75a.75.75 0 00.75-.75V9a.75.75 0 10-1.5 0v4a.75.75 0 00.75.75z" />
          <path d="M21.371 16.48L14.478 4.417a2.854 2.854 0 00-4.956 0L2.629 16.48a2.853 2.853 0 002.478 4.27h13.787a2.854 2.854 0 002.477-4.27zm-1.307 2.095a1.34 1.34 0 01-1.17.675H5.107a1.352 1.352 0 01-1.175-2.025l6.893-12.063a1.354 1.354 0 012.35 0l6.893 12.063a1.339 1.339 0 01-.004 1.35z" />
          <path d="M12 15.25h-.005a1.128 1.128 0 10.005 0z" />
        </g>
      </svg>
    ),
    calendar: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M19 3.25h-2.25V2a.75.75 0 10-1.5 0v1.25h-6.5V2a.75.75 0 00-1.5 0v1.25H5A2.753 2.753 0 002.25 6v13A2.753 2.753 0 005 21.75h14A2.753 2.753 0 0021.75 19V6A2.753 2.753 0 0019 3.25zM5 4.75h2.25V6a.75.75 0 001.5 0V4.75h6.5V6a.75.75 0 101.5 0V4.75H19A1.251 1.251 0 0120.25 6v2.25H3.75V6A1.251 1.251 0 015 4.75zm14 15.5H5A1.25 1.25 0 013.75 19V9.75h16.5V19A1.25 1.25 0 0119 20.25z" />
        <path d="M12.016 11.979h-.006a1.002 1.002 0 10.006 0zM17.016 11.979h-.006a1.002 1.002 0 10.006 0zM7.014 15.979h-.007a1.003 1.003 0 10.007 0zM12.014 15.979h-.007a1.003 1.003 0 10.007 0zM7.005 11.979h-.006a1.002 1.002 0 10.006 0zM17.016 15.982h-.006a1.001 1.001 0 10.006 0z" />
      </svg>
    ),
    checkmark: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M9 18.25a.748.748 0 01-.53-.22l-5-5a.75.75 0 011.06-1.06L9 16.44 19.47 5.97a.75.75 0 011.06 1.06l-11 11a.748.748 0 01-.53.22z" />
      </svg>
    ),
    circle: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 2.25A9.75 9.75 0 1021.75 12 9.761 9.761 0 0012 2.25zm0 18A8.25 8.25 0 1120.25 12 8.26 8.26 0 0112 20.25z" />
      </svg>
    ),
    'circle-half': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 21.75A9.75 9.75 0 102.25 12 9.761 9.761 0 0012 21.75zm0-18a8.25 8.25 0 010 16.5z" />
      </svg>
    ),
    ok: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 2.25A9.75 9.75 0 1021.75 12 9.761 9.761 0 0012 2.25zm0 18A8.25 8.25 0 1120.25 12 8.26 8.26 0 0112 20.25z" />
          <path d="M15.47 9.47L11 13.94l-2.47-2.47a.75.75 0 00-1.06 1.06l3 3c.139.14.333.22.53.22s.391-.08.53-.22l5-5a.75.75 0 00-1.06-1.06z" />
        </g>
      </svg>
    ),
    information: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 2.258a9.75 9.75 0 109.75 9.75A9.761 9.761 0 0012 2.257zm0 18a8.25 8.25 0 118.25-8.25 8.26 8.26 0 01-8.25 8.25z" />
          <path d="M12 11.258a.75.75 0 00-.75.75v5a.75.75 0 101.5 0v-5a.75.75 0 00-.75-.75zm-.003-4.125a1.125 1.125 0 10.003 0z" />
        </g>
      </svg>
    ),
    star: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M11.9 1.95a.75.75 0 01.68.433l2.631 5.639 5.907.937a.75.75 0 01.418 1.266l-4.334 4.427 1.038 6.225a.75.75 0 01-1.103.78l-5.237-2.9-5.237 2.9a.75.75 0 01-1.104-.77l.944-6.235-4.245-4.433a.75.75 0 01.424-1.26l5.907-.937 2.631-5.64a.75.75 0 01.68-.432zm0 2.524L9.78 9.017a.75.75 0 01-.562.424l-4.885.775 3.509 3.665a.75.75 0 01.2.631l-.772 5.094 4.267-2.362a.75.75 0 01.726 0l4.242 2.348-.845-5.069a.75.75 0 01.204-.648l3.584-3.662-4.866-.772a.75.75 0 01-.562-.424z"
          clipRule="evenodd"
        />
      </svg>
    ),
    diamond: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M5.393 3.559A.75.75 0 016 3.25h12a.75.75 0 01.607.309l4 5.5a.75.75 0 01-.041.933l-10 11.5a.75.75 0 01-1.132 0l-10-11.5a.75.75 0 01-.04-.933zm.375 2.036L3.473 8.75H6.88zM7.41 10.25H3.646l6.336 7.287zm6.607 7.287l6.336-7.287H16.59zm.98-7.287H9.002L12 18.746zm2.12-1.5h3.41l-2.295-3.155zm-.178-4h-3.454l2.336 3.167zm-2.367 4L12 5.263 9.427 8.75zm-6.395-.834l2.336-3.166H7.06z"
          clipRule="evenodd"
        />
      </svg>
    ),
    edit: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M5 17.75a.75.75 0 01-.735-.898l.96-4.798a.744.744 0 01.205-.384l8.92-8.919a1.75 1.75 0 012.418-.001l2.482 2.483a1.712 1.712 0 010 2.417l-8.92 8.92a.751.751 0 01-.384.205l-4.799.96A.748.748 0 015 17.75zm1.65-5.18l-.694 3.474 3.474-.694 8.76-8.76a.21.21 0 000-.296L15.706 3.81a.238.238 0 00-.297 0zM20 21.75H4a.75.75 0 110-1.5h16a.75.75 0 110 1.5z" />
      </svg>
    ),
    ellipsis: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M12 10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm7 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zM5 10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"
          clipRule="evenodd"
        />
      </svg>
    ),
    minus: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M20 12.75H4a.75.75 0 110-1.5h16a.75.75 0 110 1.5z" />
      </svg>
    ),
    'arrow-up': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12.756 18.989V6.805l4.726 4.726a.75.75 0 001.06-1.06l-5.994-5.994a.75.75 0 00-.542-.238H12a.75.75 0 00-.53.22L5.459 10.47a.757.757 0 00-.22.53.755.755 0 00.75.75c.197 0 .391-.08.53-.22l4.737-4.737v12.195a.75.75 0 001.5 0z" />
      </svg>
    ),
    'arrow-down': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M11.244 4.989v12.184l-4.726-4.726a.75.75 0 00-1.06 1.06l5.994 5.994a.75.75 0 00.542.238H12a.75.75 0 00.53-.22l6.011-6.011c.14-.14.22-.334.22-.53a.757.757 0 00-.22-.531.756.756 0 00-.53-.22.757.757 0 00-.53.22l-4.737 4.737V4.99a.75.75 0 00-1.5 0z" />
      </svg>
    ),
    plus: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M20 11.25h-7.25V4a.75.75 0 10-1.5 0v7.25H4a.75.75 0 100 1.5h7.25V20a.75.75 0 101.5 0v-7.25H20a.75.75 0 100-1.5z" />
      </svg>
    ),
    'chevron-left': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M10.06 12l5.47-5.47a.75.75 0 00-1.06-1.06l-6 6c-.14.139-.22.333-.22.53s.08.391.22.53l6 6c.139.14.333.221.53.222.198 0 .393-.08.532-.22s.22-.334.22-.531a.756.756 0 00-.222-.531z" />
      </svg>
    ),
    'chevron-right': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M15.53 11.47l-6-6a.75.75 0 00-1.06 1.06L13.94 12l-5.47 5.47a.757.757 0 00-.222.53c0 .198.08.393.22.532s.334.22.531.22a.757.757 0 00.531-.222l6-6c.14-.139.22-.333.22-.53s-.08-.391-.22-.53z" />
      </svg>
    ),
    'chevron-down': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M18.53 8.47c-.139-.14-.333-.22-.53-.22s-.391.08-.53.22L12 13.94 6.53 8.47a.75.75 0 00-1.06 1.06l6 6c.139.14.333.22.53.22s.391-.08.53-.22l6-6a.753.753 0 00.22-.53.757.757 0 00-.22-.53z" />
      </svg>
    ),
    'bulleted-list': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M21 5.75H11a.75.75 0 110-1.5h10a.75.75 0 110 1.5zm0 7H11a.75.75 0 110-1.5h10a.75.75 0 110 1.5zm0 7H11a.75.75 0 110-1.5h10a.75.75 0 110 1.5zm-16-12a2.75 2.75 0 110-5.5 2.75 2.75 0 010 5.5zm0-4a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zm0 11a2.75 2.75 0 110-5.5 2.75 2.75 0 010 5.5zm0-4a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" />
          <path d="M5 14.75a2.75 2.75 0 110-5.5 2.75 2.75 0 010 5.5zm0-4a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zm0 11a2.75 2.75 0 110-5.5 2.75 2.75 0 010 5.5zm0-4a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" />
        </g>
      </svg>
    ),
    grid: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M10 2.25H3a.75.75 0 00-.75.75v7a.75.75 0 00.75.75h7a.75.75 0 00.75-.75V3a.75.75 0 00-.75-.75m-.75 7h-5.5v-5.5h5.5zm11.75-7h-7a.75.75 0 00-.75.75v7a.75.75 0 00.75.75h7a.75.75 0 00.75-.75V3a.75.75 0 00-.75-.75m-.75 7h-5.5v-5.5h5.5zm-10.25 4H3a.75.75 0 00-.75.75v7a.75.75 0 00.75.75h7a.75.75 0 00.75-.75v-7a.75.75 0 00-.75-.75m-.75 7h-5.5v-5.5h5.5zm11.75-7h-7a.75.75 0 00-.75.75v7a.75.75 0 00.75.75h7a.75.75 0 00.75-.75v-7a.75.75 0 00-.75-.75m-6.25 1.5h5.5v5.5h-5.5z" />
      </svg>
    ),
    comment: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M20.593 20.63l-4.126-2.667a.777.777 0 00-.42-.124l-11.558-.056a2.232 2.232 0 01-2.239-2.205V5.455A2.23 2.23 0 014.5 3.25h15a2.23 2.23 0 012.25 2.205V20c0 .197-.08.391-.22.53a.771.771 0 01-.937.1zM4.5 4.75a.729.729 0 00-.75.705v10.123a.73.73 0 00.746.705l11.558.056c.436.001.862.128 1.228.364l2.968 1.92V5.454a.73.73 0 00-.75-.705z" />
          <path d="M12 11.712c.69 0 1.25-.543 1.25-1.212 0-.67-.56-1.212-1.25-1.212s-1.25.543-1.25 1.212c0 .67.56 1.212 1.25 1.212zm-4 0c.69 0 1.25-.543 1.25-1.212 0-.67-.56-1.212-1.25-1.212S6.75 9.83 6.75 10.5c0 .67.56 1.212 1.25 1.212zm8 0c.69 0 1.25-.543 1.25-1.212 0-.67-.56-1.212-1.25-1.212s-1.25.543-1.25 1.212c0 .67.56 1.212 1.25 1.212z" />
        </g>
      </svg>
    ),
    home: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M22.43 9.636l-10-7a.75.75 0 00-.86 0l-10 7a.75.75 0 00.86 1.228l.82-.574v10.96A.75.75 0 004 22h16a.75.75 0 00.75-.75V10.29l.82.574c.162.113.367.158.56.124s.371-.147.484-.308a.757.757 0 00.124-.56.757.757 0 00-.308-.484zM9.75 20.5v-5.25A1.251 1.251 0 0111 14h2a1.25 1.25 0 011.25 1.25v5.25zm9.5 0h-3.5v-5.25A2.753 2.753 0 0013 12.5h-2a2.753 2.753 0 00-2.75 2.75v5.25h-3.5V9.24L12 4.166l7.25 5.074z" />
      </svg>
    ),
    'map-pin': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 21.78a2.46 2.46 0 01-1.818-.808c-2.31-2.55-6.186-7.342-6.186-10.79A7.879 7.879 0 0112 2.28a7.879 7.879 0 018.004 7.902c0 3.448-3.875 8.24-6.186 10.79A2.46 2.46 0 0112 21.78zm0-18a6.394 6.394 0 00-6.504 6.402c0 2.15 2.113 5.716 5.797 9.783a.982.982 0 00.707.304.982.982 0 00.707-.304c3.684-4.067 5.797-7.632 5.797-9.783A6.394 6.394 0 0012 3.78z" />
          <path d="M12 13.168a2.883 2.883 0 11.001-5.767A2.883 2.883 0 0112 13.168zM12 8.9a1.383 1.383 0 100 2.767A1.383 1.383 0 0012 8.9z" />
        </g>
      </svg>
    ),
    'window-new': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M21.567 2.524a.782.782 0 00-.109-.103h-.001a.78.78 0 00-.463-.155H14a.75.75 0 100 1.5h5.19l-7.533 7.532a.757.757 0 00-.221.53c0 .198.08.393.22.532s.333.22.53.22a.757.757 0 00.532-.222l7.532-7.532v5.19a.75.75 0 101.5 0v-7.01a.752.752 0 00-.183-.482z" />
          <path d="M21 13.265a.75.75 0 00-.75.75v4.75a1.502 1.502 0 01-1.5 1.5H5.25a1.502 1.502 0 01-1.5-1.5v-13.5a1.502 1.502 0 011.5-1.5H10a.75.75 0 100-1.5H5.25a3.003 3.003 0 00-3 3v13.5a3.003 3.003 0 003 3h13.5a3.004 3.004 0 003-3v-4.75a.75.75 0 00-.75-.75z" />
        </g>
      </svg>
    ),
    bell: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M19.326 14.6l-.71-.711a1.259 1.259 0 01-.366-.884v-2.839a5.323 5.323 0 00-3.695-5.048v-.785a2.225 2.225 0 00-2.221-2.222h-.667a2.225 2.225 0 00-2.223 2.222v.785a5.322 5.322 0 00-3.694 5.048v2.839c0 .331-.132.649-.366.884l-.71.71a2.565 2.565 0 00-.757 1.827v.991a1.752 1.752 0 001.75 1.75h3.321a3.025 3.025 0 006.025 0h3.32a1.752 1.752 0 001.75-1.75v-.991a2.558 2.558 0 00-.757-1.826zM10.89 4.334a.778.778 0 01.777-.778h.667a.779.779 0 01.778.778v.52c-.066-.003-.128-.02-.195-.02h-1.833c-.066 0-.128.017-.194.02zM12 20.416a1.542 1.542 0 01-1.512-1.25h3.025A1.543 1.543 0 0112 20.417zm6.583-3a.25.25 0 01-.25.25H5.667a.25.25 0 01-.25-.25v-.991a1.077 1.077 0 01.317-.766l.71-.71a2.732 2.732 0 00.806-1.945v-2.838a3.838 3.838 0 013.833-3.833h1.833a3.838 3.838 0 013.834 3.833v2.838a2.733 2.733 0 00.806 1.944l.71.712a1.072 1.072 0 01.317.765z" />
      </svg>
    ),
    chat: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M21 21.75a.753.753 0 00.75-.75V6A3.755 3.755 0 0018 2.25H5.996A3.75 3.75 0 002.25 5.997v7.307a3.75 3.75 0 003.747 3.746h9.992l4.48 4.48c.14.14.334.22.531.22zm-3-18A2.253 2.253 0 0120.25 6v13.19l-3.42-3.42a.75.75 0 00-.53-.22H5.997a2.249 2.249 0 01-2.247-2.246V5.997A2.25 2.25 0 015.997 3.75z" />
      </svg>
    ),
    cloud: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M18.875 11.282V11A6.73 6.73 0 005.612 9.358 5.227 5.227 0 006.44 19.75h12.12a4.24 4.24 0 00.315-8.468zm-.315 6.968H6.44a3.741 3.741 0 01-.19-7.478.784.784 0 00.702-.627A5.246 5.246 0 0117.375 11v1a.75.75 0 00.75.75h.435a2.75 2.75 0 110 5.5z" />
      </svg>
    ),
    'credit-card': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M6 13.75h4a.75.75 0 100-1.5H6a.75.75 0 100 1.5zm13-9.5H5A2.753 2.753 0 002.25 7v10A2.753 2.753 0 005 19.75h14A2.752 2.752 0 0021.75 17V7A2.753 2.753 0 0019 4.25zM20.25 17A1.25 1.25 0 0119 18.25H5A1.251 1.251 0 013.75 17V9.75h16.5zm0-8.75H3.75V7A1.251 1.251 0 015 5.75h14A1.251 1.251 0 0120.25 7z" />
      </svg>
    ),
    database: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 3.25c-3.851 0-7.75 1.116-7.75 3.25v12c0 2.134 3.899 3.25 7.75 3.25 3.852 0 7.75-1.116 7.75-3.25v-12c0-2.134-3.898-3.25-7.75-3.25zm6.25 11.25c0 .523-2.126 1.75-6.25 1.75-4.124 0-6.25-1.227-6.25-1.75v-2.002A13.853 13.853 0 0012 13.75a13.85 13.85 0 006.25-1.252zm0-4c0 .523-2.126 1.75-6.25 1.75-4.124 0-6.25-1.227-6.25-1.75V8.498A13.853 13.853 0 0012 9.75a13.852 13.852 0 006.25-1.251zM12 4.75c4.124 0 6.25 1.227 6.25 1.75S16.124 8.25 12 8.25c-4.124 0-6.25-1.227-6.25-1.75S7.876 4.75 12 4.75zm0 15.5c-4.124 0-6.25-1.227-6.25-1.75v-2.002A13.853 13.853 0 0012 17.75a13.85 13.85 0 006.25-1.252V18.5c0 .523-2.126 1.75-6.25 1.75z" />
      </svg>
    ),
    help: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 2.25A9.75 9.75 0 1021.75 12 9.761 9.761 0 0012 2.25zm0 18A8.25 8.25 0 1120.25 12 8.26 8.26 0 0112 20.25z" />
          <path d="M12 7.083a2.753 2.753 0 00-2.75 2.75.75.75 0 101.5 0 1.25 1.25 0 012.5 0c0 .374-.166.613-.658.945A2.595 2.595 0 0011.25 13v.25a.75.75 0 101.5 0V13c0-.39.171-.636.68-.978a2.555 2.555 0 001.32-2.188A2.753 2.753 0 0012 7.084zm-.004 8.042a1.127 1.127 0 10.004 0z" />
        </g>
      </svg>
    ),
    link: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M20.309 3.691a5.156 5.156 0 00-7.284 0l-2.333 2.334a.75.75 0 001.06 1.06l2.334-2.333a3.65 3.65 0 115.162 5.162l-2.334 2.334a.75.75 0 001.06 1.06l2.335-2.333a5.156 5.156 0 000-7.284zm-7.284 12.446l-1.28 1.281-.002.001-1.829 1.83a3.65 3.65 0 01-5.162-5.163l3.111-3.111a.757.757 0 00.222-.531.757.757 0 00-.22-.532.757.757 0 00-.531-.22.757.757 0 00-.531.222L3.69 13.025a5.15 5.15 0 107.284 7.284l2.38-2.38.001-.002.73-.73c.14-.139.22-.333.22-.53s-.08-.391-.22-.53a.757.757 0 00-.53-.22.757.757 0 00-.53.22z" />
          <path d="M14.581 8.358l-6.223 6.223a.757.757 0 00-.22.53c0 .197.081.391.22.53s.334.22.53.22.392-.08.531-.22l6.223-6.222c.139-.14.22-.333.22-.53s-.081-.391-.22-.53a.757.757 0 00-.53-.22.757.757 0 00-.53.22z" />
        </g>
      </svg>
    ),
    logout: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M20.526 11.466L16.53 7.47a.753.753 0 00-1.061-.001c-.14.14-.22.334-.22.53s.081.392.22.531l2.72 2.72H9.865a.75.75 0 000 1.5h8.324l-2.72 2.72a.757.757 0 00-.22.53.753.753 0 00.75.751c.197 0 .392-.08.531-.22l4-4 .002-.002.001-.002h.001a.754.754 0 00.215-.48.775.775 0 00-.223-.582z" />
          <path d="M10.863 19.23h-.003l-4.168.02a1.5 1.5 0 01-1.006-.411 1.365 1.365 0 01-.407-.974V6.135A1.397 1.397 0 016.686 4.75H11a.75.75 0 100-1.5H6.686a2.9 2.9 0 00-2.907 2.885v11.73a2.855 2.855 0 00.848 2.037 2.897 2.897 0 002.058.848h.014l4.168-.02a.75.75 0 00-.004-1.5z" />
        </g>
      </svg>
    ),
    mail: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M19 3.25H5A3.754 3.754 0 001.25 7v10A3.754 3.754 0 005 20.75h14A3.755 3.755 0 0022.75 17V7A3.754 3.754 0 0019 3.25zM5 4.75h14A2.253 2.253 0 0121.25 7v.075l-8.863 5.318a.746.746 0 01-.773.001L2.75 7.075V7A2.252 2.252 0 015 4.75zm14 14.5H5A2.253 2.253 0 012.75 17V8.825l8.093 4.856a2.249 2.249 0 002.315 0l8.092-4.856V17A2.253 2.253 0 0119 19.25z" />
      </svg>
    ),
    settings: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g>
          <path d="M12 15.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5zm0-6a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" />
          <path d="M12.51 21.75h-1.02a2.042 2.042 0 01-2.04-2.04.502.502 0 00-.29-.505l-.18-.073a.568.568 0 00-.629.124 2.043 2.043 0 01-2.885-.001l-.721-.722a2.04 2.04 0 010-2.884.576.576 0 00.123-.631l-.073-.178a.47.47 0 00-.439-.29 2.057 2.057 0 01-2.106-2.04v-1.02a2.041 2.041 0 012.04-2.04.502.502 0 00.505-.29l.074-.18a.574.574 0 00-.124-.63 2.042 2.042 0 010-2.883l.722-.722a2.042 2.042 0 012.884 0 .579.579 0 00.631.123l.179-.073a.47.47 0 00.29-.439 2.057 2.057 0 012.038-2.106h1.022a2.042 2.042 0 012.039 2.04.502.502 0 00.29.505l.176.072a.574.574 0 00.633-.123 2.09 2.09 0 012.884 0l.723.723a2.042 2.042 0 010 2.884.573.573 0 00-.124.63l.074.185a.471.471 0 00.438.284 2.057 2.057 0 012.106 2.04v1.02a2.042 2.042 0 01-2.04 2.04.503.503 0 00-.506.292l-.07.174a.573.573 0 00.122.634 2.04 2.04 0 010 2.883l-.723.722a2.04 2.04 0 01-2.884 0 .57.57 0 00-.631-.122l-.173.07a.472.472 0 00-.295.44 2.056 2.056 0 01-2.04 2.107zm-3.755-4.164c.278 0 .554.056.81.164l.147.06a1.952 1.952 0 011.238 1.834.558.558 0 00.54.606h1.02a.54.54 0 00.54-.54 1.981 1.981 0 011.243-1.901l.144-.06a2.077 2.077 0 012.273.446.542.542 0 00.763 0l.722-.722a.54.54 0 000-.763 2.067 2.067 0 01-.444-2.276l.055-.135a1.96 1.96 0 011.838-1.25.558.558 0 00.606-.538v-1.022a.54.54 0 00-.539-.539 1.985 1.985 0 01-1.903-1.242l-.057-.14a2.068 2.068 0 01.443-2.277.54.54 0 00.001-.764l-.722-.722a.553.553 0 00-.763 0 2.065 2.065 0 01-2.275.445l-.142-.058a1.957 1.957 0 01-1.243-1.836.558.558 0 00-.54-.606h-1.02a.54.54 0 00-.54.54 1.983 1.983 0 01-1.242 1.902l-.14.057a2.067 2.067 0 01-2.278-.444.54.54 0 00-.763 0l-.722.722a.54.54 0 000 .763 2.068 2.068 0 01.445 2.275l-.058.142a1.957 1.957 0 01-1.836 1.243.558.558 0 00-.606.54v1.02a.54.54 0 00.54.54 1.982 1.982 0 011.902 1.242l.059.145a2.068 2.068 0 01-.445 2.273.538.538 0 000 .763l.721.721a.54.54 0 00.763.001 2.067 2.067 0 011.465-.61z" />
        </g>
      </svg>
    ),
    sun: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M11.25 21v-2a.75.75 0 011.5 0v2a.75.75 0 01-1.5 0zm5.17-4.577a.75.75 0 011.061 0l1.414 1.414a.75.75 0 01-1.06 1.06l-1.414-1.414a.75.75 0 010-1.06zm-9.899-.007a.75.75 0 011.061 1.06l-1.414 1.415a.75.75 0 01-1.06-1.06l1.413-1.415zM15.25 12a3.25 3.25 0 10-6.5 0 3.25 3.25 0 006.5 0zm-10.245-.745a.75.75 0 010 1.5h-2a.75.75 0 010-1.5h2zm16 0a.75.75 0 010 1.5h-2a.75.75 0 010-1.5h2zM5.107 5.109a.75.75 0 011.061 0l1.414 1.414a.75.75 0 01-1.06 1.061L5.106 6.17a.75.75 0 010-1.06zm12.728-.006a.75.75 0 111.06 1.06l-1.414 1.414a.75.75 0 01-1.06-1.06l1.414-1.414zM11.25 5V3a.75.75 0 011.5 0v2a.75.75 0 01-1.5 0zm5.5 7a4.75 4.75 0 11-9.5 0 4.75 4.75 0 019.5 0z" />
      </svg>
    ),
    user: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M12 12.25c-1.46 0-3.914-.662-3.914-5.092 0-.533.046-1.047.23-1.538a3.662 3.662 0 012.147-2.147c.49-.183 1.037-.262 1.537-.262s1.047.079 1.538.262a3.662 3.662 0 012.147 2.147c.184.49.223 1.005.223 1.538 0 4.43-2.448 5.092-3.908 5.092zm0-7.555a2.98 2.98 0 00-.962.165 2.182 2.182 0 00-1.335 1.336c-.109.308-.11.635-.11.962 0 3.592 1.748 3.592 2.407 3.592s2.408 0 2.408-3.592c0-.327-.002-.654-.11-.962a2.18 2.18 0 00-1.336-1.336A2.976 2.976 0 0012 4.695zm6.988 16.978h-14a1.753 1.753 0 01-1.75-1.75v-.509c0-3.594 4.449-5.741 8.75-5.741s8.75 2.147 8.75 5.742v.508a1.752 1.752 0 01-1.75 1.75zm-7-6.5c-3.487 0-7.25 1.622-7.25 4.242v.509a.253.253 0 00.25.249h14a.253.253 0 00.25-.25v-.508c0-2.62-3.763-4.242-7.25-4.242z" />
      </svg>
    ),
    'user-add': (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M11 11.758c1.46 0 3.908-.662 3.908-5.093a4.32 4.32 0 00-.223-1.537 3.662 3.662 0 00-2.147-2.147 4.64 4.64 0 00-3.075 0 3.662 3.662 0 00-2.148 2.147 4.327 4.327 0 00-.23 1.537c0 4.43 2.456 5.093 3.915 5.093zM8.703 5.703a2.182 2.182 0 011.335-1.335 2.889 2.889 0 011.924 0 2.183 2.183 0 011.336 1.335c.091.312.128.638.11.962 0 3.593-1.75 3.593-2.408 3.593s-2.408 0-2.408-3.593c-.018-.324.02-.65.11-.962zm2.285 7.477c-4.301 0-8.75 2.148-8.75 5.742v.508a1.752 1.752 0 001.75 1.75h14a1.752 1.752 0 001.75-1.75v-.507c0-3.595-4.449-5.743-8.75-5.743zm7.25 6.25a.253.253 0 01-.25.25h-14a.252.252 0 01-.25-.249v-.508c0-2.62 3.763-4.243 7.25-4.243s7.25 1.622 7.25 4.243zM21 5.758h-1.25v-1.25a.75.75 0 10-1.5 0v1.25H17a.75.75 0 100 1.5h1.25v1.25a.75.75 0 101.5 0v-1.25H21a.75.75 0 100-1.5z" />
      </svg>
    ),
    users2: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M16.75 13.07a5.749 5.749 0 00-5 2.922A5.746 5.746 0 001 18.82a.75.75 0 001.5 0 4.25 4.25 0 118.5 0 .75.75 0 001.5 0 4.25 4.25 0 018.5 0 .75.75 0 001.5 0 5.756 5.756 0 00-5.75-5.75zm-10-1.5c2.095 0 3.158-1.46 3.158-4.341.02-.41-.032-.82-.153-1.212A2.934 2.934 0 007.96 4.224a3.754 3.754 0 00-2.421 0 2.933 2.933 0 00-1.794 1.794c-.12.391-.172.801-.153 1.21 0 2.882 1.062 4.343 3.158 4.343zM5.16 6.515c.143-.404.472-.733.876-.875.46-.16.969-.158 1.428 0 .405.142.734.471.876.876.06.233.083.474.068.714 0 2.842-1.079 2.842-1.658 2.842-.58 0-1.658 0-1.658-2.842a2.33 2.33 0 01.069-.715zm11.59 5.055c2.096 0 3.158-1.46 3.158-4.341.02-.41-.032-.82-.153-1.212a2.93 2.93 0 00-1.794-1.793 3.754 3.754 0 00-2.422 0 2.93 2.93 0 00-1.794 1.794 3.54 3.54 0 00-.153 1.21c0 2.882 1.062 4.343 3.158 4.343zm-1.59-5.055a1.44 1.44 0 01.877-.876 2.134 2.134 0 011.427 0c.405.142.734.471.876.876.06.233.083.474.068.714 0 2.842-1.079 2.842-1.658 2.842s-1.658 0-1.658-2.842a2.32 2.32 0 01.068-.714z" />
      </svg>
    ),
    x: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M13.06 12l6.47-6.47a.75.75 0 00-1.06-1.06L12 10.94 5.53 4.47a.75.75 0 00-1.06 1.06L10.94 12l-6.47 6.47a.757.757 0 00-.222.53c0 .198.08.393.22.532.14.14.334.22.531.22a.757.757 0 00.531-.222L12 13.06l6.47 6.47a.75.75 0 001.06-1.06z" />
      </svg>
    )
  });
}
