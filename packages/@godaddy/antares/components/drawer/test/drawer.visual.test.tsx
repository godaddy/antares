import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { cdp } from 'vitest/browser';
import { preloadTestIcons, resetHover, waitForSettled } from '#test/utils/test-helpers.tsx';
import { PlacementsExample } from '../examples/placements.tsx';
import { BottomSheetExample } from '../examples/bottom-sheet.tsx';
import { TallBottomSheetExample } from '../examples/tall-bottom-sheet.tsx';
import { NestedExample } from '../examples/nested.tsx';
import { NestedPopoverExample } from '../examples/nested-popover.tsx';

const PLACEMENTS = ['left', 'right', 'top', 'bottom'] as const;

// Include the viewport so the screenshot shows which edge the drawer slid from.
function getOverlay(): HTMLElement {
  const overlay = document.querySelector('[data-position]');
  if (!overlay) throw new Error('Expected drawer overlay to exist');
  return overlay as HTMLElement;
}

type Session = { send: (method: string, params?: unknown) => Promise<unknown> };

/** Screenshots show the touch look, where a bottom drawer draws its handle. */
function setTouchEmulation(enabled: boolean) {
  return (cdp() as unknown as Session).send('Emulation.setTouchEmulationEnabled', { enabled, maxTouchPoints: 1 });
}

describe('@godaddy/antares', function antares() {
  beforeAll(preloadTestIcons);
  beforeAll(function emulateTouch() {
    return setTouchEmulation(true);
  });
  afterAll(function resetTouch() {
    return setTouchEmulation(false);
  });
  beforeEach(resetHover);

  // Sheet moves focus into the drawer only once it has slid in.
  describe('#Drawer', function drawerTests() {
    it('renders nested drawers with both layers open', async function nestedDrawers() {
      const { getByRole } = await render(<NestedExample />);

      await getByRole('button', { name: 'Open settings' }).click();
      await expect.element(getByRole('dialog', { name: 'Settings' })).toHaveFocus();
      await getByRole('button', { name: 'Account' }).click();
      await expect.element(getByRole('dialog', { name: 'Account' })).toHaveFocus();
      await waitForSettled();

      await expect(document.body).toMatchScreenshot('nested-drawers');
    });

    it('renders a nested popover above its drawer', async function nestedPopover() {
      const { getByRole } = await render(<NestedPopoverExample />);

      await getByRole('button', { name: 'Open drawer' }).click();
      await expect.element(getByRole('dialog', { name: 'Nested popover' })).toHaveFocus();
      await getByRole('button', { name: 'Open popover' }).click();
      await expect.element(getByRole('dialog', { name: 'Popover' })).toBeVisible();
      await waitForSettled();

      await expect(document.body).toMatchScreenshot('nested-popover');
    });

    it.each(PLACEMENTS)('renders %s placement', async function placement(p) {
      const { getByRole } = await render(<PlacementsExample />);

      await getByRole('button', { name: `Open ${p}` }).click();
      await expect.element(getByRole('dialog')).toHaveFocus();
      await waitForSettled();

      await expect(getOverlay()).toMatchScreenshot(`placement-${p}`);
    });

    it('renders bottom sheet with close button', async function bottomSheet() {
      const { getByRole } = await render(<BottomSheetExample />);

      await getByRole('button', { name: 'Open bottom sheet' }).click();
      await expect.element(getByRole('dialog')).toHaveFocus();
      await waitForSettled();

      await expect(getOverlay()).toMatchScreenshot('bottom-sheet');
    });

    it('renders a tall bottom sheet at its height limit', async function tallBottomSheet() {
      const { getByRole } = await render(<TallBottomSheetExample />);

      await getByRole('button', { name: 'Open tall bottom sheet' }).click();
      await expect.element(getByRole('dialog')).toHaveFocus();
      await waitForSettled();

      await expect(getOverlay()).toMatchScreenshot('tall-bottom-sheet');
    });
  });
});
