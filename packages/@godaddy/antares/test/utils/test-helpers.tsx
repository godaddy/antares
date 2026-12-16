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
 * All glyphs use `currentColor` so they inherit the `Icon` color prop,
 * matching how the real CDN icons behave.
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
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M12 13.75a.75.75 0 0 0 .75-.75V9a.75.75 0 1 0-1.5 0v4a.75.75 0 0 0 .75.75z" />
          <path d="M21.371 16.48 14.478 4.417a2.854 2.854 0 0 0-4.956 0L2.629 16.48a2.853 2.853 0 0 0 2.478 4.27h13.787a2.854 2.854 0 0 0 2.477-4.27zm-1.307 2.095a1.34 1.34 0 0 1-1.17.675H5.107a1.352 1.352 0 0 1-1.175-2.025l6.893-12.063a1.354 1.354 0 0 1 2.35 0l6.893 12.063a1.339 1.339 0 0 1-.004 1.35z" />
          <path d="M12 15.25h-.005a1.128 1.128 0 1 0 .005 0z" />
        </g>
      </svg>
    ),
    calendar: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 3.25h-2.25V2a.75.75 0 10-1.5 0v1.25h-6.5V2a.75.75 0 00-1.5 0v1.25H5A2.753 2.753 0 002.25 6v13A2.753 2.753 0 005 21.75h14A2.753 2.753 0 0021.75 19V6A2.753 2.753 0 0019 3.25zM5 4.75h2.25V6a.75.75 0 001.5 0V4.75h6.5V6a.75.75 0 101.5 0V4.75H19A1.251 1.251 0 0120.25 6v2.25H3.75V6A1.251 1.251 0 015 4.75zm14 15.5H5A1.25 1.25 0 013.75 19V9.75h16.5V19A1.25 1.25 0 0119 20.25z" />
        <path d="M12.016 11.979h-.006a1.002 1.002 0 10.006 0zM17.016 11.979h-.006a1.002 1.002 0 10.006 0zM7.014 15.979h-.007a1.003 1.003 0 10.007 0zM12.014 15.979h-.007a1.003 1.003 0 10.007 0zM7.005 11.979h-.006a1.002 1.002 0 10.006 0zM17.016 15.982h-.006a1.001 1.001 0 10.006 0z" />
      </svg>
    ),
    checkmark: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9 18.25a.748.748 0 0 1-.53-.22l-5-5a.75.75 0 0 1 1.06-1.06L9 16.44 19.47 5.97a.75.75 0 0 1 1.06 1.06l-11 11a.748.748 0 0 1-.53.22z"
          fill="currentColor"
        />
      </svg>
    ),
    circle: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" fill="none" r="8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    'circle-half': (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" fill="none" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
      </svg>
    ),
    ok: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M12 2.25A9.75 9.75 0 1021.75 12 9.761 9.761 0 0012 2.25zm0 18A8.25 8.25 0 1120.25 12 8.26 8.26 0 0112 20.25z" />
          <path d="M15.47 9.47L11 13.94l-2.47-2.47a.75.75 0 00-1.06 1.06l3 3c.139.14.333.22.53.22s.391-.08.53-.22l5-5a.75.75 0 00-1.06-1.06z" />
        </g>
      </svg>
    ),
    information: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M12 2.258a9.75 9.75 0 1 0 9.75 9.75A9.761 9.761 0 0 0 12 2.257zm0 18a8.25 8.25 0 1 1 8.25-8.25 8.26 8.26 0 0 1-8.25 8.25z" />
          <path d="M12 11.258a.75.75 0 0 0-.75.75v5a.75.75 0 1 0 1.5 0v-5a.75.75 0 0 0-.75-.75zm-.003-4.125a1.125 1.125 0 1 0 .003 0z" />
        </g>
      </svg>
    ),
    star: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          clipRule="evenodd"
          d="M11.9 1.95a.75.75 0 0 1 .68.433l2.631 5.639 5.907.937a.75.75 0 0 1 .418 1.266l-4.334 4.427 1.038 6.225a.75.75 0 0 1-1.103.78l-5.237-2.9-5.237 2.9a.75.75 0 0 1-1.104-.77l.944-6.235-4.245-4.433a.75.75 0 0 1 .424-1.26l5.907-.937 2.631-5.64a.75.75 0 0 1 .68-.432zm0 2.524L9.78 9.017a.75.75 0 0 1-.562.424l-4.885.775 3.509 3.665a.75.75 0 0 1 .2.631l-.772 5.094 4.267-2.362a.75.75 0 0 1 .726 0l4.242 2.348-.845-5.069a.75.75 0 0 1 .204-.648l3.584-3.662-4.866-.772a.75.75 0 0 1-.562-.424z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    ),
    diamond: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          clipRule="evenodd"
          d="M5.393 3.559A.75.75 0 0 1 6 3.25h12a.75.75 0 0 1 .607.309l4 5.5a.75.75 0 0 1-.041.933l-10 11.5a.75.75 0 0 1-1.132 0l-10-11.5a.75.75 0 0 1-.04-.933zm.375 2.036L3.473 8.75H6.88zM7.41 10.25H3.646l6.336 7.287zm6.607 7.287 6.336-7.287H16.59zm.98-7.287H9.002L12 18.746zm2.12-1.5h3.41l-2.295-3.155zm-.178-4h-3.454l2.336 3.167zm-2.367 4L12 5.263 9.427 8.75zm-6.395-.834 2.336-3.166H7.06z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    ),
    edit: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M5 17.75a.75.75 0 01-.735-.898l.96-4.798a.744.744 0 01.205-.384l8.92-8.919a1.75 1.75 0 012.418-.001l2.482 2.483a1.712 1.712 0 010 2.417l-8.92 8.92a.751.751 0 01-.384.205l-4.799.96A.748.748 0 015 17.75zm1.65-5.18l-.694 3.474 3.474-.694 8.76-8.76a.21.21 0 000-.296L15.706 3.81a.238.238 0 00-.297 0zM20 21.75H4a.75.75 0 110-1.5h16a.75.75 0 110 1.5z"
          fill="currentColor"
        />
      </svg>
    ),
    ellipsis: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          clipRule="evenodd"
          d="M12 10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm7 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zM5 10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"
          fillRule="evenodd"
        />
      </svg>
    ),
    minus: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 12.75H4a.75.75 0 1 1 0-1.5h16a.75.75 0 1 1 0 1.5z" fill="currentColor" />
      </svg>
    ),
    'arrow-up': (
      <svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M18.53 9.47l-6-6a.75.75 0 0 0-1.06 0l-6 6a.75.75 0 0 0 1.06 1.06l4.72-4.72V20a.75.75 0 0 0 1.5 0V5.81l4.72 4.72a.75.75 0 0 0 1.06-1.06z"
          fill="currentColor"
        />
      </svg>
    ),
    'arrow-down': (
      <svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M18.53 14.53l-6 6a.75.75 0 0 1-1.06 0l-6-6a.75.75 0 0 1 1.06-1.06l4.72 4.72V4a.75.75 0 0 1 1.5 0v14.19l4.72-4.72a.75.75 0 0 1 1.06 1.06z"
          fill="currentColor"
        />
      </svg>
    ),
    plus: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 11.25h-7.25V4a.75.75 0 1 0-1.5 0v7.25H4a.75.75 0 1 0 0 1.5h7.25V20a.75.75 0 1 0 1.5 0v-7.25H20a.75.75 0 1 0 0-1.5z"
          fill="currentColor"
        />
      </svg>
    ),
    'arrow-up': (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.756 18.989V6.805l4.726 4.726a.75.75 0 001.06-1.06l-5.994-5.994a.75.75 0 00-.542-.238H12a.75.75 0 00-.53.22L5.459 10.47a.757.757 0 00-.22.53.755.755 0 00.75.75c.197 0 .391-.08.53-.22l4.737-4.737v12.195a.75.75 0 001.5 0z" />
      </svg>
    ),
    'arrow-down': (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.244 4.989v12.184l-4.726-4.726a.75.75 0 00-1.06 1.06l5.994 5.994a.75.75 0 00.542.238H12a.75.75 0 00.53-.22l6.011-6.011c.14-.14.22-.334.22-.53a.757.757 0 00-.22-.531.756.756 0 00-.53-.22.757.757 0 00-.53.22l-4.737 4.737V4.99a.75.75 0 00-1.5 0z" />
      </svg>
    ),
    'chevron-left': (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14.5 17.75a.748.748 0 0 1-.53-.22l-5-5a.75.75 0 0 1 0-1.06l5-5a.75.75 0 1 1 1.06 1.06L10.56 12l4.47 4.47a.75.75 0 0 1-.53 1.28z"
          fill="currentColor"
        />
      </svg>
    ),
    'chevron-right': (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9.5 17.75a.75.75 0 0 1-.53-1.28L13.44 12 8.97 7.53a.75.75 0 0 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.748.748 0 0 1-.53.22z"
          fill="currentColor"
        />
      </svg>
    ),
    'chevron-down': (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.53 8.47c-.139-.14-.333-.22-.53-.22s-.391.08-.53.22L12 13.94 6.53 8.47a.75.75 0 0 0-1.06 1.06l6 6c.139.14.333.22.53.22s.391-.08.53-.22l6-6c.14-.139.22-.333.22-.53a.757.757 0 0 0-.22-.53z" />
      </svg>
    ),
    'bulleted-list': (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M8.25 6.25a.75.75 0 0 1 .75-.75h11a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75zM8.25 12a.75.75 0 0 1 .75-.75h11a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75zM9 17.75a.75.75 0 0 0 0 1.5h11a.75.75 0 0 0 0-1.5H9z" />
          <path d="M5.25 6.25a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0zM5.25 12a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0zM4.125 19.125a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25z" />
        </g>
      </svg>
    ),
    grid: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M4 4.25a.75.75 0 0 0-.75.75v5c0 .414.336.75.75.75h5a.75.75 0 0 0 .75-.75V5a.75.75 0 0 0-.75-.75H4zm.75 5.25V5.75h3.5v3.75h-3.5zM15 4.25a.75.75 0 0 0-.75.75v5c0 .414.336.75.75.75h5a.75.75 0 0 0 .75-.75V5a.75.75 0 0 0-.75-.75h-5zm.75 5.25V5.75h3.5v3.75h-3.5zM3.25 15a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-5zm1.5.75v3.5h3.5v-3.5h-3.5zM15 14.25a.75.75 0 0 0-.75.75v5c0 .414.336.75.75.75h5a.75.75 0 0 0 .75-.75v-5a.75.75 0 0 0-.75-.75h-5zm.75 5.25v-3.5h3.5v3.5h-3.5z" />
        </g>
      </svg>
    ),
    comment: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          clipRule="evenodd"
          d="M12 3.75c-5.108 0-9.25 3.41-9.25 7.625 0 2.4 1.343 4.535 3.44 5.927l-.86 2.99a.75.75 0 0 0 1.05.876l3.55-1.71c.667.114 1.357.177 2.07.177 5.108 0 9.25-3.41 9.25-7.625S17.108 3.75 12 3.75zm-7.75 7.625c0-3.226 3.275-6.125 7.75-6.125s7.75 2.9 7.75 6.125-3.275 6.125-7.75 6.125c-.703 0-1.378-.07-2.012-.198a.75.75 0 0 0-.474.06l-2.314 1.115.53-1.844a.75.75 0 0 0-.32-.83c-1.92-1.18-2.89-2.93-2.89-4.503z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    ),
    home: (
      <svg fill="none" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="m22.43 9.636-10-7a.75.75 0 0 0-.86 0l-10 7a.75.75 0 0 0 .86 1.228l.82-.574v10.96A.75.75 0 0 0 4 22h16a.75.75 0 0 0 .75-.75V10.29l.82.574c.162.113.367.158.56.124s.371-.147.484-.308a.757.757 0 0 0 .124-.56.757.757 0 0 0-.308-.484zM9.75 20.5v-5.25A1.251 1.251 0 0 1 11 14h2a1.25 1.25 0 0 1 1.25 1.25v5.25zm9.5 0h-3.5v-5.25A2.753 2.753 0 0 0 13 12.5h-2a2.753 2.753 0 0 0-2.75 2.75v5.25h-3.5V9.24L12 4.166l7.25 5.074z"
          fill="currentColor"
        />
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
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M21.567 2.524a.782.782 0 00-.109-.103h-.001a.78.78 0 00-.463-.155H14a.75.75 0 100 1.5h5.19l-7.533 7.532a.757.757 0 00-.221.53c0 .198.08.393.22.532s.333.22.53.22a.757.757 0 00.532-.222l7.532-7.532v5.19a.75.75 0 101.5 0v-7.01a.752.752 0 00-.183-.482z" />
          <path d="M21 13.265a.75.75 0 00-.75.75v4.75a1.502 1.502 0 01-1.5 1.5H5.25a1.502 1.502 0 01-1.5-1.5v-13.5a1.502 1.502 0 011.5-1.5H10a.75.75 0 100-1.5H5.25a3.003 3.003 0 00-3 3v13.5a3.003 3.003 0 003 3h13.5a3.004 3.004 0 003-3v-4.75a.75.75 0 00-.75-.75z" />
        </g>
      </svg>
    ),
    bell: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18 9a6 6 0 0 0-12 0c0 7-2 8-2 8h16s-2-1-2-8M10 21h4" />
      </svg>
    ),
    chat: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 2v-6.5a7.5 7.5 0 1 1 16-3z" />
      </svg>
    ),
    cloud: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M7 18h10a4 4 0 0 0 .4-8A5.5 5.5 0 0 0 6.7 9.6 4.2 4.2 0 0 0 7 18z" />
      </svg>
    ),
    'credit-card': (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M3 6.5h18v11H3zM3 10h18" />
      </svg>
    ),
    database: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 3.5c-4.4 0-8 .9-8 2s3.6 2 8 2 8-.9 8-2-3.6-2-8-2zM4 5.5v13c0 1.1 3.6 2 8 2s8-.9 8-2v-13M4 10c0 1.1 3.6 2 8 2s8-.9 8-2M4 14.5c0 1.1 3.6 2 8 2s8-.9 8-2" />
      </svg>
    ),
    help: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 4.2 1.8c-1 .9-1.7 1.2-1.7 2.7M12 17h.01" />
      </svg>
    ),
    link: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="m10 13.5 4-4M8.5 15H7a4 4 0 0 1 0-8h3M15.5 9H17a4 4 0 0 1 0 8h-3" />
      </svg>
    ),
    logout: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M14 8l4 4-4 4M18 12H9" />
      </svg>
    ),
    mail: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
      </svg>
    ),
    settings: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      </svg>
    ),
    sun: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
      </svg>
    ),
    user: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
    'user-add': (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a8 8 0 0 1 14-5M19 14v8M15 18h8" />
      </svg>
    ),
    users2: (
      <svg
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 6.8M18 14a6 6 0 0 1 4 6" />
      </svg>
    ),
    x: (
      <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M13.06 12l6.47-6.47a.75.75 0 0 0-1.06-1.06L12 10.94 5.53 4.47a.75.75 0 0 0-1.06 1.06L10.94 12l-6.47 6.47a.757.757 0 0 0-.222.53c0 .198.08.393.22.532.14.14.334.22.531.22a.757.757 0 0 0 .531-.222L12 13.06l6.47 6.47a.75.75 0 0 0 1.06-1.06z"
          fill="currentColor"
        />
      </svg>
    )
  });
}
