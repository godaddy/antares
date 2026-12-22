import type { ReactNode } from 'react';
import {
  HeatmapChart,
  HeatmapLegend,
  HeatmapPlot,
  HeatmapTooltip,
  type ColorBucket,
  type HeatmapChartProps,
  type HeatmapTooltipRenderProps
} from '@godaddy/antares';

const COLOR_BUCKETS: ColorBucket[] = [
  { min: 0, max: 100, color: '#dbeafe', label: '0–100' },
  { min: 100, max: 300, color: '#3b82f6', label: '100–300' },
  { min: 300, max: null, color: '#1e3a8a', label: '300+' }
];

const DEFAULT_DATA = [
  { x: 'Mon', y: 'Morning', value: 50 },
  { x: 'Mon', y: 'Afternoon', value: 200 },
  { x: 'Mon', y: 'Evening', value: null },
  { x: 'Tue', y: 'Morning', value: 120 },
  { x: 'Tue', y: 'Afternoon', value: 380 },
  { x: 'Tue', y: 'Evening', value: 80 }
];

/**
 * A heatmap with a small fixed data set (five colored cells and one closed cell) and three buckets. Every
 * chart prop can be overridden, so tests can cover a prop combination without importing the source.
 * @ignore
 */
export function TestbedExample(props: Partial<HeatmapChartProps>) {
  return <HeatmapChart data={DEFAULT_DATA} colorBuckets={COLOR_BUCKETS} {...props} />;
}

/** @ignore */
export interface TestbedPartsExampleProps extends Partial<HeatmapChartProps> {
  /** Where to place a `HeatmapLegend`: after the plot, or in a header beside a title. Omit for none. */
  legend?: 'after' | 'header';
  /** Render a title header above the plot (the legend moves into it when `legend` is `header`). */
  header?: boolean;
  /** Render a footer below the plot. */
  footer?: boolean;
  /** Render a `HeatmapTooltip`. @default true */
  tooltipPart?: boolean;
  /** Render function for the `HeatmapTooltip`. Omit for the built-in tooltip. */
  tooltipContent?: (props: HeatmapTooltipRenderProps) => ReactNode;
}

/**
 * A heatmap composed from its parts, for tests that arrange `HeatmapPlot`, `HeatmapLegend` and
 * `HeatmapTooltip` themselves.
 * @ignore
 */
export function TestbedPartsExample(props: TestbedPartsExampleProps) {
  const { legend, header = false, footer = false, tooltipPart = true, tooltipContent, ...chartProps } = props;
  return (
    <HeatmapChart data={DEFAULT_DATA} colorBuckets={COLOR_BUCKETS} {...chartProps}>
      {header && (
        <header data-testid="title">
          <h2 id="composed-title">Weekly activity</h2>
          {legend === 'header' && <HeatmapLegend label="Visitors" />}
        </header>
      )}
      <HeatmapPlot />
      {legend === 'after' && <HeatmapLegend />}
      {footer && <footer data-testid="footer">Visitors per window</footer>}
      {tooltipPart && <HeatmapTooltip>{tooltipContent}</HeatmapTooltip>}
    </HeatmapChart>
  );
}

/** A `HeatmapPlot` outside any `HeatmapChart`, which has to throw. @ignore */
export function OutsideChartExample() {
  return <HeatmapPlot />;
}
