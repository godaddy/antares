import assume from 'assume';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DefaultExample } from '../examples/default.tsx';
import { LateContentExample } from '../examples/late-content.tsx';
import { RTLExample } from '../examples/rtl.tsx';

function getViewport(): HTMLElement {
  const viewport = page.getByText('Domains').element().parentElement?.parentElement;
  if (!(viewport instanceof HTMLElement)) throw new Error('Scroll area viewport not found');
  return viewport;
}

function maskOf(element: HTMLElement) {
  return getComputedStyle(element).maskImage;
}

function preferReducedMotion() {
  const matchMedia = window.matchMedia.bind(window);
  vi.spyOn(window, 'matchMedia').mockImplementation(function reducedMotionQuery(query: string) {
    if (query !== '(prefers-reduced-motion: reduce)') return matchMedia(query);
    return { ...matchMedia(query), matches: true, media: query };
  });
}

describe('@godaddy/antares', function packageTests() {
  afterEach(function restoreMatchMedia() {
    vi.restoreAllMocks();
  });

  describe('#ScrollArea', function scrollAreaTests() {
    it('fades only the edges with content left to reveal', async function fadeEdges() {
      await render(<DefaultExample />);
      const viewport = getViewport();

      await expect.element(viewport).toHaveAttribute('data-overflow-end');
      await expect.element(viewport).not.toHaveAttribute('data-overflow-start');
      assume(maskOf(viewport)).includes('to right');
      assume(maskOf(viewport)).includes('0px, rgb(0, 0, 0) calc(100% - 20px)');

      viewport.scrollLeft = 40;
      await expect.element(viewport).toHaveAttribute('data-overflow-start');
      await expect.element(viewport).toHaveAttribute('data-overflow-end');
      assume(maskOf(viewport)).includes('20px, rgb(0, 0, 0) calc(100% - 20px)');

      viewport.scrollLeft = viewport.scrollWidth;
      await expect.element(viewport).not.toHaveAttribute('data-overflow-end');
      assume(maskOf(viewport)).includes('20px, rgb(0, 0, 0) 100%');
    });

    it('has no fade or controls when the content fits', async function fits() {
      await render(<DefaultExample width="1200px" />);
      const viewport = getViewport();

      await expect.element(viewport).not.toHaveAttribute('data-overflow-start');
      await expect.element(viewport).not.toHaveAttribute('data-overflow-end');
      assume(maskOf(viewport)).equals('none');
      await expect.element(page.getByRole('button', { name: 'Next items' })).not.toBeInTheDocument();
    });

    it('adds and removes the controls as the area resizes', async function resize() {
      await render(<DefaultExample width="1200px" />);
      const shell = getViewport().parentElement;
      if (!shell) throw new Error('Scroll area shell not found');

      shell.style.width = '320px';
      await expect.element(page.getByRole('button', { name: 'Next items' })).toBeVisible();
      await expect.element(page.getByRole('button', { name: 'Previous items' })).toBeDisabled();

      shell.style.width = '1200px';
      await expect.element(page.getByRole('button', { name: 'Next items' })).not.toBeInTheDocument();
    });

    it('scrolls most of a viewport with the default controls', async function defaultPaging() {
      const user = userEvent.setup();
      await render(<DefaultExample width="200px" />);
      const viewport = getViewport();

      await user.click(page.getByRole('button', { name: 'Next items' }));
      await expect.poll(() => Math.round(viewport.scrollLeft)).toBe(Math.round(viewport.clientWidth * 0.8));
      await expect.element(page.getByRole('button', { name: 'Previous items' })).not.toBeDisabled();

      await user.click(page.getByRole('button', { name: 'Previous items' }));
      await expect.poll(() => viewport.scrollLeft).toBe(0);
    });

    it('scrolls straight to the end when the rest fits in view', async function finishPaging() {
      const user = userEvent.setup();
      await render(<DefaultExample />);
      const viewport = getViewport();
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const nearEnd = maxScroll - viewport.clientWidth * 0.9;
      viewport.scrollLeft = nearEnd;
      await expect.poll(() => viewport.scrollLeft).toBe(nearEnd);

      await user.click(page.getByRole('button', { name: 'Next items' }));
      await expect.element(page.getByRole('button', { name: 'Next items' })).toBeDisabled();
      await expect.element(viewport).not.toHaveAttribute('data-overflow-end');

      viewport.scrollLeft = viewport.clientWidth * 0.9;
      await expect.poll(() => viewport.scrollLeft).toBe(viewport.clientWidth * 0.9);
      await user.click(page.getByRole('button', { name: 'Previous items' }));
      await expect.element(page.getByRole('button', { name: 'Previous items' })).toBeDisabled();
      assume(viewport.scrollLeft).equals(0);
    });

    it('scrolls instantly when the user prefers reduced motion', async function reducedMotion() {
      preferReducedMotion();
      const user = userEvent.setup();
      await render(<DefaultExample />);
      const viewport = getViewport();

      await user.click(page.getByRole('button', { name: 'Next items' }));
      assume(Math.round(viewport.scrollLeft)).equals(Math.round(viewport.clientWidth * 0.8));
    });

    it('updates the fade and controls when content arrives after the first render', async function lateContent() {
      const user = userEvent.setup();
      await render(<LateContentExample />);
      await expect.element(page.getByRole('button', { name: 'Next items' })).not.toBeInTheDocument();

      await user.click(page.getByRole('button', { name: 'Load items' }));
      await expect.element(page.getByText('Domains')).toBeVisible();
      await expect.element(page.getByRole('button', { name: 'Next items' })).not.toBeInTheDocument();

      await user.click(page.getByRole('button', { name: 'Add items' }));

      await expect.element(page.getByRole('button', { name: 'Next items' })).toBeVisible();
      await expect.element(getViewport()).toHaveAttribute('data-overflow-end');
    });

    it('mirrors the fade and scroll direction in RTL', async function rtl() {
      const user = userEvent.setup();
      await render(<RTLExample />);
      const viewport = getViewport();

      await expect.element(viewport).toHaveAttribute('data-overflow-end');
      assume(maskOf(viewport)).includes('to left');

      await user.click(page.getByRole('button', { name: 'Next items' }));
      await expect.poll(() => viewport.scrollLeft).toBeLessThan(0);
    });
  });
});
