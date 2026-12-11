import { ChartLegendContext, DonutChartCenterContext } from '@godaddy/antares';
import assume from 'assume';
import { createRef, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { page, userEvent } from 'vitest/browser';
import { waitForSelector } from '#test/utils/wait-for-selector.ts';
import { DefaultExample as LegendExample } from '../../chart-legend/examples/default.tsx';
import { AccessibleGraphicExample } from '../examples/accessible-graphic.tsx';
import { AllSmallSlicesExample } from '../examples/all-small-slices.tsx';
import { CenterOverrideExample } from '../examples/center-override.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { DynamicDescriptionExample } from '../examples/dynamic-description.tsx';
import { FormatValueExample } from '../examples/format-value.tsx';
import { InteractiveCenterExample } from '../examples/interactive-center.tsx';
import { LegendLayoutExample } from '../examples/legend-layout.tsx';
import { RegionRefsExample } from '../examples/region-refs.tsx';
import { SingleSliceExample } from '../examples/single-slice.tsx';
import { SlotOrderExample } from '../examples/slot-order.tsx';
import { SmallSlicesExample } from '../examples/small-slices.tsx';
/**
 * Renders a donut example in a fixed box and waits for SVG arcs (ResizeObserver + layout).
 *
 * @param node - Example component
 * @param width - Container width in px
 * @param height - Container height in px
 */
async function renderDonutExample(node: ReactNode, width = 400, height = 400) {
  await page.viewport(width, height);
  const result = await render(<div style={{ width: `${width}px`, height: `${height}px` }}>{node}</div>);

  await waitForSelector(result.container, 'svg');
  await waitForSelector(result.container, 'svg path');

  return result;
}

async function hoverRingEdge(chart: Element) {
  const slice = chart.querySelector('path');
  const { left, top, width, height } = chart.getBoundingClientRect();
  const position = { x: width - 5, y: height / 2 };
  expect(document.elementFromPoint(left + position.x, top + position.y)).toBe(slice);
  await page.elementLocator(chart).hover({ position });
}

describe('@godaddy/antares', function antares() {
  describe('#DonutChart', function donutChartTests() {
    describe('#render', function renderTests() {
      it.each([
        { order: 'value first', Example: SingleSliceExample },
        { order: 'description first', Example: SlotOrderExample }
      ])('lays out a single slice and center labels ($order)', async function singleSlice({ Example }) {
        const { container, locator } = await renderDonutExample(<Example />);

        const svg = container.querySelector('svg') as SVGSVGElement;
        assume(svg).exists();
        assume(svg.getAttribute('role')).equals('img');
        assume(svg.getAttribute('aria-label')).equals('Donut chart with a single full ring');

        const paths = svg.querySelectorAll('path');
        assume(paths.length).equals(1);

        const value = locator.getByText('$1,000').element();
        const description = locator.getByText('Sub label').element();
        const valueBounds = value.getBoundingClientRect();
        const descriptionBounds = description.getBoundingClientRect();
        const ringBounds = svg.getBoundingClientRect();

        expect(valueBounds.left + valueBounds.width / 2).toBeCloseTo(ringBounds.left + ringBounds.width / 2, 1);
        expect(valueBounds.bottom).toBeLessThanOrEqual(descriptionBounds.top);
        expect((valueBounds.top + descriptionBounds.bottom) / 2).toBeCloseTo(ringBounds.top + ringBounds.height / 2, 0);
        expect(Number.parseFloat(getComputedStyle(value).fontSize)).toBeCloseTo(ringBounds.width * 0.1573, 1);
        expect(Number.parseFloat(getComputedStyle(description).fontSize)).toBeCloseTo(ringBounds.width * 0.0681, 1);
      });

      it('honors explicit text sizing and emphasis in the center slots', async function overrides() {
        const { locator } = await renderDonutExample(<CenterOverrideExample size="xs" emphasis="critical" />);

        for (const text of ['$1,000', 'Sub label']) {
          await expect.element(locator.getByText(text)).toHaveStyle({ fontSize: '12px', color: 'rgb(219, 24, 2)' });
        }
      });

      it('preserves external descriptions when the description slot changes', async function dynamicDescription() {
        const { locator } = await renderDonutExample(<DynamicDescriptionExample />);
        const chart = locator.getByRole('img', { name: 'Total sales' });
        const changeDescription = locator.getByRole('button', { name: 'Change description' });

        const slot = locator.getByText('Online sales.');
        await expect.element(slot).toHaveAttribute('id', 'sales-description');
        const describedBy = 'external-description sales-description';
        await expect.element(chart).toHaveAttribute('aria-describedby', describedBy);
        await expect.element(chart).toHaveAccessibleDescription('Updated daily. Online sales.');
        await userEvent.tab();
        await expect.element(changeDescription).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect.element(slot).toHaveAttribute('id', 'renamed-description');
        await expect.element(chart).toHaveAttribute('aria-describedby', 'external-description renamed-description');
        await expect.element(chart).toHaveAccessibleDescription('Updated daily. Online sales.');
        await changeDescription.click();
        await expect.element(chart).toHaveAttribute('aria-describedby', 'external-description');
        await expect.element(chart).toHaveAccessibleDescription('Updated daily.');
        await changeDescription.click();
        await expect.element(slot).toHaveAttribute('id', 'sales-description');
        await expect.element(chart).toHaveAttribute('aria-describedby', describedBy);
      });

      it('applies the accessible name, description, and details to the chart graphic', async function graphicAria() {
        const { locator } = await renderDonutExample(<AccessibleGraphicExample />);
        const chart = locator.getByRole('img', { name: 'Sales by channel' });

        await expect.element(chart).toHaveAccessibleDescription('Share of total sales.');
        await expect.element(chart).toHaveAttribute('aria-details', 'chart-details');
      });

      it('renders basic chart with central label and category names', async function basicChart() {
        const { container, locator } = await renderDonutExample(<DefaultExample />);

        const svg = container.querySelector('svg') as SVGSVGElement;
        assume(svg).exists();
        assume(svg.querySelectorAll('path').length).equals(5);
        assume(locator.getByText('100%').element()).exists();
      });
    });

    describe('#legend', function legendTests() {
      it('keeps the legend in place with consumer context overrides', async function legendLayout() {
        const centerRef = createRef<HTMLDivElement>();
        const legendRef = createRef<HTMLDivElement>();
        const { locator } = await renderDonutExample(
          <DonutChartCenterContext.Provider value={{ className: 'custom-center', ref: centerRef }}>
            <ChartLegendContext.Provider
              value={{ className: 'custom-legend', orientation: 'horizontal', ref: legendRef }}
            >
              <LegendLayoutExample />
            </ChartLegendContext.Provider>
          </DonutChartCenterContext.Provider>,
          600,
          900
        );
        const sideLegend = locator.getByRole('list', { name: 'Side legend' });
        const bottomLegend = locator.getByRole('list', { name: 'Bottom legend' });
        const sideChart = locator.getByRole('img', { name: 'Donut with legend beside it' });
        const bottomChart = locator.getByRole('img', { name: 'Donut with legend below' });

        await expect.element(bottomChart).toBeVisible();
        expect(sideLegend.element().closest('.custom-legend')).not.toBeNull();
        expect(locator.getByText('100%').all()[0].element().closest('.custom-center')).not.toBeNull();
        expect(centerRef.current?.classList.contains('custom-center')).toBe(true);
        expect(legendRef.current?.contains(bottomLegend.element())).toBe(true);
        expect(sideLegend.element().getBoundingClientRect().left).toBeGreaterThan(
          sideChart.element().getBoundingClientRect().right
        );
        expect(bottomLegend.element().getBoundingClientRect().top).toBeGreaterThan(
          bottomChart.element().getBoundingClientRect().bottom
        );

        const [firstItem, secondItem] = bottomLegend.getByRole('listitem').all();
        const first = firstItem.element().getBoundingClientRect();
        const second = secondItem.element().getBoundingClientRect();
        expect(first.top).toBeCloseTo(second.top, 0);
        expect(second.left).toBeGreaterThan(first.left);

        [sideLegend, bottomLegend].forEach(function assertLegendContent(legend) {
          const expectedItems = ['Product A', 'Product B', 'Product C', 'Product D'];
          const items = legend.getByRole('listitem').all();
          assume(items.length).equals(expectedItems.length);
          items.forEach(function assertItemContent(item) {
            assume(item.getByText(expectedItems.shift()!).element()).exists();
          });
        });
      });

      it('forwards refs to the center and legend roots', async function regionRefs() {
        const centerRef = createRef<HTMLDivElement>();
        const legendRef = createRef<HTMLDivElement>();
        const { locator } = await renderDonutExample(<RegionRefsExample centerRef={centerRef} legendRef={legendRef} />);

        expect(centerRef.current?.contains(locator.getByText('100%').element())).toBe(true);
        expect(legendRef.current?.contains(locator.getByRole('list', { name: 'Channel' }).element())).toBe(true);
      });

      it('places an inline-end legend to the left in right-to-left layouts', async function rtlLegendLayout() {
        const { locator } = await renderDonutExample(
          <div dir="rtl">
            <LegendLayoutExample />
          </div>
        );
        const legend = locator.getByRole('list', { name: 'Side legend' }).element();
        const chart = locator.getByRole('img', { name: 'Donut with legend beside it' }).element();

        expect(legend.getBoundingClientRect().right).toBeLessThan(chart.getBoundingClientRect().left);
      });

      it('matches legend swatches to slices when zero values are omitted from the ring', async function legendColors() {
        const { locator } = await renderDonutExample(
          <LegendLayoutExample
            data={[
              { name: 'No sales', value: 0 },
              { name: 'Sales', value: 100 }
            ]}
          />
        );
        const chart = locator.getByRole('img', { name: 'Donut with legend beside it' }).element();
        const legend = locator.getByRole('list', { name: 'Side legend' });
        const slices = chart.querySelectorAll('path');
        const swatches = legend.element().querySelectorAll<HTMLElement>('[style*="background-color"]');

        expect(slices).toHaveLength(1);
        expect(swatches).toHaveLength(2);
        expect(swatches[0].style.backgroundColor).not.toBe(swatches[1].style.backgroundColor);
        expect(slices[0].getAttribute('fill')).toBe(swatches[1].style.backgroundColor);
      });
    });

    describe('#tooltip', function tooltipTests() {
      it('opens a slice tooltip through empty space inside the center region', async function hoverThroughCenter() {
        const centerRef = createRef<HTMLDivElement>();
        const { locator } = await renderDonutExample(
          <DonutChartCenterContext.Provider value={{ ref: centerRef }}>
            <SingleSliceExample />
          </DonutChartCenterContext.Provider>
        );
        const slice = locator.getByRole('img').element().querySelector('path')!;
        const bounds = slice.getBoundingClientRect();
        const center = centerRef.current!.getBoundingClientRect();
        const position = { x: bounds.width / 2, y: 5 };
        const x = bounds.left + position.x;
        const y = bounds.top + position.y;

        expect(x).toBeGreaterThan(center.left);
        expect(x).toBeLessThan(center.right);
        expect(y).toBeGreaterThan(center.top);
        expect(y).toBeLessThan(center.bottom);
        expect(y).toBeLessThan(locator.getByText('$1,000').element().getBoundingClientRect().top);
        expect(document.elementFromPoint(x, y)).toBe(slice);
        await page.elementLocator(slice).hover({ position });
        await expect.element(page.getByRole('tooltip')).toHaveTextContent('Total100%100');
      });

      it('keeps the ring hoverable when formatted center text overlaps a slice', async function overlappingCenter() {
        const { locator } = await renderDonutExample(
          <CenterOverrideExample value="WWWWWWWWWWWWWW" formatted />,
          180,
          300
        );
        await hoverRingEdge(locator.getByRole('img').element());
        await expect.element(page.getByRole('tooltip')).toHaveTextContent('Total100%100');
      });

      it('keeps the full target of interactive center content clickable', async function interactiveCenter() {
        const onPress = vi.fn();
        const { locator } = await renderDonutExample(<InteractiveCenterExample onPress={onPress} />, 200, 200);
        const button = locator.getByRole('button', { name: 'View details' });
        const { width, height } = button.element().getBoundingClientRect();

        await button.click({ position: { x: width - 3, y: height / 2 } });
        expect(onPress).toHaveBeenCalledOnce();

        const editor = locator.getByRole('textbox', { name: 'Edit center note' });
        const ring = locator.getByRole('img').element().getBoundingClientRect();
        const editorBounds = editor.element().getBoundingClientRect();
        expect(editorBounds.left + editorBounds.width / 2).toBeCloseTo(ring.left + ring.width / 2, 0);
        expect(
          document.elementFromPoint(editorBounds.x + editorBounds.width / 2, editorBounds.y + editorBounds.height / 2)
        ).toBe(editor.element());
        await editor.click();
        await expect.element(editor).toHaveFocus();

        const slottedButton = locator.getByRole('button', { name: 'Open center note' });
        const buttonBounds = slottedButton.element().getBoundingClientRect();
        expect(
          document.elementFromPoint(buttonBounds.x + buttonBounds.width / 2, buttonBounds.y + buttonBounds.height / 2)
        ).toBe(slottedButton.element());
        await slottedButton.click();
        expect(onPress).toHaveBeenCalledTimes(2);
      });

      it('opens tooltip on slice hover and closes when the pointer moves into the ring hole', async function hoverAndLeave() {
        const { locator } = await renderDonutExample(<DefaultExample />);

        const chart = locator.getByRole('img');
        const slice = chart.element().querySelectorAll('path')[0];
        await page.elementLocator(slice).hover({ position: { x: 1, y: 1 } });

        const tooltip = page.getByRole('tooltip');

        assume(tooltip).exists();
        assume(tooltip.element().textContent).includes('Category A35%35');

        await chart.hover();
        await expect.element(tooltip).not.toBeInTheDocument();
      });

      it('keeps the hovered tooltip swatch in sync when slice colors change', async function updatesHoveredSwatch() {
        const sales = { id: 'sales', name: 'Sales', value: 100 };
        const zero = { id: 'zero', name: 'Zero', value: 0 };
        await page.viewport(400, 520);
        const { container, locator, rerender } = await render(<LegendExample data={[zero, sales]} />);
        await waitForSelector(container, 'svg path');
        const chart = locator.getByRole('img', { name: 'Sales by channel' });
        const slice = chart.element().querySelector('path')!;
        const enter = vi.fn();
        slice.addEventListener('pointerenter', enter);

        function salesSwatchColor(listName: string) {
          return page
            .getByRole('list', { name: listName })
            .getByText('Sales', { exact: true })
            .element()
            .closest('[role="listitem"]')
            ?.querySelector<HTMLElement>('[style*="background-color"]')?.style.backgroundColor;
        }

        await hoverRingEdge(chart.element());
        const tooltip = page.getByRole('tooltip');
        await expect.element(tooltip).toBeVisible();
        const originalFill = slice.getAttribute('fill');
        expect(salesSwatchColor('Channel')).toBe(originalFill);
        expect(salesSwatchColor('Tooltip data')).toBe(originalFill);

        await rerender(<LegendExample data={[sales]} />);

        expect(chart.element().querySelector('path')).toBe(slice);
        expect(enter).toHaveBeenCalledOnce();
        const updatedFill = slice.getAttribute('fill');
        expect(updatedFill).not.toBe(originalFill);
        expect(salesSwatchColor('Channel')).toBe(updatedFill);
        await expect.element(tooltip).toBeVisible();
        expect(salesSwatchColor('Tooltip data')).toBe(updatedFill);

        await rerender(<LegendExample data={[{ ...sales, name: 'Revenue' }]} />);
        await expect.element(tooltip).toBeVisible();
        expect(tooltip.element().textContent).toContain('Revenue');

        await rerender(<LegendExample data={[]} />);
        await expect.element(chart).not.toBeInTheDocument();
        await expect.element(tooltip).not.toBeInTheDocument();
        await page.getByText('Channel', { exact: true }).hover();
        await rerender(<LegendExample data={[sales]} />);
        await expect.element(chart).toBeVisible();
        await expect.element(tooltip).not.toBeInTheDocument();
      });

      it('closes the tooltip when another slice takes the hovered generated id', async function generatedIdShift() {
        const online = { name: 'Online', value: 60 };
        const store = { name: 'In store', value: 40 };
        await page.viewport(400, 520);
        const { container, locator, rerender } = await render(<LegendExample data={[online, store]} />);
        await waitForSelector(container, 'svg path');
        const chart = locator.getByRole('img', { name: 'Sales by channel' });
        const tooltip = page.getByRole('tooltip');

        async function hoverOnline() {
          await hoverRingEdge(chart.element());
          await expect.element(tooltip).toBeVisible();
          expect(tooltip.element().textContent).toContain('Online');
        }

        await hoverOnline();
        await rerender(<LegendExample data={[store, online]} />);
        await expect.element(tooltip).not.toBeInTheDocument();

        await page.getByText('Channel', { exact: true }).hover();
        await rerender(<LegendExample data={[online, store]} />);
        await hoverOnline();
        await rerender(<LegendExample data={[store]} />);
        await expect.element(tooltip).not.toBeInTheDocument();
      });

      it('shows formatValue output in tooltip for FormatValueExample', async function formatValueTooltip() {
        const { locator } = await renderDonutExample(<FormatValueExample />);

        const chart = locator.getByRole('img');
        const slice = chart.element().querySelectorAll('path')[0];
        await page.elementLocator(slice).hover({ position: { x: 1, y: 1 } });

        const tooltip = page.getByRole('tooltip');
        assume(tooltip).exists();
        const text = tooltip.element().textContent ?? '';
        assume(text).includes('Sales');
        assume(text).includes('$42.00');
      });
    });

    describe('#small-slices', function smallSlicesTests() {
      it('groups first contiguous small slices in one tooltip', async function firstCluster() {
        const { container } = await renderDonutExample(<SmallSlicesExample />);

        const paths = container.querySelectorAll('svg path');
        assume(paths.length).equals(8);

        const pathA = paths[1] as SVGPathElement;
        await page.elementLocator(pathA).hover({ position: { x: 5, y: 5 } });

        const tooltip = page.getByRole('tooltip');
        const text = tooltip.element().textContent;
        assume(text).includes('Slice A');
        assume(text).includes('Slice B');
        assume(text).includes('Slice C');

        const items = page.getByRole('listitem').all();
        assume(items.length).equals(3);
      });

      it('groups second cluster of small slices E–G in one tooltip', async function secondCluster() {
        const { container } = await renderDonutExample(<SmallSlicesExample />);

        const paths = container.querySelectorAll('svg path');
        const pathF = paths[6] as SVGPathElement;
        await page.elementLocator(pathF).hover({ position: { x: 5, y: 5 } });

        const tooltip = page.getByRole('tooltip');
        const text = tooltip.element().textContent;
        assume(text).includes('Slice E');
        assume(text).includes('Slice F');
        assume(text).includes('Slice G');

        const items = page.getByRole('listitem').all();
        assume(items.length).equals(3);
      });

      it('groups all small slices in one tooltip', async function allSmallSlices() {
        const { container } = await renderDonutExample(<AllSmallSlicesExample />);

        const paths = container.querySelectorAll('svg path');
        assume(paths.length).equals(20);

        const path = paths[0] as SVGPathElement;
        await page.elementLocator(path).hover({ position: { x: 15, y: 15 } });

        const items = page.getByRole('listitem').all();
        assume(items.length).equals(20);
        items.forEach(function assertRowShowsSliceName(item, i) {
          assume((item.element().textContent ?? '').includes(`Slice ${i}`)).is.true();
        });
      });
    });
  });
});
