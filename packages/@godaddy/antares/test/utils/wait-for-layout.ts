import { vi } from 'vitest';

/** Waits for a frame, so a layout or scroll change that was just made has been applied. */
export function nextFrame() {
  return new Promise((r) => requestAnimationFrame(() => r(null)));
}

/**
 * Waits until the chart's layout has settled: the first margin measurement happens after mount (resize
 * debounce plus a frame), so the plot is only stable once its size has stopped changing for a few frames.
 */
export async function layoutSettled(container: Element) {
  function readSize() {
    const svg = container.querySelector('svg');
    if (!svg) return '';
    return `${svg.getAttribute('width')}x${svg.getAttribute('height')}:${container.querySelector('g')?.getAttribute('transform')}`;
  }
  let last = '';
  let stable = 0;
  await vi.waitFor(
    async function sizeStopsChanging() {
      await nextFrame();
      const now = readSize();
      stable = now === last ? stable + 1 : 0;
      last = now;
      // The shared scroll hook debounces its parent measurement by 150ms (about 9 frames), so the size has to
      // hold for longer than that before it can be trusted.
      if (stable < 20) throw new Error(`layout still changing: ${now}`);
    },
    { timeout: 4000, interval: 16 }
  );
}
