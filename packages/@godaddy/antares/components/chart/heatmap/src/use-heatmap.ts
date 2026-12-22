import { useCallback, useMemo, useState } from 'react';
import { scaleBand } from '@visx/scale';
import { useTooltip } from '@visx/tooltip';
import type { ScaleBand } from 'd3-scale';
import type { ColorBucket, HeatmapCell } from '../../types.ts';

/**
 * Resolves the bucket for a cell value using a discrete threshold bucket list: the first bucket whose
 * `max` is above the value, falling back to the last bucket for values above every `max`.
 * Returns undefined for closed cells: a missing value (`null`, `undefined`, `NaN`) or no buckets.
 * The cell color and the tooltip both come from this, so they cannot disagree.
 */
function resolveBucket(value: number | null | undefined, buckets: ColorBucket[]): ColorBucket | undefined {
  if (typeof value !== 'number' || Number.isNaN(value)) return undefined;
  for (const bucket of buckets) {
    if (bucket.max === null || value < bucket.max) return bucket;
  }
  return buckets[buckets.length - 1];
}

/**
 * Resolves the color for a cell value. Returns null for closed cells.
 */
export function resolveColor(value: number | null | undefined, buckets: ColorBucket[]): string | null {
  return resolveBucket(value, buckets)?.color ?? null;
}

/**
 * The distinct categories of `data` in first-seen order. Two categories are the same when their string forms
 * match, because the band scales work on string keys.
 */
function uniqueCategories<T>(data: T[], accessor: (d: T) => string | Date): (string | Date)[] {
  const seen = new Set<string>();
  const result: (string | Date)[] = [];
  for (const d of data) {
    const category = accessor(d);
    const key = String(category);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(category);
    }
  }
  return result;
}

/**
 * Builds a label formatter for a band-scale axis. The scale hands back string keys, so the formatter looks up
 * the original category (for example a `Date`) before calling `format`, so it receives what the types promise.
 */
export function makeTickFormat(
  categories: (string | Date)[],
  format?: (v: string | Date) => string
): (key: unknown) => string {
  const byKey = new Map(categories.map((v) => [String(v), v] as const));
  return function formatTick(key: unknown) {
    const original = byKey.get(String(key)) ?? String(key);
    return format ? format(original) : String(original);
  };
}

export interface HeatmapTooltipData<T extends object> {
  datum: T;
  x: string | Date;
  y: string | Date;
  value: number | null;
  bucket: ColorBucket | undefined;
  /** Horizontal center of the cell, in viewport coordinates. */
  tooltipX: number;
  /** Top edge of the cell, in viewport coordinates. */
  tooltipY: number;
  /** Bottom edge of the cell, in viewport coordinates. */
  tooltipBottom: number;
}

interface UseHeatmapOptions<T extends object> {
  data: T[];
  xAccessor: (d: T) => string | Date;
  yAccessor: (d: T) => string | Date;
  valueAccessor: (d: T) => number | null;
  xDomain?: (string | Date)[];
  yDomain?: (string | Date)[];
  colorBuckets: ColorBucket[];
  minCellSize: number;
  minCellHeight: number;
  maxCellHeight: number;
  cellPadding: number;
  /** Smallest chart height that keeps the y-axis labels apart (from the shared scrollable chart hook). */
  minChartHeight: number;
  chartWidth: number;
  chartHeight: number;
  margin: { top: number; right: number; bottom: number; left: number };
  /** Right-to-left layout: the first column sits on the right, beside the row labels. */
  rtl?: boolean;
}

export function useHeatmap<T extends object>({
  data,
  xAccessor,
  yAccessor,
  valueAccessor,
  xDomain,
  yDomain,
  colorBuckets,
  minCellSize,
  minCellHeight,
  maxCellHeight,
  cellPadding,
  minChartHeight,
  chartWidth,
  chartHeight,
  margin,
  rtl = false
}: UseHeatmapOptions<T>) {
  const [hoveredX, setHoveredX] = useState<string | Date | null>(null);
  const [hoveredY, setHoveredY] = useState<string | Date | null>(null);
  const { tooltipData, tooltipOpen, showTooltip, hideTooltip } = useTooltip<HeatmapTooltipData<T>>();

  const xValues = useMemo(
    function deriveXValues() {
      return xDomain ?? uniqueCategories(data, xAccessor);
    },
    [data, xAccessor, xDomain]
  );

  const yValues = useMemo(
    function deriveYValues() {
      return yDomain ?? uniqueCategories(data, yAccessor);
    },
    [data, yAccessor, yDomain]
  );

  const datumIndex = useMemo(
    function buildIndex() {
      const index = new Map<string, Map<string, T>>();
      for (const d of data) {
        const xKey = String(xAccessor(d));
        const yKey = String(yAccessor(d));
        let inner = index.get(xKey);
        if (!inner) {
          inner = new Map();
          index.set(xKey, inner);
        }
        inner.set(yKey, d);
      }
      return index;
    },
    [data, xAccessor, yAccessor]
  );

  // Columns keep at least `minCellSize` of width. Rows are sized between `minCellHeight` and
  // `maxCellHeight` (each plus the gap):
  //  - no available height (chartHeight 0): the chart is exactly `naturalHeight`, as tall as its rows;
  //  - more height than `naturalHeight`: the rows stretch to fill it, up to `maxCellHeight`;
  //  - less height: the SVG stays at `naturalHeight` and the chart scrolls.
  const minSvgWidth = Math.max(chartWidth, xValues.length * minCellSize + margin.left + margin.right);
  const axisHeight = margin.top + margin.bottom;
  const naturalHeight = Math.max(yValues.length * (minCellHeight + cellPadding) + axisHeight, minChartHeight);
  const maxHeight = Math.max(
    Number.isFinite(maxCellHeight) ? yValues.length * (maxCellHeight + cellPadding) + axisHeight : Infinity,
    naturalHeight
  );
  const svgWidth = minSvgWidth;
  const svgHeight = Math.min(Math.max(chartHeight, naturalHeight), maxHeight);
  const effectiveInnerWidth = svgWidth - margin.left - margin.right;
  const effectiveInnerHeight = svgHeight - margin.top - margin.bottom;

  const xScale = useMemo<ScaleBand<string>>(
    function buildXScale() {
      return scaleBand({
        domain: xValues.map(String),
        // Reversed in RTL, like the line chart, so the first column is next to the row labels.
        range: rtl ? [effectiveInnerWidth, 0] : [0, effectiveInnerWidth],
        padding: 0
      });
    },
    [xValues, effectiveInnerWidth, rtl]
  );

  const yScale = useMemo<ScaleBand<string>>(
    function buildYScale() {
      return scaleBand({
        domain: yValues.map(String),
        range: [0, effectiveInnerHeight],
        padding: 0
      });
    },
    [yValues, effectiveInnerHeight]
  );

  const handleCellEnter = useCallback(
    function enter(
      datum: T,
      xVal: string | Date,
      yVal: string | Date,
      cellX: number,
      cellY: number,
      cellBottom: number
    ) {
      setHoveredX(xVal);
      setHoveredY(yVal);
      const value = valueAccessor(datum);
      const bucket = resolveBucket(value, colorBuckets);
      showTooltip({
        tooltipData: {
          datum,
          x: xVal,
          y: yVal,
          value,
          bucket,
          tooltipX: cellX,
          tooltipY: cellY,
          tooltipBottom: cellBottom
        }
      });
    },
    [valueAccessor, colorBuckets, showTooltip]
  );

  const handleCellLeave = useCallback(
    function leave() {
      setHoveredX(null);
      setHoveredY(null);
      hideTooltip();
    },
    [hideTooltip]
  );

  return {
    xValues,
    yValues,
    datumIndex,
    xScale,
    yScale,
    svgWidth,
    svgHeight,
    naturalHeight,
    maxHeight,
    hoveredX,
    hoveredY,
    handleCellEnter,
    handleCellLeave,
    tooltip: { tooltipData, tooltipOpen }
  };
}

/** Default accessors for `HeatmapCell` data. Generic so they fit any `T` the chart is typed with. */
export function defaultXAccessor<T extends object>(d: T): string | Date {
  return (d as unknown as HeatmapCell).x;
}

export function defaultYAccessor<T extends object>(d: T): string | Date {
  return (d as unknown as HeatmapCell).y;
}

export function defaultValueAccessor<T extends object>(d: T): number | null {
  return (d as unknown as HeatmapCell).value;
}
