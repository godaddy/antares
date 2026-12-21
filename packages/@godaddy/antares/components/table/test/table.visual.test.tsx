import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { getTableScrollport } from '#test/utils/table.ts';
import { preloadTestIcons, resetHover } from '#test/utils/test-helpers.tsx';
import { cleanupBrowserVirtualization, enableBrowserVirtualization } from '#test/utils/virtualization.ts';
import { DefaultExample } from '../examples/default.tsx';
import { DensityExample } from '../examples/density.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { ModalWithBoundedTableScrollExample } from '../examples/modal-bounded-scroll.tsx';
import { MultipleSelectionExample } from '../examples/multiple-selection.tsx';
import { PinnedExample } from '../examples/pinned.tsx';
import { SingleSelectionExample } from '../examples/single-selection.tsx';
import { SortingExample } from '../examples/sorting.tsx';
import { StickyHeaderExample } from '../examples/sticky-header.tsx';
import { TablePlaygroundExample } from '../examples/table-playground.tsx';
import { TanStackExample } from '../examples/tanstack-table.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';

const examples = [
  ['default', <DefaultExample />],
  ['single-selection', <SingleSelectionExample />],
  ['multiple-selection', <MultipleSelectionExample />],
  ['expanded-detail', <ExpandableExample expanded />],
  ['density', <DensityExample />],
  ['editable-sm', <EditableExample size="sm" />],
  ['editable-md', <EditableExample size="md" />],
  ['editable-lg', <EditableExample size="lg" />],
  ['tanstack', <TanStackExample />]
] as const;

const boundaries = [
  { renderer: 'standard', pinnedRows: 0 },
  { renderer: 'standard', pinnedRows: 2 },
  { renderer: 'virtualized', pinnedRows: 0 },
  { renderer: 'virtualized', pinnedRows: 2 }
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

    it('keeps the header visible after scrolling the sticky-header example', async function stickyHeader() {
      const { container, getByRole } = await render(<StickyHeaderExample />);
      const grid = getByRole('grid', { name: 'Renewals with sticky headings' });
      const owner = getTableScrollport(grid.element(), 'standard');
      owner.scrollTop = 80;
      await expect.poll(() => owner.scrollTop).toBeGreaterThan(0);
      await expect(container).toMatchScreenshot('sticky-header-scrolled');
    });

    it('renders the final column and row shadows during diagonal scroll', async function pinnedExample() {
      const { getByRole } = await render(<PinnedExample />);
      const grid = getByRole('grid', { name: 'Account renewals' });
      const rail = getByRole('region', { name: 'Account renewals' });
      const owner = getTableScrollport(grid.element(), 'standard');
      await expect.element(rail).toBeVisible();
      owner.scrollTo({ left: 72, top: 85 });
      await expect.poll(() => rail.element().scrollLeft).toBe(72);
      await expect.poll(() => owner.scrollTop).toBe(85);
      await expect(owner).toMatchScreenshot('pinned-example-diagonal');
    });

    it('shows the active sort icon and the reordered records', async function sorting() {
      const { container, getByRole } = await render(<SortingExample />);
      const name = getByRole('columnheader', { name: 'Name' });
      await name.click();
      await expect.element(name).toHaveAttribute('aria-sort', 'descending');
      await resetHover();
      await expect(container).toMatchScreenshot('sorting-descending');
    });

    it('renders the visible virtual rows after scrolling', async function virtualWindow() {
      const { container, getByRole } = await render(<VirtualizedExample />);
      const grid = getByRole('grid', { name: 'Account directory' });
      const owner = getTableScrollport(grid.element(), 'virtualized');
      const first = getByRole('rowheader', { name: 'Account 1' });
      await expect.element(first).toBeVisible();
      owner.scrollTop = 1200;
      await expect.element(first).not.toBeInTheDocument();
      await expect(container).toMatchScreenshot('virtualized-window');
    });

    it('shows the scrollbar above the dialog actions', async function modal() {
      await render(<ModalWithBoundedTableScrollExample />);
      await page.getByRole('button', { name: 'Review subscriptions' }).click();
      const dialog = page.getByRole('dialog', { name: 'Review subscriptions' });
      const rail = dialog.getByRole('region', { name: 'Subscriptions pending renewal' });
      await expect.element(rail).toBeVisible();
      await resetHover();
      await expect(dialog.element()).toMatchScreenshot('modal');
    });

    it.each(boundaries)(
      'renders the $renderer intersection with $pinnedRows pinned rows',
      async function scrollBoundary({ renderer, pinnedRows }) {
        const { getByRole } = await render(
          <TablePlaygroundExample
            renderer={renderer}
            boundedScroll
            maxBlockSize={320}
            pinnedColumns={2}
            pinnedRows={pinnedRows}
            actions={false}
            rowCount={36}
          />
        );
        const name = `Account renewals (${renderer})`;
        const grid = getByRole('grid', { name });
        const rail = getByRole('region', { name });
        const owner = getTableScrollport(grid.element(), renderer);
        await expect.element(rail).toBeVisible();
        owner.scrollTop = 220;
        await expect.poll(() => owner.scrollTop).toBe(220);
        owner.scrollLeft = 150;
        await expect.poll(() => rail.element().scrollLeft).toBe(150);
        await expect(owner).toMatchScreenshot(`${renderer}-boundary-${pinnedRows}`);
      }
    );
  });
});
