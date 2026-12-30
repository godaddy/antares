import { vi } from 'vitest';
import { cleanup } from 'vitest-browser-react';

/** Enable React Stately virtualization in a browser test. */
export function enableBrowserVirtualization() {
  // React Stately reads VIRT_ON from Node's process global, which Chromium lacks.
  vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
}

/** Unmount rendered components before restoring the globals stubbed by the test. */
export async function cleanupBrowserVirtualization() {
  try {
    await cleanup();
  } finally {
    vi.unstubAllGlobals();
  }
}
