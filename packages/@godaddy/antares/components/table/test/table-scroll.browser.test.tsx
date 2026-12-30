import { act, type CSSProperties } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { getTableScrollport } from '#test/utils/table.ts';
import { preloadTestIcons, resetHover, waitForSettled } from '#test/utils/test-helpers.tsx';
import { cleanupBrowserVirtualization, enableBrowserVirtualization } from '#test/utils/virtualization.ts';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { DynamicPinnedSpanFixtureExample } from '../examples/dynamic-pinned-span-fixture.tsx';
import { ModalWithBoundedTableScrollExample } from '../examples/modal-bounded-scroll.tsx';
import { OverlayFooterFixtureExample } from '../examples/overlay-footer-fixture.tsx';
import { PinnedSpanFixtureExample } from '../examples/pinned-span-fixture.tsx';
import { TableSSRFixtureExample } from '../examples/ssr-fixture.tsx';
import { TablePlaygroundExample } from '../examples/table-playground.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';

const renderers = ['standard', 'virtualized'] as const;
const layoutCases = renderers.flatMap((renderer) =>
  [true, false].flatMap((stickyHeader) =>
    [0, 2].flatMap((pinnedColumns) =>
      [0, 2].map((pinnedRows) => ({ renderer, stickyHeader, pinnedColumns, pinnedRows }))
    )
  )
);

function expectClose(measure: () => number, expected: number) {
  return expect.poll(() => Math.abs(measure() - expected)).toBeLessThanOrEqual(1);
}

function clickCheckbox(checkbox: Element) {
  return userEvent.click(checkbox.closest('label') ?? checkbox);
}

function canClickCenter(element: Element) {
  const rect = element.getBoundingClientRect();
  return element.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
}

async function scrollToMeasuredEnd(scrollport: HTMLElement) {
  // A newly mounted last virtual row can extend the measured content.
  await expect
    .poll(function scrollToEnd() {
      const end = scrollport.scrollHeight - scrollport.clientHeight;
      if (end - scrollport.scrollTop <= 1) return true;
      scrollport.scrollTop = end;
      return false;
    })
    .toBe(true);
}

describe('@godaddy/antares', function packageTests() {
  beforeAll(preloadTestIcons);
  beforeEach(enableBrowserVirtualization);
  beforeEach(resetHover);
  beforeEach(async function useDesktopViewport() {
    await page.viewport(1050, 850);
  });
  afterEach(async function restoreBrowser() {
    await cleanupBrowserVirtualization();
    window.scrollTo(0, 0);
  });

  describe('#Table scrolling', function tableScrollTests() {
    it.each(layoutCases)(
      'keeps $renderer geometry with sticky header $stickyHeader, $pinnedColumns pinned columns, and $pinnedRows pinned rows',
      async function pinnedGeometry({ renderer, stickyHeader, pinnedColumns, pinnedRows }) {
        await render(
          <TablePlaygroundExample
            renderer={renderer}
            stickyHeader={stickyHeader}
            pinnedColumns={pinnedColumns}
            pinnedRows={pinnedRows}
            boundedScroll
            rowCount={36}
            sortable={false}
            actions={false}
          />
        );
        const name = `Account renewals (${renderer})`;
        const grid = page.getByRole('grid', { name });
        const rail = page.getByRole('region', { name });
        await expect.element(rail).toBeVisible();
        const owner = getTableScrollport(grid.element(), renderer);
        const selection = grid.getByRole('columnheader', { name: 'Select All' }).element();
        const nameColumn = grid.getByRole('columnheader', { name: 'Name' }).element();
        const ageColumn = grid.getByRole('columnheader', { name: 'Age' }).element();
        const first = grid.getByRole('row', { name: 'Andrea 1' });
        const second = grid.getByRole('row', { name: 'Bryan 1' });
        const initialSelectionX = selection.getBoundingClientRect().left;
        const initialNameX = nameColumn.getBoundingClientRect().left;
        const initialAgeX = ageColumn.getBoundingClientRect().left;
        const initialHeaderY = nameColumn.getBoundingClientRect().top;
        const initialRowY = first.element().getBoundingClientRect().top;
        const left = 250;
        const top = 220;
        owner.scrollTo({ left, top });
        await expectClose(() => owner.scrollTop, top);
        await expectClose(() => rail.element().scrollLeft, left);
        await expectClose(() => ageColumn.getBoundingClientRect().left, initialAgeX - left);
        await expectClose(() => selection.getBoundingClientRect().left, initialSelectionX - (pinnedColumns ? 0 : left));
        await expectClose(() => nameColumn.getBoundingClientRect().left, initialNameX - (pinnedColumns ? 0 : left));
        await expectClose(() => nameColumn.getBoundingClientRect().top, initialHeaderY - (stickyHeader ? 0 : top));
        if (pinnedRows) {
          const rowStart = stickyHeader ? nameColumn.getBoundingClientRect().bottom : owner.getBoundingClientRect().top;
          await expectClose(() => first.element().getBoundingClientRect().top, rowStart);
          await expectClose(
            () => second.element().getBoundingClientRect().top,
            first.element().getBoundingClientRect().bottom
          );
        } else if (renderer === 'standard') {
          await expectClose(() => first.element().getBoundingClientRect().top, initialRowY - top);
        } else {
          await expect
            .poll(
              () => (first.query()?.getBoundingClientRect().bottom ?? -Infinity) - owner.getBoundingClientRect().top
            )
            .toBeLessThanOrEqual(1);
        }
      }
    );

    it.each(renderers)(
      'pins merged cells that stay entirely within the %s pinned columns',
      async function mergedCells(renderer) {
        const screen = await render(<PinnedSpanFixtureExample renderer={renderer} showCrossingSpan />);
        const grid = screen.getByRole('grid', { name: 'Account plans' }).element();
        const owner = getTableScrollport(grid, renderer);
        const contained = screen.getByRole('rowheader', { name: 'Shared account and owner' }).element();
        const scrolling = screen.getByRole('gridcell', { name: 'Shared plan and status' }).element();
        const crossing = screen.getByRole('gridcell', { name: 'Shared owner and reference' }).element();
        const lastPinnedHeader = screen.getByRole('columnheader', { name: 'Owner' }).element();
        const initialContainedLeft = contained.getBoundingClientRect().left;
        const initialScrollingLeft = scrolling.getBoundingClientRect().left;
        const initialCrossingLeft = crossing.getBoundingClientRect().left;
        const left = 112;

        owner.scrollLeft = left;

        await expectClose(() => owner.scrollLeft, left);
        await expectClose(() => contained.getBoundingClientRect().left, initialContainedLeft);
        await expectClose(
          () => contained.getBoundingClientRect().right - lastPinnedHeader.getBoundingClientRect().right,
          0
        );
        await expectClose(() => scrolling.getBoundingClientRect().left, initialScrollingLeft - left);
        await expectClose(() => crossing.getBoundingClientRect().left, initialCrossingLeft - left);
        if (renderer === 'standard') {
          await expect.poll(() => getComputedStyle(contained, '::before').content).toBe('""');
        } else {
          await expect.poll(() => getComputedStyle(contained).boxShadow).not.toBe('none');
        }
      }
    );

    it.each(renderers)(
      'realigns retained %s pinned cells when their column spans change at a fixed table size',
      async function updatedColumnSpans(renderer) {
        const screen = await render(<DynamicPinnedSpanFixtureExample renderer={renderer} />);
        const grid = screen.getByRole('grid', { name: 'Dynamic column spans' });
        const owner = getTableScrollport(grid.element(), renderer);
        const first = grid.getByRole('rowheader', { name: 'First' }).element();
        const second = grid.getByRole('gridcell', { name: 'Second' }).element();
        const headingB = grid.getByRole('columnheader', { name: 'B' }).element();
        const headingC = grid.getByRole('columnheader', { name: 'C' }).element();
        const measuredElements = [owner, grid.element(), ...grid.getByRole('columnheader').elements()];
        const getDimensions = () =>
          measuredElements.map(function getSize(element) {
            const { width, height } = element.getBoundingClientRect();
            return { width, height };
          });
        const left = 215;
        owner.scrollLeft = left;
        await expectClose(() => owner.scrollLeft, left);
        await expectClose(() => second.getBoundingClientRect().left, headingB.getBoundingClientRect().left);
        await waitForSettled();
        const initialDimensions = getDimensions();

        for (const updated of [true, false]) {
          await screen.rerender(<DynamicPinnedSpanFixtureExample renderer={renderer} updated={updated} />);

          const heading = updated ? headingC : headingB;
          await expectClose(() => second.getBoundingClientRect().left, heading.getBoundingClientRect().left);
          await expectClose(() => first.getBoundingClientRect().right, second.getBoundingClientRect().left);
          expect(grid.getByRole('rowheader', { name: 'First' }).element()).toBe(first);
          expect(grid.getByRole('gridcell', { name: 'Second' }).element()).toBe(second);
          expect(getDimensions()).toEqual(initialDimensions);
          expect(owner.scrollLeft).toBe(left);
        }
      }
    );

    it.each(renderers)(
      'alternates merged rows in the %s Playground and splits a pair at the pinned boundary',
      async function playgroundMergedCells(renderer) {
        const props = { renderer, mergedCells: true, boundedScroll: true, rowCount: 10, sortable: false };
        const screen = await render(<TablePlaygroundExample {...props} pinnedColumns={3} />);
        const grid = screen.getByRole('grid', { name: `Account renewals (${renderer})` });
        const row = grid.getByRole('row', { name: /^Andrea 1(?: · 18)?$/ });
        const owner = getTableScrollport(grid.element(), renderer);
        const nameAndAge = row.getByRole('rowheader', { name: 'Andrea 1 · 18' });
        const planAndFee = row.getByRole('gridcell', { name: 'Standard · $5' });
        await expect.element(nameAndAge).toHaveAttribute('aria-colspan', '2');
        await expect.element(planAndFee).toHaveAttribute('aria-colspan', '2');
        const separateRow = grid.getByRole('row', { name: 'Bryan 1' });
        await expect.element(separateRow.getByRole('rowheader', { name: 'Bryan 1' })).toBeVisible();
        await expect.element(separateRow.getByRole('gridcell', { name: '25' })).toBeVisible();
        await expect
          .element(grid.getByRole('rowheader', { name: 'Kelly 1 · 32' }))
          .toHaveAttribute('aria-colspan', '2');
        const pinnedLeft = nameAndAge.element().getBoundingClientRect().left;
        const scrollingLeft = planAndFee.element().getBoundingClientRect().left;

        owner.scrollLeft = 120;

        await expectClose(() => owner.scrollLeft, 120);
        await expectClose(() => nameAndAge.element().getBoundingClientRect().left, pinnedLeft);
        await expectClose(() => planAndFee.element().getBoundingClientRect().left, scrollingLeft - 120);

        await screen.rerender(<TablePlaygroundExample {...props} pinnedColumns={2} />);

        await expect.element(row.getByRole('rowheader', { name: 'Andrea 1' })).toBeVisible();
        await expect.element(row.getByRole('gridcell', { name: '18' })).toBeInTheDocument();
        await expect.element(planAndFee).toHaveAttribute('aria-colspan', '2');
      }
    );

    it.each(renderers)(
      'keeps the %s page-flow header and pinned rows at the viewport edge',
      async function pageFlow(renderer) {
        await render(
          <TablePlaygroundExample renderer={renderer} pinnedRows={2} rowCount={30} actions={false} sortable={false} />
        );
        const grid = page.getByRole('grid', { name: `Account renewals (${renderer})` });
        const rail = page.getByRole('region', { name: `Account renewals (${renderer})` });
        await expect.element(rail).toBeVisible();
        const header = grid.getByRole('columnheader', { name: 'Name' }).element();
        const first = grid.getByRole('row', { name: 'Andrea 1' }).element();
        const second = grid.getByRole('row', { name: 'Bryan 1' }).element();
        const owner = getTableScrollport(grid.element(), renderer);
        window.scrollTo(0, window.scrollY + owner.getBoundingClientRect().top + 135);
        await expectClose(() => header.getBoundingClientRect().top, 0);
        await expectClose(() => first.getBoundingClientRect().top, header.getBoundingClientRect().bottom);
        await expectClose(() => second.getBoundingClientRect().top, first.getBoundingClientRect().bottom);
        expect(owner.scrollTop).toBe(0);
        const scrollbar = rail.element();
        await expectClose(() => scrollbar.getBoundingClientRect().bottom, window.innerHeight);
        window.scrollBy(0, owner.getBoundingClientRect().bottom + 50);
        await expect.poll(() => scrollbar.hasAttribute('hidden')).toBe(true);
      }
    );

    it.each(
      renderers.flatMap((renderer) => [true, false].map((observesLayoutShift) => ({ renderer, observesLayoutShift })))
    )(
      'keeps $renderer page-flow fallback pins after a reflow with layout-shift observation $observesLayoutShift',
      async function pageFlowReflow({ renderer, observesLayoutShift }) {
        const supports = CSS.supports.bind(CSS);
        const support = vi.spyOn(CSS, 'supports').mockImplementation(function supportsWithoutSingleAxis(
          ...args: string[]
        ) {
          if (args[0] === 'named-feature(single-axis-scroll-container)') return false;
          return args.length === 1 ? supports(args[0]) : supports(args[0], args[1]);
        });
        const performanceSupport = observesLayoutShift
          ? undefined
          : vi
              .spyOn(PerformanceObserver, 'supportedEntryTypes', 'get')
              .mockReturnValue(PerformanceObserver.supportedEntryTypes.filter((type) => type !== 'layout-shift'));
        try {
          const screen = await render(
            <div style={{ overflowAnchor: 'none' }}>
              <div data-testid="banner">
                <div data-testid="banner-content" />
              </div>
              <TablePlaygroundExample
                renderer={renderer}
                pinnedRows={2}
                rowCount={30}
                actions={false}
                sortable={false}
              />
            </div>
          );
          const grid = screen.getByRole('grid', { name: `Account renewals (${renderer})` });
          const owner = getTableScrollport(grid.element(), renderer);
          // Match the fallback's CSS when the test browser also supports single-axis scrolling.
          owner.style.overflow = 'auto';
          const header = grid.getByRole('columnheader', { name: 'Name' }).element();
          const first = grid.getByRole('row', { name: 'Andrea 1' }).element();
          const second = grid.getByRole('row', { name: 'Bryan 1' }).element();
          window.scrollBy(0, owner.getBoundingClientRect().top + 200);
          await expectClose(() => header.getBoundingClientRect().top, 0);

          const baseline = owner.getBoundingClientRect();
          const scrollY = window.scrollY;
          const banner = screen.getByTestId('banner').element();
          const bannerContent = screen.getByTestId('banner-content').element();

          async function expectPinsAfterReflow(shift: number) {
            await expectClose(() => owner.getBoundingClientRect().top, baseline.top + shift);
            await expectClose(() => header.getBoundingClientRect().top, 0);
            await expectClose(() => first.getBoundingClientRect().top, header.getBoundingClientRect().bottom);
            await expectClose(() => second.getBoundingClientRect().top, first.getBoundingClientRect().bottom);
            expect(owner.getBoundingClientRect().height).toBe(baseline.height);
            expect(window.scrollY).toBe(scrollY);
            expect(owner.scrollTop).toBe(0);
          }

          bannerContent.style.blockSize = '75px';
          await expectPinsAfterReflow(75);
          bannerContent.style.blockSize = '0px';
          await expectPinsAfterReflow(0);

          const inserted = document.createElement('div');
          const insertedContent = inserted.appendChild(document.createElement('div'));
          insertedContent.style.blockSize = '36px';
          banner.before(inserted);
          await expectPinsAfterReflow(36);
          insertedContent.style.blockSize = '63px';
          await expectPinsAfterReflow(63);
          inserted.remove();
          await expectPinsAfterReflow(0);
        } finally {
          performanceSupport?.mockRestore();
          support.mockRestore();
        }
      }
    );

    it.each(renderers)('uses RTL keyboard direction and synchronizes the %s scrollbar', async function rtl(renderer) {
      await render(
        <RTLProvider>
          <TablePlaygroundExample renderer={renderer} direction="rtl" pinnedColumns={2} boundedScroll rowCount={30} />
        </RTLProvider>
      );
      const name = `Account renewals (${renderer})`;
      const grid = page.getByRole('grid', { name });
      const owner = getTableScrollport(grid.element(), renderer);
      const rail = page.getByRole('region', { name });
      const row = grid.getByRole('row', { name: 'Andrea 1' });
      row.getByRole('rowheader').element().focus();
      await userEvent.keyboard('{ArrowLeft}');
      await expect.element(row.getByRole('gridcell', { name: '18' })).toHaveFocus();
      await expect.element(rail).toBeVisible();
      const head = grid.getByRole('columnheader', { name: 'تحديد الكل' }).element();
      const right = head.getBoundingClientRect().right;
      owner.scrollLeft = -250;
      await expectClose(() => rail.element().scrollLeft, -250);
      await expectClose(() => head.getBoundingClientRect().right, right);
      rail.element().scrollLeft = -180;
      await expectClose(() => owner.scrollLeft, -180);
      rail.element().focus({ preventScroll: true });
      await userEvent.keyboard('{ArrowLeft}');
      await expect.poll(() => owner.scrollLeft).toBeLessThan(-180);
      await expect.poll(() => Math.abs(owner.scrollLeft - rail.element().scrollLeft)).toBeLessThanOrEqual(1);
    });

    it.each(renderers)(
      'keeps the %s scrollbar connected to the current grid and restores focus when it hides',
      async function scrollbarFocus(renderer) {
        const screen = await render(<TableSSRFixtureExample renderer={renderer} id="accounts-a" />);
        const grid = page.getByRole('grid', { name: 'Subscription records' });
        const rail = page.getByRole('region', { name: 'Subscription records' });
        await expect.element(rail).toHaveAttribute('aria-controls', 'accounts-a');
        await screen.rerender(<TableSSRFixtureExample renderer={renderer} id="accounts-b" />);
        await expect.element(rail).toHaveAttribute('aria-controls', 'accounts-b');
        const scrollbar = rail.element();
        scrollbar.focus();
        await expect.element(rail).toHaveFocus();
        // Move the focused control entirely out of the visible area without unmounting it.
        screen.container.style.marginBlockStart = '200vh';
        await expect.poll(() => scrollbar.hasAttribute('hidden')).toBe(true);
        await expect.poll(() => grid.element().contains(document.activeElement)).toBe(true);
      }
    );

    it('recycles rows beyond the initial window and brings the last record into view', async function virtualWindow() {
      await render(<VirtualizedExample />);
      const grid = page.getByRole('grid', { name: 'Account directory' });
      const header = grid.getByRole('columnheader', { name: 'Account' });
      const first = grid.getByRole('rowheader', { name: 'Account 1' });
      const last = grid.getByRole('rowheader', { name: 'Account 1000' });
      await expect.element(first).toBeVisible();
      await expect.element(last).not.toBeInTheDocument();
      const owner = getTableScrollport(grid.element(), 'virtualized');
      await scrollToMeasuredEnd(owner);
      await expect.element(last).toBeVisible();
      await expect.element(first).not.toBeInTheDocument();
      await expectClose(() => header.element().getBoundingClientRect().top, owner.getBoundingClientRect().top);
      expect(last.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(
        owner.getBoundingClientRect().bottom + 1
      );
    });

    it('restores selection when a virtual row leaves and reenters the window', async function recycledSelection() {
      await render(<TablePlaygroundExample renderer="virtualized" boundedScroll rowCount={200} sortable={false} />);
      const grid = page.getByRole('grid', { name: 'Account renewals (virtualized)' });
      const first = grid.getByRole('row', { name: 'Andrea 1' });
      const checkbox = first.getByRole('checkbox');
      await clickCheckbox(checkbox.element());
      await expect.element(checkbox).toBeChecked();
      // Move focus off the selected row so the virtualizer can recycle it.
      grid.getByRole('columnheader', { name: 'Name' }).element().focus();
      const owner = getTableScrollport(grid.element(), 'virtualized');
      await scrollToMeasuredEnd(owner);
      await expect.element(first).not.toBeInTheDocument();
      owner.scrollTop = 0;
      await expect.element(checkbox).toBeChecked();
    });

    it('restores a recycled editor without taking focus away from the header', async function recycledEditor() {
      await render(<TablePlaygroundExample renderer="virtualized" boundedScroll rowCount={100} sortable={false} />);
      const grid = page.getByRole('grid', { name: 'Account renewals (virtualized)' });
      const owner = getTableScrollport(grid.element(), 'virtualized');
      const edit = grid.getByRole('button', { name: 'Edit Andrea 1' });
      const input = grid.getByRole('textbox', { name: 'Name for Andrea 1' });
      owner.scrollLeft = owner.scrollWidth;
      await expect.poll(() => canClickCenter(edit.element())).toBe(true);
      await edit.click();
      await expect.element(input).toHaveFocus();
      await input.fill('Draft retained');
      const heading = grid.getByRole('columnheader', { name: 'Name' });
      heading.element().focus({ preventScroll: true });
      await scrollToMeasuredEnd(owner);
      await expect.element(input).not.toBeInTheDocument();
      owner.scrollTop = 0;
      await expect.element(input).toHaveValue('Draft retained');
      await expect.element(heading).toHaveFocus();
    });

    it('updates pins and the sticky header on a scrolled virtual table', async function updateVirtualPins() {
      const props = {
        renderer: 'virtualized',
        boundedScroll: true,
        sortable: false,
        actions: false,
        rowCount: 36
      } as const;
      const pins = { pinnedColumns: 2, pinnedRows: 2, stickyHeader: true };
      const screen = await render(<TablePlaygroundExample {...props} {...pins} />);
      const grid = page.getByRole('grid', { name: 'Account renewals (virtualized)' });
      const gridElement = grid.element();
      const owner = getTableScrollport(gridElement, 'virtualized');
      const name = grid.getByRole('columnheader', { name: 'Name' });
      const first = grid.getByRole('row', { name: 'Andrea 1' });
      const second = grid.getByRole('row', { name: 'Bryan 1' });
      const selectedRow = grid.getByRole('row', { name: 'Tran 1' });
      const checkbox = selectedRow.getByRole('checkbox');
      const focusedCell = selectedRow.getByRole('gridcell', { name: 'Standard' });
      const nameCell = selectedRow.getByRole('rowheader');
      const headerOrder = () =>
        Array.from(gridElement.querySelectorAll('[role="columnheader"]'), (header) => header.textContent);
      const initialOrder = headerOrder();
      const headerLeft = () => name.element().getBoundingClientRect().left - owner.getBoundingClientRect().left;
      const headerTop = () => name.element().getBoundingClientRect().top - owner.getBoundingClientRect().top;
      const cellLeft = () => nameCell.element().getBoundingClientRect().left - owner.getBoundingClientRect().left;
      const cellShadow = () => getComputedStyle(nameCell.element()).boxShadow;
      const initialLeft = headerLeft();
      const initialTop = headerTop();
      const left = 100;
      const top = 220;

      owner.scrollTo({ left, top });
      await expectClose(() => owner.scrollLeft, left);
      await expectClose(() => owner.scrollTop, top);
      checkbox.element().focus({ preventScroll: true });
      await userEvent.keyboard(' ');
      await expect.element(checkbox).toBeChecked();
      owner.scrollTo({ left, top });
      await expectClose(() => owner.scrollLeft, left);
      await expectClose(() => owner.scrollTop, top);
      focusedCell.element().focus({ preventScroll: true });
      await expect.element(focusedCell).toHaveFocus();
      await expectClose(headerLeft, initialLeft);
      await expectClose(cellLeft, initialLeft);
      await expect.poll(cellShadow).not.toBe('none');
      await expectClose(headerTop, initialTop);
      await expectClose(
        () => first.element().getBoundingClientRect().top,
        name.element().getBoundingClientRect().bottom
      );

      await screen.rerender(
        <TablePlaygroundExample {...props} pinnedColumns={0} pinnedRows={0} stickyHeader={false} />
      );
      expect(grid.element()).toBe(gridElement);
      await expectClose(() => owner.scrollLeft, left);
      await expectClose(() => owner.scrollTop, top);
      await expectClose(headerLeft, initialLeft - left);
      await expectClose(cellLeft, initialLeft - left);
      await expect.poll(cellShadow).toBe('none');
      await expectClose(headerTop, initialTop - top);
      await expect
        .poll(() => (first.query()?.getBoundingClientRect().bottom ?? -Infinity) - owner.getBoundingClientRect().top)
        .toBeLessThanOrEqual(1);
      expect(headerOrder()).toEqual(initialOrder);
      await expect.element(checkbox).toBeChecked();
      await expect.element(focusedCell).toHaveFocus();

      await screen.rerender(<TablePlaygroundExample {...props} {...pins} />);
      expect(grid.element()).toBe(gridElement);
      await expectClose(() => owner.scrollLeft, left);
      await expectClose(() => owner.scrollTop, top);
      await expectClose(headerLeft, initialLeft);
      await expectClose(cellLeft, initialLeft);
      await expect.poll(cellShadow).not.toBe('none');
      await expectClose(headerTop, initialTop);
      await expectClose(
        () => first.element().getBoundingClientRect().top,
        name.element().getBoundingClientRect().bottom
      );
      await expectClose(
        () => second.element().getBoundingClientRect().top,
        first.element().getBoundingClientRect().bottom
      );
      expect(headerOrder()).toEqual(initialOrder);
      await expect.element(checkbox).toBeChecked();
      await expect.element(focusedCell).toHaveFocus();
    });

    it('keeps the selected record when density and renderer change', async function densityAndRenderer() {
      const name = 'Account renewals (standard)';
      const screen = await render(
        <TablePlaygroundExample boundedScroll pinnedRows={2} pinnedColumns={2} rowCount={30} size="sm" />
      );
      const standard = page.getByRole('grid', { name });
      const andrea = standard.getByRole('row', { name: 'Andrea 1' });
      const previousHeight = andrea.element().getBoundingClientRect().height;
      await clickCheckbox(andrea.getByRole('checkbox').element());
      await screen.rerender(
        <TablePlaygroundExample boundedScroll pinnedRows={2} pinnedColumns={2} rowCount={30} size="lg" />
      );
      await expect.poll(() => andrea.element().getBoundingClientRect().height).toBeGreaterThan(previousHeight);
      await expect.element(andrea.getByRole('checkbox')).toBeChecked();
      await screen.rerender(
        <TablePlaygroundExample
          renderer="virtualized"
          boundedScroll
          pinnedRows={2}
          pinnedColumns={2}
          rowCount={30}
          size="lg"
        />
      );
      const virtualized = page.getByRole('grid', { name: 'Account renewals (virtualized)' });
      await expect.element(virtualized.getByRole('row', { name: 'Andrea 1' }).getByRole('checkbox')).toBeChecked();
      await expect.element(page.getByRole('region', { name: 'Account renewals (virtualized)' })).toBeVisible();
    });

    it('matches Playground row and heading heights as density, spacing and actions change', async function heightParity() {
      function tables(size: 'sm' | 'md' | 'lg', gu: string, actions: boolean) {
        const props = { size, actions, boundedScroll: true, rowCount: 25, pinnedColumns: 2, pinnedRows: 2 };
        return (
          <div style={{ '--ux-1sbfig8': gu } as CSSProperties}>
            <TablePlaygroundExample {...props} />
            <TablePlaygroundExample {...props} renderer="virtualized" />
          </div>
        );
      }

      const screen = await render(tables('sm', '0.25rem', true));
      const standard = screen.getByRole('grid', { name: 'Account renewals (standard)' });
      const virtualized = screen.getByRole('grid', { name: 'Account renewals (virtualized)' });
      const heading = (grid: typeof standard) => grid.getByRole('columnheader', { name: 'Monthly fee' }).element();
      const row = (grid: typeof standard) => grid.getByRole('row', { name: 'Andrea 1' }).element();

      for (const [size, gu, actions] of [
        ['sm', '0.25rem', true],
        ['md', '0.25rem', true],
        ['md', '0.5rem', true],
        ['md', '0.5rem', false],
        ['lg', '0.5rem', false],
        ['lg', '0.25rem', true]
      ] as const) {
        await screen.rerender(tables(size, gu, actions));
        await expectClose(
          () => row(virtualized).getBoundingClientRect().height,
          row(standard).getBoundingClientRect().height
        );
        await expectClose(
          () => heading(virtualized).getBoundingClientRect().height,
          heading(standard).getBoundingClientRect().height
        );
      }
    });

    it.each(renderers)(
      'restores %s action focus after editing and deleting a pinned record',
      async function restoresActions(renderer) {
        await render(
          <TablePlaygroundExample
            renderer={renderer}
            boundedScroll
            pinnedRows={2}
            pinnedColumns={2}
            sortable={false}
            rowCount={30}
          />
        );
        const grid = page.getByRole('grid', { name: `Account renewals (${renderer})` });
        const edit = grid.getByRole('button', { name: 'Edit Andrea 1' });
        const name = grid.getByRole('textbox', { name: 'Name for Andrea 1' });
        const owner = getTableScrollport(grid.element(), renderer);
        owner.scrollTo({ left: owner.scrollWidth, top: 220 });
        await expectClose(() => owner.scrollTop, 220);
        await expect.poll(() => canClickCenter(edit.element())).toBe(true);
        await edit.click();
        await expect.element(name).toHaveFocus();
        await name.fill('Discarded draft');
        await grid.getByRole('button', { name: 'Cancel editing Andrea 1' }).click();
        await expect.element(edit).toHaveFocus();
        await edit.click();
        await expect.element(name).toHaveFocus();
        await name.fill('Jordan Rivera 1998* @123');
        await grid.getByRole('button', { name: 'Save Andrea 1' }).click();
        const saved = grid.getByRole('button', { name: 'Edit Jordan Rivera 1998* @123' });
        await expect.element(saved).toHaveFocus();
        await grid.getByRole('button', { name: 'Delete Jordan Rivera 1998* @123' }).click();
        await expect.element(saved).not.toBeInTheDocument();
        await expect.element(grid.getByRole('button', { name: 'Delete Bryan 1' })).toHaveFocus();
      }
    );

    it.each(renderers)(
      'returns focus to the next %s row in the sorted order after deletion',
      async function deleteAfterSorting(renderer) {
        await render(<TablePlaygroundExample renderer={renderer} boundedScroll maxBlockSize={600} rowCount={9} />);
        const grid = page.getByRole('grid', { name: `Account renewals (${renderer})` });
        const name = grid.getByRole('columnheader', { name: 'Name' });
        await name.click();
        await expect.element(name).toHaveAttribute('aria-sort', 'descending');
        const owner = getTableScrollport(grid.element(), renderer);
        owner.scrollLeft = owner.scrollWidth;
        const remove = grid.getByRole('button', { name: 'Delete Queen 1' });
        await expect.poll(() => canClickCenter(remove.element())).toBe(true);
        await remove.click();
        await expect.element(remove).not.toBeInTheDocument();
        const next = grid.getByRole('button', { name: 'Delete Kelly 1' });
        await expect.element(next).toHaveFocus();
        await next.click();
        await expect.element(next).not.toBeInTheDocument();
        await expect.element(grid.getByRole('button', { name: 'Delete Bryan 1' })).toHaveFocus();
      }
    );

    it.each(renderers)('returns focus to the %s grid when deleting its only row', async function deleteLast(renderer) {
      await render(<TablePlaygroundExample renderer={renderer} boundedScroll rowCount={1} />);
      const grid = page.getByRole('grid', { name: `Account renewals (${renderer})` });
      const remove = grid.getByRole('button', { name: 'Delete Andrea 1' });
      const owner = getTableScrollport(grid.element(), renderer);
      owner.scrollLeft = owner.scrollWidth;
      await expect.poll(() => canClickCenter(remove.element())).toBe(true);
      await remove.click();
      await expect.element(remove).not.toBeInTheDocument();
      await expect.element(grid).toHaveFocus();
    });

    it.each(renderers)(
      'can edit a %s table with two pinned rows and columns at 360px',
      async function narrowEditing(renderer) {
        await page.viewport(360, 740);
        await render(
          <TablePlaygroundExample renderer={renderer} boundedScroll pinnedRows={2} pinnedColumns={2} rowCount={30} />
        );
        const grid = page.getByRole('grid', { name: `Account renewals (${renderer})` });
        const edit = grid.getByRole('button', { name: 'Edit Andrea 1' });
        const owner = getTableScrollport(grid.element(), renderer);
        // The pinned columns can cover the actions at the far end. Leave room beside them.
        const left = owner.scrollWidth - owner.clientWidth - 85;
        owner.scrollLeft = left;
        const rail = page.getByRole('region', { name: `Account renewals (${renderer})` });
        await expectClose(() => rail.element().scrollLeft, left);
        await expect.poll(() => canClickCenter(edit.element())).toBe(true);
        // Use viewport coordinates so the click does not scroll the action beneath the pinned columns.
        const button = edit.element().getBoundingClientRect();
        await userEvent.click(page.getByRole('document'), {
          position: { x: button.left + button.width / 2, y: button.top + button.height / 2 },
          force: true
        });
        const input = grid.getByRole('textbox', { name: 'Name for Andrea 1' });
        await expect.element(input).toHaveFocus();
        await userEvent.keyboard('{Escape}');
        grid.getByRole('rowheader', { name: 'Andrea 1' }).element().focus();
        await userEvent.keyboard('{End}');
        await expect.element(edit).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect.element(input).toHaveFocus();
      }
    );

    it.each(renderers)('hydrates the %s table and supports keyboard navigation', async function hydrateTable(renderer) {
      vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
      const example = <TableSSRFixtureExample renderer={renderer} />;
      const container = document.createElement('div');
      container.innerHTML = renderToString(example);
      document.body.append(container);
      const onRecoverableError = vi.fn();
      let root: Root | undefined;
      try {
        await act(async function hydrate() {
          root = hydrateRoot(container, example, { onRecoverableError });
        });
        const grid = page.getByRole('grid', { name: 'Subscription records' });
        const first = grid.getByRole('rowheader', { name: 'Subscription 1' });
        await expect.element(first).toBeVisible();
        first.element().focus();
        await userEvent.keyboard('{ArrowDown}');
        await expect.element(grid.getByRole('rowheader', { name: 'Subscription 2' })).toHaveFocus();
        expect(onRecoverableError).not.toHaveBeenCalled();
      } finally {
        await act(async function unmount() {
          root?.unmount();
        });
        container.remove();
      }
    });
  });

  describe('#Table scrollbar in changing layouts', function scrollbarLayoutTests() {
    it.each(renderers.flatMap((renderer) => [0.5, 2].map((scale) => ({ renderer, scale }))))(
      'aligns the $renderer scrollbar at scale $scale without scaling its scroll offset',
      async function scaledScrollbar({ renderer, scale }) {
        await render(
          <div style={{ width: 400, transform: `scale(${scale})`, transformOrigin: 'left top' }}>
            <TableSSRFixtureExample renderer={renderer} />
          </div>
        );
        const grid = page.getByRole('grid', { name: 'Subscription records' });
        const owner = getTableScrollport(grid.element(), renderer);
        const rail = page.getByRole('region', { name: 'Subscription records' });
        await expect.element(rail).toBeVisible();
        await expectClose(() => rail.element().getBoundingClientRect().width, owner.clientWidth * scale);
        await expectClose(() => rail.element().getBoundingClientRect().bottom, owner.getBoundingClientRect().bottom);
        owner.scrollLeft = 70;
        await expectClose(() => rail.element().scrollLeft, 70);
        rail.element().scrollLeft = 100;
        await expectClose(() => owner.scrollLeft, 100);
      }
    );

    it.each(
      renderers.flatMap((renderer) => [true, false].map((observesLayoutShift) => ({ renderer, observesLayoutShift })))
    )(
      'keeps the $renderer scrollbar aligned after a sibling reflow with layout-shift observation $observesLayoutShift',
      async function scrollbarReflow({ renderer, observesLayoutShift }) {
        const performanceSupport = observesLayoutShift
          ? undefined
          : vi
              .spyOn(PerformanceObserver, 'supportedEntryTypes', 'get')
              .mockReturnValue(PerformanceObserver.supportedEntryTypes.filter((type) => type !== 'layout-shift'));
        try {
          const screen = await render(
            <div data-testid="host" style={{ blockSize: 480, overflowAnchor: 'none' }}>
              <div>
                <div data-testid="banner-content" />
              </div>
              <TableSSRFixtureExample renderer={renderer} />
            </div>
          );
          const grid = page.getByRole('grid', { name: 'Subscription records' });
          const owner = getTableScrollport(grid.element(), renderer);
          const rail = page.getByRole('region', { name: 'Subscription records' });
          await expect.element(rail).toBeVisible();
          owner.scrollLeft = 70;
          await expectClose(() => rail.element().scrollLeft, 70);
          const baseline = owner.getBoundingClientRect();
          const host = screen.getByTestId('host').element();
          const scrollY = window.scrollY;
          const bannerContent = screen.getByTestId('banner-content').element();
          for (const height of [75, 0]) {
            bannerContent.style.blockSize = `${height}px`;
            await expectClose(() => owner.getBoundingClientRect().top, baseline.top + height);
            await expectClose(
              () => rail.element().getBoundingClientRect().bottom,
              owner.getBoundingClientRect().bottom
            );
            expect(owner.getBoundingClientRect().height).toBe(baseline.height);
            expect(host.getBoundingClientRect().height).toBe(480);
            expect(window.scrollY).toBe(scrollY);
            expect(owner.scrollLeft).toBe(70);
            expect(rail.element().scrollLeft).toBe(70);
          }
        } finally {
          performanceSupport?.mockRestore();
        }
      }
    );

    it.each(
      renderers.flatMap((renderer) => [true, false].map((observesLayoutShift) => ({ renderer, observesLayoutShift })))
    )(
      'reveals the $renderer scrollbar after a clipped sibling reflow with layout-shift observation $observesLayoutShift',
      async function revealClippedScrollbar({ renderer, observesLayoutShift }) {
        const performanceSupport = observesLayoutShift
          ? undefined
          : vi
              .spyOn(PerformanceObserver, 'supportedEntryTypes', 'get')
              .mockReturnValue(PerformanceObserver.supportedEntryTypes.filter((type) => type !== 'layout-shift'));
        try {
          const screen = await render(
            <div data-testid="clip" style={{ blockSize: 130, overflow: 'clip', overflowAnchor: 'none' }}>
              <div>
                <div data-testid="banner-content" style={{ blockSize: 120 }} />
              </div>
              <TableSSRFixtureExample renderer={renderer} />
            </div>
          );
          const grid = page.getByRole('grid', { name: 'Subscription records' });
          const owner = getTableScrollport(grid.element(), renderer);
          const rail = screen.container.querySelector(`[role="region"][aria-controls="${grid.element().id}"]`);
          const clip = screen.getByTestId('clip').element();
          const clipBottom = clip.getBoundingClientRect().bottom;
          const visibleHeight = () => clipBottom - owner.getBoundingClientRect().top;
          const ownerHeight = owner.getBoundingClientRect().height;
          const scrollY = window.scrollY;
          const banner = screen.getByTestId('banner-content').element();
          expect(owner.scrollWidth).toBeGreaterThan(owner.clientWidth);
          await expectClose(visibleHeight, 10);
          expect(rail?.hasAttribute('hidden')).toBe(true);
          await waitForSettled();

          banner.style.blockSize = '45px';
          await expectClose(visibleHeight, 85);
          const visibleRail = page.getByRole('region', { name: 'Subscription records' });
          await expect.element(visibleRail).toBeVisible();
          await expectClose(() => visibleRail.element().getBoundingClientRect().bottom, clipBottom);
          expect(visibleRail.element()).toBe(rail);
          expect(owner.getBoundingClientRect().height).toBe(ownerHeight);
          expect(clip.getBoundingClientRect().bottom).toBe(clipBottom);
          expect(window.scrollY).toBe(scrollY);
          expect(owner.scrollTop).toBe(0);

          banner.style.blockSize = '120px';
          await expect.poll(() => rail?.hasAttribute('hidden')).toBe(true);
        } finally {
          performanceSupport?.mockRestore();
        }
      }
    );

    it.each(renderers)(
      'synchronizes the %s scrollbar and fallback pin shadow when direction changes on an ancestor',
      async function inheritedRtl(renderer) {
        const supports = CSS.supports.bind(CSS);
        const support = vi.spyOn(CSS, 'supports').mockImplementation(function supportsWithoutScrollState(
          ...args: string[]
        ) {
          if (args[0] === 'container-type' && args[1] === 'scroll-state') return false;
          return args.length === 1 ? supports(args[0]) : supports(args[0], args[1]);
        });
        try {
          const screen = await render(
            <div data-testid="direction" dir="ltr" style={{ width: 400 }}>
              <TableSSRFixtureExample renderer={renderer} />
            </div>
          );
          const grid = page.getByRole('grid', { name: 'Subscription records' });
          const element = grid.element();
          const owner = getTableScrollport(element, renderer);
          const rail = page.getByRole('region', { name: 'Subscription records' });
          const hasInlineShadow = () => element.hasAttribute('data-scrolled-inline');
          await expect.element(rail).toBeVisible();
          owner.scrollLeft = 70;
          await expectClose(() => rail.element().scrollLeft, 70);
          await expect.poll(hasInlineShadow).toBe(true);

          for (const [direction, sign] of [
            ['rtl', -1],
            ['ltr', 1]
          ] as const) {
            screen.getByTestId('direction').element().setAttribute('dir', direction);
            await expect.poll(() => getComputedStyle(rail.element()).direction).toBe(direction);
            owner.scrollLeft = sign * 70;
            await expectClose(() => rail.element().scrollLeft, sign * 70);
            await expect.poll(hasInlineShadow).toBe(true);
            rail.element().scrollLeft = sign * 100;
            await expectClose(() => owner.scrollLeft, sign * 100);
            await expect.poll(hasInlineShadow).toBe(true);
            rail.element().scrollLeft = 0;
            await expectClose(() => owner.scrollLeft, 0);
            await expect.poll(hasInlineShadow).toBe(false);
            expect(grid.element()).toBe(element);
          }
        } finally {
          support.mockRestore();
        }
      }
    );

    it.each(renderers)(
      'keeps the %s scrollbar aligned in a transformed scrolling ancestor',
      async function transformedScroll(renderer) {
        const screen = await render(
          <div data-testid="outer" style={{ transform: 'translateZ(0)', overflow: 'auto', width: 420, height: 205 }}>
            <div style={{ height: 45 }} />
            <TableSSRFixtureExample renderer={renderer} />
            <div style={{ height: 450 }} />
          </div>
        );
        const outer = screen.getByTestId('outer').element();
        const grid = page.getByRole('grid', { name: 'Subscription records' });
        const owner = getTableScrollport(grid.element(), renderer);
        const rail = page.getByRole('region', { name: 'Subscription records' });
        await expect.element(rail).toBeVisible();
        outer.scrollTop = 100;
        await expectClose(() => outer.scrollTop, 100);
        const clipBottom = outer.getBoundingClientRect().top + outer.clientTop + outer.clientHeight;
        await expectClose(
          () => rail.element().getBoundingClientRect().bottom,
          Math.min(owner.getBoundingClientRect().bottom, clipBottom)
        );
      }
    );

    it.each(renderers)(
      'updates the %s scrollbar when an ancestor starts and stops clipping',
      async function clippingChanges(renderer) {
        const screen = await render(
          <div data-testid="clip" style={{ width: 270 }}>
            <div style={{ width: 400 }}>
              <TableSSRFixtureExample renderer={renderer} />
            </div>
          </div>
        );
        const clip = screen.getByTestId('clip').element();
        const grid = page.getByRole('grid', { name: 'Subscription records' });
        const owner = getTableScrollport(grid.element(), renderer);
        const rail = page.getByRole('region', { name: 'Subscription records' });
        await expect.element(rail).toBeVisible();
        const measure = () => rail.element().getBoundingClientRect().width;
        await expectClose(measure, owner.clientWidth);
        clip.style.overflow = 'clip';
        await expectClose(measure, clip.clientWidth);
        clip.style.overflow = 'visible';
        await expectClose(measure, owner.clientWidth);
      }
    );
  });

  describe('#Table in Modal', function modalTableTests() {
    it('scrolls to the last record and returns focus when the dialog closes', async function boundedModal() {
      await render(<ModalWithBoundedTableScrollExample />);
      const trigger = page.getByRole('button', { name: 'Review subscriptions' });
      await trigger.click();
      const dialog = page.getByRole('dialog', { name: 'Review subscriptions' });
      const grid = dialog.getByRole('grid', { name: 'Subscriptions pending renewal' });
      const owner = getTableScrollport(grid.element(), 'standard');
      await scrollToMeasuredEnd(owner);
      expect(owner.scrollTop).toBeGreaterThan(0);
      const last = grid.getByRole('rowheader', { name: 'Copper Finch' });
      expect(last.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(
        owner.getBoundingClientRect().bottom + 1
      );
      const done = dialog.getByRole('button', { name: 'Done' });
      await expect.element(done).toBeVisible();
      await done.click();
      await expect.element(dialog).not.toBeInTheDocument();
      await expect.element(trigger).toHaveFocus();
    });

    it.each(renderers)(
      'updates the %s scrollbar above a changing overlaid footer and leaves the last action usable',
      async function overlaidFooter(renderer) {
        const screen = await render(<OverlayFooterFixtureExample renderer={renderer} inset={56} />);
        await page.getByRole('button', { name: 'Review accounts' }).click();
        const dialog = page.getByRole('dialog', { name: 'Review accounts' });
        const grid = dialog.getByRole('grid', { name: 'Accounts' });
        const rail = dialog.getByRole('region', { name: 'Accounts' });
        const footer = dialog.getByRole('group', { name: 'Review actions' });
        const owner = getTableScrollport(grid.element(), renderer);
        await expect.element(rail).toBeVisible();
        const viewportHeight = owner.clientHeight;
        const originalScrollTop = owner.scrollTop;
        await expectClose(
          () => rail.element().getBoundingClientRect().bottom,
          footer.element().getBoundingClientRect().top
        );
        await screen.rerender(<OverlayFooterFixtureExample renderer={renderer} inset={96} />);
        await expectClose(() => footer.element().getBoundingClientRect().height, 96);
        await expectClose(
          () => rail.element().getBoundingClientRect().bottom,
          footer.element().getBoundingClientRect().top
        );
        expect(owner.clientHeight).toBe(viewportHeight);
        expect(owner.scrollTop).toBe(originalScrollTop);
        owner.scrollLeft = 100;
        await scrollToMeasuredEnd(owner);
        const last = grid.getByRole('button', { name: 'Open last account' });
        await expect.poll(() => canClickCenter(last.element())).toBe(true);
        await last.click();
        await expect.element(footer.getByRole('status')).toHaveTextContent('Last account opened');
        await footer.getByRole('button', { name: 'Done' }).click();
        await expect.element(dialog).not.toBeInTheDocument();
        await expect.element(page.getByRole('button', { name: 'Review accounts' })).toHaveFocus();
      }
    );
  });
});
