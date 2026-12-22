import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from 'cva';
import { useOverlayPosition } from 'react-aria';
import type { TooltipData } from '@visx/xychart';
import { Tooltip, TooltipContainer } from '#components/chart/_internal/tooltip';
import type { ColorBucket, DataPoint, HeatmapCell, InternalSeriesConfig } from '../../types.ts';
import { useHeatmapContext } from './context.ts';
import type { HeatmapTooltipData } from './use-heatmap.ts';
import styles from './index.module.css';

/**
 * Data passed to a custom tooltip render function.
 * @public
 */
export interface HeatmapTooltipRenderProps<T extends object = HeatmapCell> {
  /** The raw datum at this cell. Tooltips only open for cells that have a value. */
  datum: T;
  /** The color bucket the cell falls in. */
  bucket: ColorBucket | undefined;
  /** Cell value. */
  value: number | null;
  /** Column category from xAccessor. */
  x: string | Date;
  /** Row category from yAccessor. */
  y: string | Date;
}

/**
 * Props for HeatmapTooltip.
 * @template T - The data point type. Defaults to HeatmapCell.
 * @public
 */
export interface HeatmapTooltipProps<T extends object = HeatmapCell> {
  /**
   * Replaces the built-in tooltip content for the hovered or focused cell. The content is wrapped in the
   * shared tooltip container. Return `null` to show no tooltip for a cell.
   */
  children?: (props: HeatmapTooltipRenderProps<T>) => ReactNode;
}

/** Space between the cell and the tooltip's arrow tip (px). */
const TOOLTIP_GAP = 8;
/** Smallest distance kept between the tooltip and the viewport edge (px). */
const VIEWPORT_MARGIN = 8;
/** Width of the shared tooltip's arrow (px). */
const ARROW_SIZE = 16;
/** The arrow's edge stays at least this far from the tooltip's corners (px). */
const ARROW_EDGE_INSET = 8;

/** Id of the single synthetic series the shared Tooltip renders for the hovered cell. */
const HOVERED_CELL_SERIES_ID = 'heatmap-cell';

function DefaultTooltip<T extends object>({
  data,
  tooltipValueFormatter,
  valueAccessor
}: {
  data: HeatmapTooltipData<T>;
  tooltipValueFormatter?: (d: T) => string;
  valueAccessor: (d: T) => number | null;
}) {
  const { datum, x, y, bucket } = data;

  // The shared Tooltip renders one row per series. A heatmap has no series, so the hovered cell is
  // presented as a single one: its swatch is the bucket color and its name is the "row · column" label.
  const series = [
    {
      id: HOVERED_CELL_SERIES_ID,
      name: `${String(y)} · ${String(x)}`,
      data: [datum],
      _resolvedColor: bucket?.color
    }
  ];

  return (
    <Tooltip
      // Same structural narrowing the bar chart uses: the payload is a subset of visx's TooltipData.
      tooltipData={{ datumByKey: { [HOVERED_CELL_SERIES_ID]: { datum } } } as unknown as TooltipData<DataPoint>}
      showArrow={true}
      formatValue={
        (tooltipValueFormatter ??
          function format(d: T) {
            return String(valueAccessor(d));
          }) as (datum: DataPoint) => string
      }
      series={series as unknown as InternalSeriesConfig[]}
    />
  );
}

/**
 * Tooltip for a `HeatmapChart`. It opens for the hovered or focused cell and is rendered in a portal, so it
 * can be placed anywhere inside the chart. Pass a render function as `children` to replace the content.
 *
 * @template T - The data point type. Defaults to HeatmapCell.
 * @param props - {@link HeatmapTooltipProps}
 */
export function HeatmapTooltip<T extends object = HeatmapCell>(props: HeatmapTooltipProps<T>) {
  const { children: renderContent } = props;
  const {
    heatmap: { tooltip: tooltipState, handleCellLeave },
    layout,
    rtl,
    xLabels,
    yLabels,
    tooltip: enabled,
    tooltipValueFormatter,
    valueAccessor
  } = useHeatmapContext<T>('HeatmapTooltip');
  const { tooltipData, tooltipOpen } = tooltipState;
  const { parentRef, margin } = layout;
  const overlayRef = useRef<HTMLDivElement>(null);
  const cell = tooltipData?.cell ?? null;
  const targetRef = useMemo(() => ({ current: cell }), [cell]);
  const isOpen = enabled && tooltipOpen && cell !== null;

  // Opens above the cell, flips below when there is no room above, and stays inside the viewport. The arrow
  // offset keeps pointing at the cell after the tooltip is shifted.
  const { overlayProps, placement, arrowProps, updatePosition } = useOverlayPosition({
    targetRef,
    overlayRef,
    isOpen,
    placement: 'top',
    offset: TOOLTIP_GAP,
    containerPadding: VIEWPORT_MARGIN,
    arrowSize: ARROW_SIZE,
    arrowBoundaryOffset: ARROW_EDGE_INSET
  });

  // Scrolling the plot (or the page) moves the cell under a still pointer, and `useOverlayPosition` does not
  // follow scrolling, so the tooltip is placed again on every scroll. A cell scrolled out of the plot, or under
  // the pinned axes that cover its edges, closes the tooltip.
  useEffect(
    function followCellOnScroll() {
      if (!isOpen || !cell) return;
      const target = cell;
      function onScroll() {
        const area = parentRef.current;
        if (!area) return;
        const box = target.getBoundingClientRect();
        const view = area.getBoundingClientRect();
        const left = view.left + (!rtl && yLabels ? margin.left : 0);
        const right = view.right - (rtl && yLabels ? margin.right : 0);
        const bottom = view.bottom - (xLabels ? margin.bottom : 0);
        const centerX = box.left + box.width / 2;
        if (centerX < left || centerX > right || box.bottom < view.top || box.top > bottom) {
          handleCellLeave();
          return;
        }
        updatePosition();
      }
      window.addEventListener('scroll', onScroll, { passive: true, capture: true });
      return function stopFollowing() {
        window.removeEventListener('scroll', onScroll, { capture: true });
      };
    },
    [
      isOpen,
      cell,
      parentRef,
      rtl,
      xLabels,
      yLabels,
      margin.left,
      margin.right,
      margin.bottom,
      handleCellLeave,
      updatePosition
    ]
  );

  if (!isOpen || !tooltipData) return null;

  let node: ReactNode;
  if (renderContent) {
    const content = renderContent({
      datum: tooltipData.datum,
      bucket: tooltipData.bucket,
      value: tooltipData.value,
      x: tooltipData.x,
      y: tooltipData.y
    });
    if (content === null || content === undefined || typeof content === 'boolean') return null;
    // The built-in tooltip is already a container (with arrow); custom content gets a plain one.
    node = <TooltipContainer>{content}</TooltipContainer>;
  } else {
    node = (
      <DefaultTooltip data={tooltipData} tooltipValueFormatter={tooltipValueFormatter} valueAccessor={valueAccessor} />
    );
  }

  return createPortal(
    <div
      ref={overlayRef}
      className={cx(styles.tooltipContainer, placement === 'bottom' && styles.tooltipBelow)}
      style={
        {
          ...overlayProps.style,
          visibility: placement ? undefined : 'hidden',
          '--chart-tooltip-arrow-left': arrowProps.style?.left === undefined ? undefined : `${arrowProps.style.left}px`
        } as CSSProperties
      }
    >
      {node}
    </div>,
    document.body
  );
}
