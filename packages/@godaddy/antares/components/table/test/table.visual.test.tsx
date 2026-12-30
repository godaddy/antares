import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { getTableScrollport } from '#test/utils/table.ts';
import { preloadTestIcons, resetHover } from '#test/utils/test-helpers.tsx';
import { cleanupBrowserVirtualization, enableBrowserVirtualization } from '#test/utils/virtualization.ts';
import { DefaultExample } from '../examples/default.tsx';
import { DensityExample } from '../examples/density.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { MultipleSelectionExample } from '../examples/multiple-selection.tsx';
import { PinnedSpanFixtureExample } from '../examples/pinned-span-fixture.tsx';
import { PinnedExample } from '../examples/pinned.tsx';
import { SingleSelectionExample } from '../examples/single-selection.tsx';
import { StickyHeaderExample } from '../examples/sticky-header.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';

const examples = [
  ['default', <DefaultExample />],
  ['single-selection', <SingleSelectionExample />],
  ['multiple-selection', <MultipleSelectionExample />],
  ['expanded', <ExpandableExample expanded />],
  ['density', <DensityExample />],
  ['editable', <EditableExample />]
] as const;

const pinnedExamples = [
  ['pinned', <PinnedExample />, { left: 72, top: 85 }],
  ['pinned-row', <PinnedExample pinnedColumns={0} />, { left: 0, top: 85 }],
  ['pinned-column', <PinnedExample pinnedRows={0} />, { left: 72, top: 0 }]
] as const;

describe('@godaddy/antares', function packageTests() {
  beforeAll(preloadTestIcons);
  beforeEach(enableBrowserVirtualization);
  beforeEach(resetHover);
  afterEach(cleanupBrowserVirtualization);

  describe('#Table', function tableTests() {
    it.each(examples)('renders the %s example', async function renderExample(name, example) {
      const { container } = await render(example);
      await expect(container).toMatchScreenshot(name);
    });

    it('renders the visible virtual rows after scrolling', async function virtualWindow() {
      const { container, getByRole } = await render(<VirtualizedExample />);
      const grid = getByRole('grid', { name: 'Account directory' });
      const owner = getTableScrollport(grid.element(), 'virtualized');
      const first = getByRole('rowheader', { name: 'Account 1' });
      await expect.element(first).toBeVisible();
      owner.scrollTop = 1200;
      await expect.element(first).not.toBeInTheDocument();
      await expect(container).toMatchScreenshot('virtualized');
    });

    it('keeps the header visible after scrolling the sticky-header example', async function stickyHeader() {
      const { container, getByRole } = await render(<StickyHeaderExample />);
      const grid = getByRole('grid', { name: 'Renewals with sticky headings' });
      const owner = getTableScrollport(grid.element(), 'standard');
      owner.scrollTop = 80;
      await expect.poll(() => owner.scrollTop).toBeGreaterThan(0);
      await expect(container).toMatchScreenshot('sticky-header');
    });

    it.each(['standard', 'virtualized'] as const)(
      'renders merged cells in the pinned and scrolling regions of the %s table',
      async function pinnedSpans(renderer) {
        const { getByRole } = await render(<PinnedSpanFixtureExample renderer={renderer} />);
        const grid = getByRole('grid', { name: 'Account plans' });
        const owner = getTableScrollport(grid.element(), renderer);
        const pinned = grid.getByRole('rowheader', { name: 'Shared account and owner' }).element();
        const scrolling = grid.getByRole('gridcell', { name: 'Shared plan and status' }).element();

        owner.scrollLeft = 112;

        await expect.poll(() => owner.scrollLeft).toBe(112);
        await expect
          .poll(() => Math.abs(pinned.getBoundingClientRect().right - scrolling.getBoundingClientRect().left))
          .toBeLessThanOrEqual(1);
        await expect(owner).toMatchScreenshot(`pinned-span-${renderer}`);
      }
    );

    it.each(pinnedExamples)(
      'renders the %s example after scrolling',
      async function pinnedExample(name, example, { left, top }) {
        const { getByRole } = await render(example);
        const grid = getByRole('grid', { name: 'Account renewals' });
        const rail = getByRole('region', { name: 'Account renewals' });
        const owner = getTableScrollport(grid.element(), 'standard');
        await expect.element(rail).toBeVisible();
        owner.scrollTo({ left, top });
        await expect.poll(() => rail.element().scrollLeft).toBe(left);
        await expect.poll(() => owner.scrollTop).toBe(top);
        await expect(owner).toMatchScreenshot(name);
      }
    );
  });
});
