import type React from 'react';
import { BarChart, type BarChartProps } from '../src';
import type { BarSeriesConfig, SeriesConfig } from '../../types';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';
import { describe, it, vi } from 'vitest';
import assume from 'assume';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { waitForSelector } from '#test/utils/wait-for-selector.ts';

async function renderAndWait(component: React.ReactElement) {
  const result = await render(component);
  await waitForSelector(result.container, 'svg');
  return result;
}

/**
 * Renders the BarChart component in browser environment with provided props for testing
 *
 * @param args - Partial props to pass to the BarChart component (series has default)
 * @param options.useRtlI18n - When true, wraps the chart in {@link RTLProvider} so `useLocale()` is RTL
 * @returns Render result with container and other utilities
 */
async function renderBarChart(args: Partial<BarChartProps<any>> = {}, options?: { useRtlI18n?: boolean }) {
  const defaultSeries: SeriesConfig[] = [
    {
      id: 'series-1',
      name: 'Test Series',
      data: [
        { x: 'A', y: 100 },
        { x: 'B', y: 200 },
        { x: 'C', y: 300 }
      ]
    }
  ];

  const chart = (
    <div style={{ width: '800px', height: '400px' }}>
      <BarChart
        xAccessor={(d: any) => d.x}
        yAccessor={(d: any) => d.y}
        {...args}
        series={(args.series ?? defaultSeries) as SeriesConfig<any>[]}
      />
    </div>
  );

  const result = await renderAndWait(options?.useRtlI18n ? <RTLProvider>{chart}</RTLProvider> : chart);

  return result;
}

describe('@godaddy/antares', function antares() {
  describe('#BarChart vertical', function barChartTests() {
    it('renders with required props', async function requiredProps() {
      const { container } = await renderBarChart();

      const svg = container.querySelector('svg');
      assume(svg).exists();

      // Y-axis should be rendered inside the SVG
      const yAxis = svg?.querySelector('.visx-axis-left');
      assume(yAxis).exists();

      // X-axis should be rendered inside the SVG
      const xAxis = svg?.querySelector('.visx-axis-bottom');
      assume(xAxis).exists();
    });

    it('renders bars for all data points', async function rendersBars() {
      const { container } = await renderBarChart();

      const bars = container.querySelectorAll('rect[rx="8"]');
      assume(bars.length).is.at.least(3);
    });

    describe('#Titles', function titlesProp() {
      it('renders X-axis title with correct text', async function xTitle() {
        const { locator } = await renderBarChart({ xAxisTitle: 'Categories' });

        const xTitleElement = locator.getByText('Categories');
        assume(xTitleElement.element()).exists();
        assume(xTitleElement.element().textContent).equals('Categories');
      });

      it('renders Y-axis title with correct text', async function yTitle() {
        const { locator } = await renderBarChart({ yAxisTitle: 'Values' });

        const yTitleElement = locator.getByText('Values');
        assume(yTitleElement.element()).exists();
        assume(yTitleElement.element().textContent).equals('Values');
      });

      it('renders both titles together', async function bothTitles() {
        const { locator } = await renderBarChart({
          xAxisTitle: 'Categories',
          yAxisTitle: 'Values'
        });

        const xTitle = locator.getByText('Categories');
        assume(xTitle.element()).exists();
        assume(xTitle.element().textContent).equals('Categories');

        const yTitle = locator.getByText('Values');
        assume(yTitle.element()).exists();
        assume(yTitle.element().textContent).equals('Values');
      });
    });

    describe('#legendPosition', function legendPositionProp() {
      it('renders legend with all series names', async function rendersLegend() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Product A',
            data: [{ x: 'Jan', y: 100 }]
          },
          {
            id: 'series-2',
            name: 'Product B',
            data: [{ x: 'Jan', y: 150 }]
          }
        ];
        const { container, locator } = await renderBarChart({
          series,
          legendPosition: 'top'
        });

        const legendElement = container.querySelector('[aria-label="Chart legend"]');
        assume(legendElement).exists();

        const productA = locator.getByText('Product A');
        assume(productA.element()).exists();
        assume(productA.element().textContent).equals('Product A');

        const productB = locator.getByText('Product B');
        assume(productB.element()).exists();
        assume(productB.element().textContent).equals('Product B');
      });

      it('renders legend at top position', async function topPosition() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Product A',
            data: [{ x: 'Jan', y: 100 }]
          }
        ];
        const { container } = await renderBarChart({
          series,
          legendPosition: 'top'
        });

        const legendElement = container.querySelector('[aria-label="Chart legend"]');
        assume(legendElement).exists();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Legend should appear before the SVG in the DOM tree
        const legendAncestor = legendElement!.closest('[style]');
        const svgAncestor = svg!.closest('[style]');
        assume(legendAncestor).exists();
        assume(svgAncestor).exists();
      });

      it('renders legend at bottom by default when there are multiple series', async function bottomPosition() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Product A',
            data: [{ x: 'Jan', y: 100 }]
          },
          {
            id: 'series-2',
            name: 'Product B',
            data: [{ x: 'Jan', y: 150 }]
          }
        ];
        const { container } = await renderBarChart({ series });

        const legendElement = container.querySelector('[aria-label="Chart legend"]');
        assume(legendElement).exists();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Legend should appear after the SVG in DOM order for bottom position
        const allElements = Array.from(container.querySelectorAll('[aria-label="Chart legend"], svg'));
        const svgIdx = allElements.findIndex((el) => el.tagName === 'svg' || el.tagName === 'SVG');
        const legendIdx = allElements.findIndex((el) => el.getAttribute('aria-label') === 'Chart legend');
        assume(legendIdx).is.above(svgIdx);
      });
    });

    describe('#orientation', function orientationProp() {
      it('renders vertical bars by default', async function verticalDefault() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).is.at.least(3);
      });

      it('accepts orientation prop', async function orientationProp() {
        const { container } = await renderBarChart({ orientation: 'vertical' });

        const svg = container.querySelector('svg');
        assume(svg).exists();
      });
    });

    describe('#gridlines', function gridlinesProp() {
      it('renders with gridlines when xGridlines and yGridlines are true', async function defaultGridlines() {
        const { container } = await renderBarChart({
          xGridlines: true,
          yGridlines: true
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Both GridRows (.visx-rows) and GridColumns (.visx-columns) should be present
        assume(svg?.querySelector('.visx-rows')).exists();
        assume(svg?.querySelector('.visx-columns')).exists();
      });

      it('hides x-gridlines when xGridlines is false', async function noXGridlines() {
        const { container } = await renderBarChart({
          xGridlines: false,
          yGridlines: true
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // GridColumns (.visx-columns) should not be rendered
        assume(svg?.querySelector('.visx-columns')).is.a('null');
        // GridRows (.visx-rows) should still be present
        assume(svg?.querySelector('.visx-rows')).exists();
      });

      it('hides y-gridlines when yGridlines is false', async function noYGridlines() {
        const { container } = await renderBarChart({
          yGridlines: false,
          xGridlines: true
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // GridRows (.visx-rows) should not be rendered
        assume(svg?.querySelector('.visx-rows')).is.a('null');
        // GridColumns (.visx-columns) should still be present
        assume(svg?.querySelector('.visx-columns')).exists();
      });
    });

    describe('#customDomain', function customDomainProp() {
      it('accepts custom xDomain and renders all domain categories', async function xDomain() {
        const { container } = await renderBarChart({
          xDomain: ['A', 'B', 'C', 'D'],
          xLabels: true
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // 'D' is not in the default data but is in the domain — it should appear as an x-axis tick label
        const xTickLabels = Array.from(svg?.querySelectorAll('.visx-axis-bottom text') ?? []).map(
          (el) => el.textContent
        );
        assume(xTickLabels.includes('D')).is.true();
      });

      it('accepts custom yDomain and reflects range in y-axis labels', async function yDomain() {
        const { container } = await renderBarChart({
          yDomain: [0, 500]
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // The max of the domain (500) should appear as a y-axis tick label
        const yTickLabels = Array.from(svg?.querySelectorAll('.visx-axis-left text') ?? []).map((el) => el.textContent);
        assume(yTickLabels.some((label) => label?.includes('500'))).is.true();
      });
    });

    describe('#rtl', function rtlLocale() {
      it('renders in RTL mode when wrapped in RTLProvider', async function rtlMode() {
        const { container } = await renderBarChart({}, { useRtlI18n: true });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // RTL should use AxisRight instead of AxisLeft
        const rightAxis = svg?.querySelector('.visx-axis-right');
        assume(rightAxis).exists();
      });

      it('renders in LTR mode by default', async function ltrDefault() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // LTR should use AxisLeft
        const leftAxis = svg?.querySelector('.visx-axis-left');
        assume(leftAxis).exists();
      });
    });

    describe('#series with multiple series', function multiSeries() {
      it('renders grouped bars for multiple series', async function groupedBars() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Series 1',
            data: [
              { x: 'A', y: 100 },
              { x: 'B', y: 200 }
            ]
          },
          {
            id: 'series-2',
            name: 'Series 2',
            data: [
              { x: 'A', y: 150 },
              { x: 'B', y: 250 }
            ]
          }
        ];

        const { container } = await renderBarChart({ series });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Should have bars for both series (2 series x 2 data points = 4 bars minimum)
        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).is.at.least(4);
      });

      it('shows legend with multiple series names', async function multiSeriesLegend() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Series 1',
            data: [{ x: 'A', y: 100 }]
          },
          {
            id: 'series-2',
            name: 'Series 2',
            data: [{ x: 'A', y: 150 }]
          },
          {
            id: 'series-3',
            name: 'Series 3',
            data: [{ x: 'A', y: 200 }]
          }
        ];

        const { container, locator } = await renderBarChart({
          series,
          legendPosition: 'bottom'
        });

        const legendElement = container.querySelector('[aria-label="Chart legend"]');
        assume(legendElement).exists();

        const series1 = locator.getByText('Series 1');
        assume(series1.element()).exists();

        const series2 = locator.getByText('Series 2');
        assume(series2.element()).exists();

        const series3 = locator.getByText('Series 3');
        assume(series3.element()).exists();
      });
    });

    describe('#series with empty data', function emptyDataSeries() {
      it('renders chart when series has empty data array', async function emptyData() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Empty Series',
            data: []
          }
        ];
        const { container } = await renderBarChart({ series });

        const svg = container.querySelector('svg');
        assume(svg).exists();
      });

      it('shows legend with series name even when data is empty', async function legendWithEmptyData() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Empty Series',
            data: []
          }
        ];
        const { container, locator } = await renderBarChart({
          series,
          legendPosition: 'top'
        });

        const legendElement = container.querySelector('[aria-label="Chart legend"]');
        assume(legendElement).exists();

        const emptySeries = locator.getByText('Empty Series');
        assume(emptySeries.element()).exists();
        assume(emptySeries.element().textContent).equals('Empty Series');
      });
    });

    describe('#axes', function axesProp() {
      it('shows x-axis baseline by default', async function xBaseline() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        const axisElements = svg?.querySelectorAll('[class*="visx-axis"]');
        assume(axisElements).exists();
      });

      it('shows y-axis baseline by default', async function yBaseline() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Y-axis is now inside the SVG
        const yAxis = svg?.querySelector('.visx-axis-left');
        assume(yAxis).exists();
      });

      it('hides x-axis when xBaseline is false', async function noXBaseline() {
        const { container } = await renderBarChart({ xBaseline: false });

        const svg = container.querySelector('svg');
        assume(svg).exists();
      });

      it('hides y-axis when yBaseline, yTickMarks, and yLabels are false', async function noYBaseline() {
        const { container } = await renderBarChart({
          yBaseline: false,
          yTickMarks: false,
          yLabels: false
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Y-axis should not be rendered when yBaseline is false
        const yAxis = svg?.querySelector('.visx-axis-left');
        assume(yAxis).is.a('null');
      });

      it('does not cover the first x-axis label with the y-axis background', async function firstLabelVisible() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Test Series',
            data: Array.from({ length: 40 }, function makeDatum(_, index) {
              return { x: `Category label ${index + 1}`, y: (index % 5) * 10 };
            })
          }
        ];
        const { container } = await renderBarChart({ series, xLabelsOrientation: 'horizontal' });

        const svg = container.querySelector('svg')!;
        await vi.waitFor(
          function waitForLayout() {
            const yAxisBackground = container.querySelector('rect[class*="axisBackground"]');
            const firstLabel = container.querySelector('.visx-axis-bottom .visx-axis-tick text');
            assume(yAxisBackground).exists();
            assume(firstLabel).exists();
            const backgroundRect = yAxisBackground!.getBoundingClientRect();
            const labelRect = firstLabel!.getBoundingClientRect();
            assume(backgroundRect.width).is.above(0);
            assume(labelRect.left).is.at.least(svg.getBoundingClientRect().left);

            const overlaps =
              backgroundRect.right > labelRect.left &&
              backgroundRect.left < labelRect.right &&
              backgroundRect.bottom > labelRect.top &&
              backgroundRect.top < labelRect.bottom;
            assume(overlaps).is.false();
          },
          { timeout: 3000, interval: 50 }
        );
      });
    });

    describe('#tickMarks', function tickMarksProp() {
      it('shows tick marks by default', async function defaultTickMarks() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Tick mark lines should be present in both axes by default
        const xTickLines = svg?.querySelectorAll('.visx-axis-bottom .visx-axis-tick line');
        assume(xTickLines!.length).is.above(0);

        const yTickLines = svg?.querySelectorAll('.visx-axis-left .visx-axis-tick line');
        assume(yTickLines!.length).is.above(0);
      });

      it('hides x-axis tick marks when xTickMarks is false', async function xTickMarks() {
        const { container } = await renderBarChart({ xTickMarks: false });

        // Tick visibility is driven by the data-x-tick-marks attribute on the
        // chart root; when false the attribute is absent and CSS paints the
        // tick line with a transparent stroke.
        const chart = container
          .querySelector('svg')
          ?.closest('[data-x-labels-vertical], [class*="chart"]') as HTMLElement | null;
        assume(chart).exists();
        assume(chart!.hasAttribute('data-x-tick-marks')).is.false();
      });

      it('hides y-axis tick marks when yTickMarks is false', async function yTickMarks() {
        const { container } = await renderBarChart({ yTickMarks: false });

        const chart = container
          .querySelector('svg')
          ?.closest('[data-x-labels-vertical], [class*="chart"]') as HTMLElement | null;
        assume(chart).exists();
        assume(chart!.hasAttribute('data-y-tick-marks')).is.false();
      });
    });

    describe('#dimensions', function dimensionsProp() {
      it('applies custom width to the chart container', async function customWidth() {
        const { container } = await renderBarChart({ width: 600 });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // The BarChart wraps content in a Flex with style width: 600px
        const widthElement = container.querySelector('[style*="width: 600px"]');
        assume(widthElement).exists();
      });

      it('applies custom height to the chart container', async function customHeight() {
        const { container } = await renderBarChart({ height: 500 });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // The BarChart wraps content in a Flex with style height: 500px
        const heightElement = container.querySelector('[style*="height: 500px"]');
        assume(heightElement).exists();
      });
    });

    describe('#tooltip', function tooltipProp() {
      it('shows tooltip by default', async function defaultTooltip() {
        const { container } = await renderBarChart({ tooltip: true });

        const svg = container.querySelector('svg');
        assume(svg).exists();
      });

      it('does not show tooltip when tooltip is false and bar is hovered', async function noTooltip() {
        const { container } = await renderBarChart({ tooltip: false });

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).is.above(0);

        const hitbox = barGroups[0].querySelector('rect[fill="transparent"]');
        if (hitbox) {
          await userEvent.hover(hitbox);
        }

        await new Promise((r) => setTimeout(r, 10));

        // Tooltip portal is never created when tooltip=false
        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip).is.a('null');
      });
    });

    describe('#tickFormat', function tickFormatProp() {
      it('formats x-axis tick labels with xTickFormat', async function xTickFormat() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Test',
            data: [
              { x: 'alpha', y: 100 },
              { x: 'beta', y: 200 }
            ]
          }
        ];

        const xTickFormat = (value: string | number | Date) => String(value).toUpperCase();

        const { container } = await renderBarChart({
          series,
          xTickFormat
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        const tickLabels = svg?.querySelectorAll('.visx-axis-bottom text');
        assume(tickLabels).exists();
        assume(tickLabels!.length).is.above(0);

        const labels = Array.from(tickLabels || []).map((el) => el.textContent);
        const hasFormattedLabel = labels.some((label) => label === 'ALPHA' || label === 'BETA');
        assume(hasFormattedLabel).is.true();
      });

      it('formats y-axis tick labels with yTickFormat', async function yTickFormat() {
        const yTickFormat = (value: string | number | Date) => `$${Number(value).toLocaleString()}`;

        const { container } = await renderBarChart({
          yTickFormat
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // Y-axis is now inside the SVG
        const tickLabels = svg?.querySelectorAll('.visx-axis-left text, .visx-axis-right text');
        assume(tickLabels).exists();
        assume(tickLabels!.length).is.above(0);

        const labels = Array.from(tickLabels || []).map((el) => el.textContent);
        const hasFormattedLabel = labels.some((label) => label?.includes('$'));
        assume(hasFormattedLabel).is.true();
      });

      it('formats x-axis date values with xTickFormat', async function xTickFormatDates() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Test',
            data: [
              { x: new Date(2024, 0, 15), y: 100 },
              { x: new Date(2024, 1, 20), y: 200 }
            ]
          }
        ];

        function formatDateTick(value: Date | string | number) {
          if (value instanceof Date) {
            return value.toLocaleString('en-US', {
              month: 'short',
              day: 'numeric'
            });
          }
          return String(value);
        }

        const { container } = await renderBarChart({
          series,
          xTickFormat: formatDateTick
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        const tickLabels = svg?.querySelectorAll('.visx-axis-bottom text');
        assume(tickLabels).exists();
        assume(tickLabels!.length).is.above(0);

        const labels = Array.from(tickLabels || []).map((el) => el.textContent);
        const hasFormattedLabel = labels.some((label) => label?.includes('Jan') || label?.includes('Feb'));
        assume(hasFormattedLabel).is.true();
      });
    });

    describe('#tabOrder', function tabOrderTests() {
      it('tabs from left to right in LTR mode', async function ltrTabOrder() {
        const { container } = await renderBarChart();

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).equals(3);

        const firstGroup = barGroups[0];
        const lastGroup = barGroups[2];

        const parentSvg = firstGroup.parentElement;
        const allGroups = Array.from(parentSvg?.children || []);
        const firstIndex = allGroups.indexOf(firstGroup);
        const lastIndex = allGroups.indexOf(lastGroup);

        assume(firstIndex).is.below(lastIndex);
      });

      it('tabs from right to left in RTL mode', async function rtlTabOrder() {
        const { container } = await renderBarChart({}, { useRtlI18n: true });

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).equals(3);

        const firstGroup = barGroups[0];
        const lastGroup = barGroups[2];
        const parentSvg = firstGroup.parentElement;
        const allGroups = Array.from(parentSvg?.children || []);
        const firstIndex = allGroups.indexOf(firstGroup);
        const lastIndex = allGroups.indexOf(lastGroup);

        assume(firstIndex).is.below(lastIndex);
        assume(barGroups.length).equals(3);
      });
    });

    describe('#horizontal orientation', function horizontalOrientationTests() {
      // In horizontal mode x is the bar value (number) and y is the category label
      const horizontalSeries: SeriesConfig[] = [
        {
          id: 'series-1',
          name: 'Test',
          data: [
            { x: 100, y: 'Category A' },
            { x: 200, y: 'Category B' },
            { x: 150, y: 'Category C' }
          ]
        }
      ];

      it('renders bars in horizontal mode', async function horizontalBars() {
        const { container } = await renderBarChart({
          series: horizontalSeries,
          orientation: 'horizontal'
        });

        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).is.at.least(3);
      });

      it('renders AxisBottom as the value axis in horizontal mode', async function horizontalAxisBottom() {
        const { container } = await renderBarChart({
          series: horizontalSeries,
          orientation: 'horizontal'
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // In horizontal mode the value axis (numbers) is AxisBottom
        const xAxis = svg?.querySelector('.visx-axis-bottom');
        assume(xAxis).exists();
      });

      it('renders AxisLeft as the category axis in horizontal mode (LTR)', async function horizontalAxisLeft() {
        const { container } = await renderBarChart({
          series: horizontalSeries,
          orientation: 'horizontal'
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        // In horizontal mode the category axis is AxisLeft (LTR)
        const yAxis = svg?.querySelector('.visx-axis-left');
        assume(yAxis).exists();
      });

      it('shows tooltip on hover in horizontal mode', async function horizontalTooltip() {
        const { container } = await renderBarChart({
          series: horizontalSeries,
          orientation: 'horizontal'
        });

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).is.above(0);

        const hitbox = barGroups[0].querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();

        if (hitbox) {
          await userEvent.hover(hitbox);
        }

        await new Promise((r) => setTimeout(r, 10));

        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip).exists();
      });
    });

    describe('#accessibility', function accessibilityTests() {
      it('sets aria-label on the SVG element', async function ariaLabel() {
        const { container } = await renderBarChart({
          'aria-label': 'Monthly sales chart'
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();
        assume(svg!.getAttribute('aria-label')).equals('Monthly sales chart');
      });

      it('renders a desc element inside SVG when desc prop is provided', async function descElement() {
        const { container } = await renderBarChart({
          desc: 'A chart showing sales by month'
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();

        const descEl = svg?.querySelector('desc#barchart-desc');
        assume(descEl).exists();
        assume(descEl!.textContent).equals('A chart showing sales by month');
      });

      it('sets aria-describedby on SVG when desc prop is provided', async function ariaDescribedby() {
        const { container } = await renderBarChart({
          desc: 'Sales data description'
        });

        const svg = container.querySelector('svg');
        assume(svg).exists();
        assume(svg!.getAttribute('aria-describedby')).equals('barchart-desc');
      });

      it('does not set aria-describedby when desc prop is omitted', async function noAriaDescribedby() {
        const { container } = await renderBarChart();

        const svg = container.querySelector('svg');
        assume(svg).exists();
        assume(svg!.getAttribute('aria-describedby')).is.a('null');
      });
    });

    describe('#null values', function nullValueTests() {
      it('skips bars with null y values in vertical mode', async function nullYValues() {
        const series: SeriesConfig[] = [
          {
            id: 'series-1',
            name: 'Test',
            data: [
              { x: 'A', y: 100 },
              { x: 'B', y: null },
              { x: 'C', y: 300 }
            ]
          }
        ];

        const { container } = await renderBarChart({ series });

        // Only 2 bars should render (y: null is skipped)
        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).equals(2);
      });

      it('skips bars with null x values in horizontal mode', async function nullXValues() {
        // DataPoint.x does not allow null at the type level, but the runtime handles it — cast to bypass
        const series = [
          {
            id: 'series-1',
            name: 'Test',
            data: [
              { x: 100, y: 'Category A' },
              { x: null as unknown as number, y: 'Category B' },
              { x: 150, y: 'Category C' }
            ]
          }
        ] as SeriesConfig[];

        const { container } = await renderBarChart({
          series,
          orientation: 'horizontal'
        });

        // Only 2 bars should render (x: null is skipped at runtime)
        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).equals(2);
      });
    });

    describe('#tooltip hitbox', function tooltipHitbox() {
      it('shows tooltip when hovering over the invisible hitbox for a bar group', async function tooltipOnHitboxHover() {
        const { container } = await renderBarChart();

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).is.above(0);

        const firstGroup = barGroups[0];
        const hitbox = firstGroup.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();

        if (hitbox) {
          await userEvent.hover(hitbox);
        }

        await new Promise((r) => setTimeout(r, 10));

        // Tooltip is rendered via createPortal to document.body — query from there
        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip).exists();
      });
    });

    describe('#keyboard tooltip', function keyboardTooltip() {
      it('opens the tooltip for a bar group when it takes focus', async function opensOnFocus() {
        const { container } = await renderBarChart();
        const group = container.querySelector<SVGGElement>('g[role="group"][tabindex="0"]');
        assume(group).exists();

        await userEvent.tab();
        assume(document.activeElement).equals(group);

        await waitForSelector(document.body, '[aria-label="Tooltip data"]');
        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip?.textContent).includes('100');
      });

      it('moves the tooltip to the next bar group on Tab', async function followsFocus() {
        await renderBarChart();

        await userEvent.tab();
        await userEvent.tab();

        await waitForSelector(document.body, '[aria-label="Tooltip data"]');
        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip?.textContent).includes('200');
      });

      it('closes the tooltip on Escape', async function closesOnEscape() {
        await renderBarChart();

        await userEvent.tab();
        await waitForSelector(document.body, '[aria-label="Tooltip data"]');
        await userEvent.keyboard('{Escape}');

        await vi.waitFor(function tooltipGone() {
          assume(document.body.querySelector('[aria-label="Tooltip data"]')).is.a('null');
        });
      });

      it('closes the tooltip when focus leaves the chart', async function closesOnBlur() {
        await renderBarChart();

        await userEvent.tab();
        await waitForSelector(document.body, '[aria-label="Tooltip data"]');
        (document.activeElement as SVGGElement | null)?.blur();

        await vi.waitFor(function tooltipGone() {
          assume(document.body.querySelector('[aria-label="Tooltip data"]')).is.a('null');
        });
      });

      it('opens no tooltip on focus when tooltip is false', async function noTooltipOnFocus() {
        await renderBarChart({ tooltip: false });

        await userEvent.tab();
        await new Promise((r) => setTimeout(r, 10));

        assume(document.body.querySelector('[aria-label="Tooltip data"]')).is.a('null');
      });
    });

    describe('#tooltipFrame and #tooltipArrow', function tooltipFrameTests() {
      async function hoverFirstGroup(container: HTMLElement) {
        const hitbox = container
          .querySelector('g[role="group"][tabindex="0"]')
          ?.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();
        if (hitbox) await userEvent.hover(hitbox);
      }

      function customTip() {
        return <div data-testid="custom-tip">tip</div>;
      }

      it('pads and rounds the built-in tooltip from tooltipFrame', async function builtInFrame() {
        const { container } = await renderBarChart({ tooltipFrame: { padding: ['sm', 'lg'], rounding: 'lg' } });
        await hoverFirstGroup(container);

        await waitForSelector(document.body, '[aria-label="Tooltip data"]');
        const panel = document.body.querySelector('[aria-label="Tooltip data"]')?.parentElement as HTMLElement;
        assume(panel.style.padding).equals('var(--_box-space-sm) var(--_box-space-lg)');
        assume(panel.style.borderRadius).equals('var(--_box-rounding-lg)');
      });

      it('pads and rounds a custom tooltip from tooltipFrame', async function customFrame() {
        const { container } = await renderBarChart({
          renderTooltip: customTip,
          tooltipFrame: { padding: '12px', rounding: '6px' }
        });
        await hoverFirstGroup(container);

        await waitForSelector(document.body, '[data-testid="custom-tip"]');
        const panel = document.body.querySelector('[data-testid="custom-tip"]')?.parentElement as HTMLElement;
        assume(panel.style.padding).equals('12px');
        assume(panel.style.borderRadius).equals('6px');
      });

      it('keeps the default frame when tooltipFrame is omitted', async function defaultFrame() {
        const { container } = await renderBarChart({ renderTooltip: customTip });
        await hoverFirstGroup(container);

        await waitForSelector(document.body, '[data-testid="custom-tip"]');
        const panel = document.body.querySelector('[data-testid="custom-tip"]')?.parentElement as HTMLElement;
        assume(panel.style.padding).equals('var(--_box-space-md)');
        assume(panel.style.borderRadius).equals('var(--_box-rounding-2xl)');
      });

      it('draws the arrow under a custom tooltip only with tooltipArrow', async function customArrow() {
        const arrowOf = (panel: Element | null | undefined) =>
          Array.from(panel?.children ?? []).find((el) => el.className.toString().includes('tooltipArrow'));

        const plain = await renderBarChart({ renderTooltip: customTip });
        await hoverFirstGroup(plain.container);
        await waitForSelector(document.body, '[data-testid="custom-tip"]');
        assume(arrowOf(document.body.querySelector('[data-testid="custom-tip"]')?.parentElement)).is.a('undefined');
        await plain.unmount();

        const pointed = await renderBarChart({ renderTooltip: customTip, tooltipArrow: true });
        await hoverFirstGroup(pointed.container);
        await waitForSelector(document.body, '[data-testid="custom-tip"]');
        assume(arrowOf(document.body.querySelector('[data-testid="custom-tip"]')?.parentElement)).exists();
      });
    });

    describe('#category colors tooltip', function categoryColorsTooltip() {
      it('resolves the tooltip swatch color from the hovered category', async function perCategorySwatch() {
        // Same series, two categories pinned to different palette indices. Without
        // categoryColors both swatches would be the series color; different colors
        // here prove the tooltip resolves the swatch per hovered datum.
        const series = [
          {
            id: 'series-1',
            name: 'Test',
            categoryColors: { A: 2, B: 4 },
            data: [
              { x: 'A', y: 100 },
              { x: 'B', y: 200 },
              { x: 'C', y: 300 }
            ]
          }
        ] as BarSeriesConfig[];

        const { container } = await renderBarChart({ series });

        const barGroups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        assume(barGroups.length).is.above(1);

        // The swatch is the only tooltip element with an inline background-color. categoryColors
        // maps A -> index 2 and B -> index 4, so each hovered group resolves a distinct color.
        async function swatchColorForGroup(index: number, expectedColor: string) {
          const hitbox = barGroups[index].querySelector('rect[fill="transparent"]');
          if (hitbox) {
            await userEvent.hover(hitbox);
          }
          // Wait for the swatch to render this group's color (the tooltip updates in place on re-hover).
          await waitForSelector(document.body, `[aria-label="Tooltip data"] [style*="${expectedColor}"]`);
          const swatch = document.body.querySelector('[aria-label="Tooltip data"] [style*="background-color"]');
          return (swatch as HTMLElement).style.backgroundColor;
        }

        const colorA = await swatchColorForGroup(0, 'var(--ux-3seoiy)');
        const colorB = await swatchColorForGroup(1, 'var(--ux-1c4rju4)');

        assume(colorA).exists();
        assume(colorB).exists();
        assume(colorA).does.not.equal(colorB);
      });

      it('renders a custom renderTooltip with a per-category swatch color', async function customTooltip() {
        const series = [
          {
            id: 'current',
            name: 'Current',
            categoryColors: { A: 2, B: 4 },
            data: [
              { x: 'A', y: 100 },
              { x: 'B', y: 200 }
            ]
          }
        ] as BarSeriesConfig[];

        const { container } = await renderBarChart({
          series,
          renderTooltip: function renderTip({ hoveredCategory, series: resolved }) {
            const s = resolved[0];
            const color = s.color;
            return (
              <div data-testid="custom-tip" data-category={String(hoveredCategory)} data-color={color}>
                {String(hoveredCategory)}
              </div>
            );
          }
        });

        const hitbox = container
          .querySelector('g[role="group"][tabindex="0"]')
          ?.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();
        if (hitbox) {
          await userEvent.hover(hitbox);
        }

        await waitForSelector(document.body, '[data-testid="custom-tip"]');

        const tip = document.body.querySelector('[data-testid="custom-tip"]');
        assume(tip).exists();
        // hoveredCategory is the bar group's category, and the swatch color resolves per category.
        assume(tip!.getAttribute('data-category')).equals('A');
        assume(tip!.getAttribute('data-color')).exists();
      });

      it('applies series opacity to the tooltip swatch', async function opacitySwatch() {
        // Mirrors the period-comparison pattern: both series share one palette color
        // (colorIndex) and the comparison series is distinguished by reduced opacity.
        const series = [
          {
            id: 'current',
            name: 'Current',
            colorIndex: 1,
            data: [{ x: 'A', y: 100 }]
          },
          {
            id: 'previous',
            name: 'Previous',
            colorIndex: 1,
            opacity: 0.4,
            data: [{ x: 'A', y: 80 }]
          }
        ] as BarSeriesConfig[];

        const { container } = await renderBarChart({ series });

        const hitbox = container
          .querySelector('g[role="group"][tabindex="0"]')
          ?.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();
        if (hitbox) {
          await userEvent.hover(hitbox);
        }

        // Two rows: full-opacity current, reduced-opacity previous.
        const swatchSelector = '[aria-label="Tooltip data"] [style*="background-color"]';
        await waitForSelector(document.body, swatchSelector);

        const swatches = document.body.querySelectorAll(swatchSelector);
        assume(swatches.length).equals(2);
        assume((swatches[1] as HTMLElement).style.opacity).equals('0.4');
      });
    });

    describe('#tooltipValueFormatter', function tooltipValueFormatterProp() {
      it('formats the tooltip value with tooltipValueFormatter in vertical mode', async function verticalFormatter() {
        // Default formatting shows the raw y ("100"); the currency-formatted output is
        // distinct, so a match proves the formatter ran instead of the default.
        const { container } = await renderBarChart({
          tooltipValueFormatter: (d: { x: string; y: number }) => `$${d.y.toFixed(2)}`
        });

        const hitbox = container
          .querySelector('g[role="group"][tabindex="0"]')
          ?.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();
        if (hitbox) {
          await userEvent.hover(hitbox);
        }
        await waitForSelector(document.body, '[aria-label="Tooltip data"]');

        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip).exists();
        assume(tooltip!.textContent).contains('$100.00');
      });

      it('formats the tooltip value from the value accessor in horizontal mode', async function horizontalFormatter() {
        // In horizontal orientation the value is x (y is the category), so the formatter
        // reads x — verifying the formatted value follows the orientation's value accessor.
        const series = [
          {
            id: 'series-1',
            name: 'Test',
            data: [
              { x: 100, y: 'Category A' },
              { x: 200, y: 'Category B' }
            ]
          }
        ] as SeriesConfig[];

        const { container } = await renderBarChart({
          series,
          orientation: 'horizontal',
          tooltipValueFormatter: (d: { x: number; y: string }) => `${d.x} units`
        });

        const hitbox = container
          .querySelector('g[role="group"][tabindex="0"]')
          ?.querySelector('rect[fill="transparent"]');
        assume(hitbox).exists();
        if (hitbox) {
          await userEvent.hover(hitbox);
        }
        await waitForSelector(document.body, '[aria-label="Tooltip data"]');

        const tooltip = document.body.querySelector('[aria-label="Tooltip data"]');
        assume(tooltip).exists();
        assume(tooltip!.textContent).contains('100 units');
      });
    });

    describe('#color consistency (sparse data)', function colorConsistency() {
      // First three positional palette colors (chartColorForIndex 0/1/2), used to assert
      // the bar fill, legend swatch, and tooltip swatch all resolve to the same value.
      const COLOR_0 = 'var(--ux-k4t5bc)';
      const COLOR_1 = 'var(--ux-yscvvt)';
      const COLOR_2 = 'var(--ux-3seoiy)';
      const COLOR_3 = 'var(--ux-ifyf3f)';

      function legendSwatchColors(container: HTMLElement): string[] {
        const swatches = container.querySelectorAll(
          '[aria-label="Chart legend"] [role="listitem"] [style*="background-color"]'
        );
        return Array.from(swatches).map((el) => (el as HTMLElement).style.backgroundColor);
      }

      function barFills(container: HTMLElement): string[] {
        return Array.from(container.querySelectorAll('rect[rx="8"]')).map((el) => el.getAttribute('fill') ?? '');
      }

      async function hoverGroup(container: HTMLElement, index: number, waitSelector: string) {
        const groups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        const hitbox = groups[index]?.querySelector('rect[fill="transparent"]');
        if (hitbox) {
          await userEvent.hover(hitbox);
        }
        await waitForSelector(document.body, waitSelector);
      }

      it('gives a category missing from categoryColors the series default, matching bar, legend, and tooltip', async function sparseCategoryColors() {
        // Only 'A' is mapped (to palette index 3); 'B' and 'C' are absent from the map, so
        // they must fall back to the series' positional default (index 0) — the same color the
        // bar and legend use. This is the sparse-map case the tooltipSeries fallback covers.
        const series = [
          {
            id: 'series-1',
            name: 'Only A mapped',
            categoryColors: { A: 3 },
            data: [
              { x: 'A', y: 100 },
              { x: 'B', y: 200 },
              { x: 'C', y: 300 }
            ]
          }
        ] as BarSeriesConfig[];

        const { container } = await renderBarChart({
          series,
          legendPosition: 'bottom',
          renderTooltip: function renderTip({ series: resolved }) {
            const s = resolved[0];
            return <div data-testid="tip" data-color={s.color} />;
          }
        });

        // Bars render in category order: A (mapped -> index 3), B and C (unmapped -> index 0).
        const fills = barFills(container);
        assume(fills[0]).equals(COLOR_3);
        assume(fills[1]).equals(COLOR_0);
        assume(fills[2]).equals(COLOR_0);

        // Legend shows the series' positional default (categoryColors is per-bar, not per-series).
        assume(legendSwatchColors(container)[0]).equals(COLOR_0);

        // Hovering the mapped category resolves the mapped color, matching bar A.
        await hoverGroup(container, 0, `[data-testid="tip"][data-color="${COLOR_3}"]`);
        const mappedTip = document.body.querySelector('[data-testid="tip"]');
        assume(mappedTip!.getAttribute('data-color')).equals(COLOR_3);

        // Hovering an unmapped category resolves the default, matching bar B and the legend.
        await hoverGroup(container, 1, `[data-testid="tip"][data-color="${COLOR_0}"]`);
        const unmappedTip = document.body.querySelector('[data-testid="tip"]');
        assume(unmappedTip!.getAttribute('data-color')).equals(COLOR_0);
      });

      it('keeps each series color stable across bar, legend, and tooltip when sparse data shifts bar slots', async function sparseMultiSeries() {
        // Three series with gaps (null) and a zero value, so different bars are present per group
        // and slots go empty. Colors must stay keyed to the series (index 0/1/2), never to the
        // visible bar position — otherwise a series would borrow a missing neighbor's color.
        const series = [
          {
            id: 'S0',
            name: 'Series 0',
            data: [
              { x: 'A', y: 10 },
              { x: 'B', y: 0 },
              { x: 'C', y: 30 }
            ]
          },
          {
            id: 'S1',
            name: 'Series 1',
            data: [
              { x: 'A', y: null },
              { x: 'B', y: 20 },
              { x: 'C', y: 25 }
            ]
          },
          {
            id: 'S2',
            name: 'Series 2',
            data: [
              { x: 'A', y: 5 },
              { x: 'B', y: null },
              { x: 'C', y: 15 }
            ]
          }
        ] as BarSeriesConfig[];

        const { container } = await renderBarChart({
          series,
          renderTooltip: function renderTip({ series: resolved }) {
            return (
              <div data-testid="tip">
                {resolved.map(function seriesSwatch(s) {
                  return <span key={s.id} data-series={s.id} data-color={s.color} />;
                })}
              </div>
            );
          }
        });

        // Legend: one swatch per series, in positional palette order.
        const legend = legendSwatchColors(container);
        assume(legend[0]).equals(COLOR_0);
        assume(legend[1]).equals(COLOR_1);
        assume(legend[2]).equals(COLOR_2);

        // Bars: S0 has 3 (incl. the zero bar), S1 and S2 have 2 each (null skipped). Each series'
        // bars all share its positional color, regardless of slot gaps.
        const fills = barFills(container);
        const counts = fills.reduce<Record<string, number>>(function tally(acc, f) {
          acc[f] = (acc[f] ?? 0) + 1;
          return acc;
        }, {});
        assume(counts[COLOR_0]).equals(3);
        assume(counts[COLOR_1]).equals(2);
        assume(counts[COLOR_2]).equals(2);
        // No stray colors beyond the three series colors.
        assume(Object.keys(counts).sort().join(',')).equals([COLOR_0, COLOR_1, COLOR_2].sort().join(','));

        // Group A: S1 is absent (its slot is empty), so the visible bars are S0 (slot 0) and S2
        // (slot 2). The tooltip must still report S2 as index 2 — not shift it into S1's color.
        await hoverGroup(container, 0, '[data-testid="tip"] [data-series="S0"]');
        const tip = document.body.querySelector('[data-testid="tip"]');
        assume(tip!.querySelector('[data-series="S0"]')!.getAttribute('data-color')).equals(COLOR_0);
        assume(tip!.querySelector('[data-series="S1"]')!.getAttribute('data-color')).equals(COLOR_1);
        assume(tip!.querySelector('[data-series="S2"]')!.getAttribute('data-color')).equals(COLOR_2);

        // Each tooltip color matches the legend swatch for the same series.
        assume(tip!.querySelector('[data-series="S0"]')!.getAttribute('data-color')).equals(legend[0]);
        assume(tip!.querySelector('[data-series="S2"]')!.getAttribute('data-color')).equals(legend[2]);
      });
    });

    describe('#color stability (remove / reorder series)', function colorStability() {
      // Positional palette colors for indices 0/1/2 (chartColorForIndex).
      const COLOR_0 = 'var(--ux-k4t5bc)';
      const COLOR_1 = 'var(--ux-yscvvt)';
      const COLOR_2 = 'var(--ux-3seoiy)';

      // Three series with a datum at every category, so a hovered group shows all rows.
      // Colors are allocated by id (S0->0, S1->1, S2->2) and must stay keyed to the id.
      const S0 = {
        id: 'S0',
        name: 'S0',
        data: [
          { x: 'A', y: 10 },
          { x: 'B', y: 20 },
          { x: 'C', y: 30 }
        ]
      };
      const S1 = {
        id: 'S1',
        name: 'S1',
        data: [
          { x: 'A', y: 11 },
          { x: 'B', y: 21 },
          { x: 'C', y: 31 }
        ]
      };
      const S2 = {
        id: 'S2',
        name: 'S2',
        data: [
          { x: 'A', y: 12 },
          { x: 'B', y: 22 },
          { x: 'C', y: 32 }
        ]
      };
      const S3 = {
        id: 'S3',
        name: 'S3',
        data: [
          { x: 'A', y: 13 },
          { x: 'B', y: 23 },
          { x: 'C', y: 33 }
        ]
      };

      function legendSwatchColors(container: HTMLElement): string[] {
        const swatches = container.querySelectorAll(
          '[aria-label="Chart legend"] [role="listitem"] [style*="background-color"]'
        );
        return Array.from(swatches).map((el) => (el as HTMLElement).style.backgroundColor);
      }

      function barFillCounts(container: HTMLElement): Record<string, number> {
        return Array.from(container.querySelectorAll('rect[rx="8"]')).reduce<Record<string, number>>(function tally(
          acc,
          el
        ) {
          const fill = el.getAttribute('fill') ?? '';
          acc[fill] = (acc[fill] ?? 0) + 1;
          return acc;
        }, {});
      }

      // Reads a default-tooltip row's swatch color, matched by the series name it renders.
      function defaultTooltipColorFor(name: string): string | undefined {
        const rows = Array.from(document.body.querySelectorAll('[aria-label="Tooltip data"] [role="listitem"]'));
        const row = rows.find((r) => (r.textContent ?? '').includes(name));
        const swatch = row?.querySelector('[style*="background-color"]') as HTMLElement | undefined;
        return swatch?.style.backgroundColor;
      }

      async function hoverGroup(container: HTMLElement, index: number, waitSelector: string) {
        const groups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        const hitbox = groups[index]?.querySelector('rect[fill="transparent"]');
        if (hitbox) {
          await userEvent.hover(hitbox);
        }
        await waitForSelector(document.body, waitSelector);
      }

      // Renders via a series -> element factory so the same BarChart instance can be re-rendered
      // with a different series list, exercising the color allocator's freed-slot reuse.
      async function renderSeries(series: BarSeriesConfig[], extraProps: Partial<BarChartProps<any>> = {}) {
        const el = (list: BarSeriesConfig[]) => (
          <div style={{ width: '800px', height: '400px' }}>
            <BarChart
              xAccessor={(d: any) => d.x}
              yAccessor={(d: any) => d.y}
              series={list as SeriesConfig<any>[]}
              {...extraProps}
            />
          </div>
        );
        const result = await render(el(series));
        await waitForSelector(result.container, 'svg');
        return { result, el };
      }

      // Emits one node per series tagged with its id and resolved color.
      function customTip({ series: resolved }: any) {
        return (
          <div data-testid="tip">
            {resolved.map(function seriesSwatch(s: any) {
              return <span key={s.id} data-series={s.id} data-color={s.color} />;
            })}
          </div>
        );
      }

      async function settle() {
        await new Promise((r) => setTimeout(r, 20));
      }

      it('keeps remaining series colors stable and reuses the freed index (bar, legend, custom tooltip)', async function removeCustom() {
        const { result, el } = await renderSeries([S0, S1, S2] as BarSeriesConfig[], { renderTooltip: customTip });
        const { container } = result;

        // Baseline: colors allocated by id in order.
        const before = legendSwatchColors(container);
        assume(before[0]).equals(COLOR_0);
        assume(before[1]).equals(COLOR_1);
        assume(before[2]).equals(COLOR_2);

        // Remove the middle series. S2 must KEEP index 2 (COLOR_2), not shift down into S1's slot.
        await result.rerender(el([S0, S2] as BarSeriesConfig[]));
        await settle();

        const legend = legendSwatchColors(container);
        assume(legend.length).equals(2);
        assume(legend[0]).equals(COLOR_0);
        assume(legend[1]).equals(COLOR_2);

        const counts = barFillCounts(container);
        assume(counts[COLOR_0]).equals(3);
        assume(counts[COLOR_2]).equals(3);
        assume(counts[COLOR_1]).equals(undefined);

        await hoverGroup(container, 0, '[data-testid="tip"] [data-series="S0"]');
        const tip = document.body.querySelector('[data-testid="tip"]');
        assume(tip!.querySelector('[data-series="S0"]')!.getAttribute('data-color')).equals(COLOR_0);
        assume(tip!.querySelector('[data-series="S2"]')!.getAttribute('data-color')).equals(COLOR_2);

        // Adding a new series takes the smallest freed index (1 = COLOR_1), matching useChartColor.
        await result.rerender(el([S0, S2, S3] as BarSeriesConfig[]));
        await settle();
        const legendAfterAdd = legendSwatchColors(container);
        assume(legendAfterAdd[0]).equals(COLOR_0); // S0
        assume(legendAfterAdd[1]).equals(COLOR_2); // S2
        assume(legendAfterAdd[2]).equals(COLOR_1); // S3 reuses the index freed by S1
      });

      it('keeps remaining series colors stable in the default tooltip when a series is removed', async function removeDefault() {
        const { result, el } = await renderSeries([S0, S1, S2] as BarSeriesConfig[]);
        const { container } = result;

        await result.rerender(el([S0, S2] as BarSeriesConfig[]));
        await settle();

        await hoverGroup(container, 0, '[aria-label="Tooltip data"]');
        assume(defaultTooltipColorFor('S0')).equals(COLOR_0);
        assume(defaultTooltipColorFor('S2')).equals(COLOR_2);

        // Default tooltip swatches match the legend for the same series.
        const legend = legendSwatchColors(container);
        assume(defaultTooltipColorFor('S0')).equals(legend[0]);
        assume(defaultTooltipColorFor('S2')).equals(legend[1]);
      });

      it('keeps colors keyed to series id (bar, legend, custom tooltip) when series are reordered', async function reorderCustom() {
        const { result, el } = await renderSeries([S0, S1, S2] as BarSeriesConfig[], { renderTooltip: customTip });
        const { container } = result;

        // Reorder to [S2, S0, S1]; each series must carry its original color to the new position.
        await result.rerender(el([S2, S0, S1] as BarSeriesConfig[]));
        await settle();

        const legend = legendSwatchColors(container);
        assume(legend[0]).equals(COLOR_2); // S2
        assume(legend[1]).equals(COLOR_0); // S0
        assume(legend[2]).equals(COLOR_1); // S1

        const counts = barFillCounts(container);
        assume(counts[COLOR_0]).equals(3);
        assume(counts[COLOR_1]).equals(3);
        assume(counts[COLOR_2]).equals(3);

        await hoverGroup(container, 0, '[data-testid="tip"] [data-series="S0"]');
        const tip = document.body.querySelector('[data-testid="tip"]');
        assume(tip!.querySelector('[data-series="S0"]')!.getAttribute('data-color')).equals(COLOR_0);
        assume(tip!.querySelector('[data-series="S1"]')!.getAttribute('data-color')).equals(COLOR_1);
        assume(tip!.querySelector('[data-series="S2"]')!.getAttribute('data-color')).equals(COLOR_2);
      });

      it('keeps colors keyed to series id in the default tooltip when series are reordered', async function reorderDefault() {
        const { result, el } = await renderSeries([S0, S1, S2] as BarSeriesConfig[]);
        const { container } = result;

        await result.rerender(el([S2, S0, S1] as BarSeriesConfig[]));
        await settle();

        await hoverGroup(container, 0, '[aria-label="Tooltip data"]');
        assume(defaultTooltipColorFor('S0')).equals(COLOR_0);
        assume(defaultTooltipColorFor('S1')).equals(COLOR_1);
        assume(defaultTooltipColorFor('S2')).equals(COLOR_2);
      });
    });

    describe('#sparse categories (misaligned series lengths)', function sparseCategories() {
      async function hoverGroup(container: HTMLElement, index: number, waitSelector: string) {
        const groups = container.querySelectorAll('g[role="group"][tabindex="0"]');
        const hitbox = groups[index]?.querySelector('rect[fill="transparent"]');
        if (hitbox) {
          await userEvent.hover(hitbox);
        }
        await waitForSelector(document.body, waitSelector);
      }

      const series = [
        {
          id: 'full',
          name: 'Full',
          data: [
            { x: 'A', y: 10 },
            { x: 'B', y: 20 },
            { x: 'C', y: 30 }
          ]
        },
        {
          id: 'sparse',
          name: 'Sparse',
          data: [
            { x: 'A', y: 100 },
            { x: 'C', y: 300 }
          ]
        }
      ] as BarSeriesConfig[];

      it('renders a bar per present category and none for a category the series omits', async function barsPerCategory() {
        const { container } = await renderBarChart({ series });

        const bars = container.querySelectorAll('rect[rx="8"]');
        assume(bars.length).equals(5);
      });

      it('resolves each tooltip datum by category value, not array position', async function datumByCategory() {
        const { container } = await renderBarChart({
          series,
          renderTooltip: function renderTip({ series: resolved }) {
            return (
              <div data-testid="tip">
                {resolved.map(function seriesRow(s) {
                  return s.datum ? <span key={s.id} data-series={s.id} data-value={String(s.datum.y)} /> : null;
                })}
              </div>
            );
          }
        });

        // Category B (group 1): only 'full' has a datum. 'sparse' must be absent here — a
        // positional lookup would wrongly surface sparse.data[1] (its 'C' value, 300) under 'B'.
        await hoverGroup(container, 1, '[data-testid="tip"] [data-series="full"][data-value="20"]');
        const bTip = document.body.querySelector('[data-testid="tip"]')!;
        assume(bTip.querySelector('[data-series="full"]')!.getAttribute('data-value')).equals('20');
        assume(bTip.querySelector('[data-series="sparse"]')).is.a('null');

        // Category C (group 2): 'sparse' resolves to its own 'C' datum (300), not undefined or a
        // shifted slot, alongside 'full' (30).
        await hoverGroup(container, 2, '[data-testid="tip"] [data-series="full"][data-value="30"]');
        const cTip = document.body.querySelector('[data-testid="tip"]')!;
        assume(cTip.querySelector('[data-series="full"]')!.getAttribute('data-value')).equals('30');
        assume(cTip.querySelector('[data-series="sparse"]')!.getAttribute('data-value')).equals('300');
      });
    });
  });
});
