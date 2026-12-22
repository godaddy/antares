import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AxisBottom, AxisLeft, AxisRight } from '@visx/axis';
import { Group } from '@visx/group';
import { cx } from 'cva';
import { Box } from '#components/layout/box';
import type { KeyboardEvent, SyntheticEvent } from 'react';
import { useHeatmapContext } from './context.ts';
import { makeTickFormat, resolveColor } from './use-heatmap.ts';
import styles from './index.module.css';

/** Space between the axis labels and the cells (px). */
const LABEL_GAP = 8;

/** Font, size and color come from the stylesheet; only anchoring and the hover emphasis are set here. */
function getTickLabelProps(isHovered: boolean, textAnchor: 'start' | 'middle' | 'end') {
  return {
    textAnchor,
    dy: '0.35em',
    className: isHovered ? styles.tickLabelHovered : undefined
  };
}

/**
 * Props for HeatmapPlot. The plot takes its size and options from the surrounding `HeatmapChart`.
 * @public
 */
export interface HeatmapPlotProps {
  /** Additional CSS class name applied to the scrolling area. */
  className?: string;
}

/**
 * The grid of a `HeatmapChart`: cells plus the row and column labels. Renders by default when the chart has
 * no children; place it yourself to arrange it with `HeatmapLegend` and other content.
 *
 * @param props - {@link HeatmapPlotProps}
 */
export function HeatmapPlot(props: HeatmapPlotProps) {
  const { className } = props;
  const {
    heatmap,
    layout,
    rtl,
    direction,
    valueAccessor,
    colorBuckets,
    xLabels,
    yLabels,
    xTickFormat,
    yTickFormat,
    cellPadding,
    cellRounding,
    closedLabel,
    tooltipValueFormatter,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    desc
  } = useHeatmapContext<object>('HeatmapPlot');
  const descId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeCell, setActiveCell] = useState<{ col: number; row: number } | null>(null);

  const { parentRef, chartWidth, margin, xAxisRef, yAxisRef } = layout;
  const {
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
    handleCellLeave
  } = heatmap;

  // The tooltip is `position: fixed`, so it is anchored to the hovered cell's on-screen rect rather than a
  // position computed once at hover time. Scrolling the plot (or the page) moves the cell under a still
  // pointer, so the rect is re-read on every scroll; a cell scrolled out of the plot closes the tooltip.
  const activeCellRef = useRef<{
    el: SVGRectElement;
    datum: object;
    xVal: string | Date;
    yVal: string | Date;
  } | null>(null);

  const anchorTooltip = useCallback(
    function anchorTooltip() {
      const active = activeCellRef.current;
      const area = parentRef.current;
      if (!active || !area) return;
      const cell = active.el.getBoundingClientRect();
      const view = area.getBoundingClientRect();
      // The pinned axes cover the plot's edges, so a cell scrolled under them counts as out of view.
      const left = view.left + (!rtl && yLabels ? margin.left : 0);
      const right = view.right - (rtl && yLabels ? margin.right : 0);
      const bottom = view.bottom - (xLabels ? margin.bottom : 0);
      const centerX = cell.left + cell.width / 2;
      const outside = centerX < left || centerX > right || cell.bottom < view.top || cell.top > bottom;
      if (outside) {
        activeCellRef.current = null;
        handleCellLeave();
        return;
      }
      handleCellEnter(active.datum, active.xVal, active.yVal, centerX, cell.top, cell.bottom);
    },
    [parentRef, handleCellEnter, handleCellLeave, rtl, yLabels, xLabels, margin.left, margin.right, margin.bottom]
  );

  const leaveCell = useCallback(
    function leaveCell() {
      activeCellRef.current = null;
      handleCellLeave();
    },
    [handleCellLeave]
  );

  useEffect(
    function followCellOnScroll() {
      const area = parentRef.current;
      function onScroll() {
        if (activeCellRef.current) anchorTooltip();
      }
      area?.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true, capture: true });
      return function stopFollowing() {
        area?.removeEventListener('scroll', onScroll);
        window.removeEventListener('scroll', onScroll, { capture: true });
      };
    },
    [parentRef, anchorTooltip]
  );

  const formatXTick = useMemo(() => makeTickFormat(xValues, xTickFormat), [xValues, xTickFormat]);
  const formatYTick = useMemo(() => makeTickFormat(yValues, yTickFormat), [yValues, yTickFormat]);

  function datumAt(col: number, row: number) {
    return datumIndex.get(String(xValues[col]))?.get(String(yValues[row]));
  }

  function isOpen(col: number, row: number) {
    const datum = datumAt(col, row);
    return datum !== undefined && resolveColor(valueAccessor(datum), colorBuckets) !== null;
  }

  /** The next open cell from `(col, row)` stepping by `(dCol, dRow)`, skipping closed cells. */
  function findOpen(col: number, row: number, dCol: number, dRow: number) {
    let c = col + dCol;
    let r = row + dRow;
    while (c >= 0 && c < xValues.length && r >= 0 && r < yValues.length) {
      if (isOpen(c, r)) return { col: c, row: r };
      c += dCol;
      r += dRow;
    }
    return null;
  }

  function firstOpenInGrid() {
    for (let row = 0; row < yValues.length; row++) {
      for (let col = 0; col < xValues.length; col++) if (isOpen(col, row)) return { col, row };
    }
    return null;
  }

  function lastOpenInGrid() {
    for (let row = yValues.length - 1; row >= 0; row--) {
      for (let col = xValues.length - 1; col >= 0; col--) if (isOpen(col, row)) return { col, row };
    }
    return null;
  }

  // Roving tabindex: only one cell is a tab stop. It is the last focused cell, or the first open one.
  const tabStop = activeCell && isOpen(activeCell.col, activeCell.row) ? activeCell : firstOpenInGrid();

  function moveFocus(target: { col: number; row: number } | null) {
    if (!target) return;
    setActiveCell(target);
    svgRef.current?.querySelector<SVGRectElement>(`[data-col="${target.col}"][data-row="${target.row}"]`)?.focus();
  }

  function onGridKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    const target = event.target as SVGElement;
    const col = Number(target.getAttribute('data-col'));
    const row = Number(target.getAttribute('data-row'));
    if (!target.hasAttribute('data-col')) return;
    // Left and right are visual: in RTL the first column is on the right.
    const inline = rtl ? -1 : 1;
    let next: { col: number; row: number } | null;
    switch (event.key) {
      case 'ArrowRight':
        next = findOpen(col, row, inline, 0);
        break;
      case 'ArrowLeft':
        next = findOpen(col, row, -inline, 0);
        break;
      case 'ArrowDown':
        next = findOpen(col, row, 0, 1);
        break;
      case 'ArrowUp':
        next = findOpen(col, row, 0, -1);
        break;
      case 'Home':
        next = event.ctrlKey ? firstOpenInGrid() : findOpen(-1, row, 1, 0);
        break;
      case 'End':
        next = event.ctrlKey ? lastOpenInGrid() : findOpen(xValues.length, row, -1, 0);
        break;
      default:
        return;
    }
    event.preventDefault();
    moveFocus(next);
  }

  // Tick marks are hidden through CSS (transparent stroke via `tickClassName`), not `hideTicks`: with
  // zero-length ticks visx would otherwise paint a dot beside each label in its default stroke.
  // `hideTicks` is deliberately not used because it removes the tick elements the scrollable chart
  // hook measures to size the margins, which clips the x-axis labels.
  // The tick length is the space between the labels and the cells: visx moves each label out by it and
  // the hook sizes the margins from the axis box, which includes the tick. The cells are already inset
  // by half of `cellPadding`, so that inset is taken off the 8px gap, which keeps the distance between a
  // label and its cells at 8px whatever `cellPadding` is.
  const tickLength = Math.max(LABEL_GAP - cellPadding / 2, 0);
  const baseTickProps = { tickLength, hideAxisLine: true, tickClassName: styles.tickMark } as const;
  // visx thins band-scale ticks to roughly `numTicks` (10 by default), which would drop every other label
  // from a 24-column grid. A heatmap labels every row and column, so ask for all of them.
  const xTickProps = { ...baseTickProps, numTicks: xValues.length };
  const yTickProps = { ...baseTickProps, numTicks: yValues.length };

  const hasPlot = chartWidth > 0 && yValues.length > 0;
  const bandWidth = xScale.bandwidth();
  const bandHeight = yScale.bandwidth();

  // The row labels pin to the inline start edge and the column labels to the bottom edge of the scrolling
  // area with CSS `position: sticky`, so the browser moves them with the scroll itself. They are separate
  // layers over the cells (not copies drawn inside the SVG), and they own the axes the hook measures.
  const yAxisWidth = rtl ? margin.right : margin.left;

  return (
    <Box
      ref={parentRef}
      dir={direction}
      className={cx(styles.area, className)}
      style={{
        ['--heatmap-natural-height' as string]: `${naturalHeight}px`,
        ['--heatmap-max-height' as string]: Number.isFinite(maxHeight) ? `${maxHeight}px` : 'none',
        // Keyboard focus and tab scrolling stop short of the pinned axes instead of landing under them.
        scrollPaddingInlineStart: yLabels ? `${yAxisWidth}px` : undefined,
        scrollPaddingBlockEnd: xLabels ? `${margin.bottom}px` : undefined
      }}
    >
      {hasPlot && (
        <div className={styles.plot} style={{ width: svgWidth, height: svgHeight }}>
          <svg
            ref={svgRef}
            width={svgWidth}
            height={svgHeight}
            className={styles.cells}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            role="grid"
            aria-rowcount={yValues.length}
            aria-colcount={xValues.length}
            onKeyDown={onGridKeyDown}
            {...(desc ? { 'aria-describedby': descId } : {})}
          >
            {desc && <desc id={descId}>{desc}</desc>}

            <Group top={margin.top} left={margin.left}>
              {yValues.map(function renderRow(yVal, row) {
                const yKey = String(yVal);
                return (
                  <g key={`row-${row}`} role="row" aria-rowindex={row + 1}>
                    {xValues.map(function renderCell(xVal, col) {
                      const xKey = String(xVal);
                      const datum = datumAt(col, row);
                      const value = datum ? valueAccessor(datum) : null;
                      const color = resolveColor(value, colorBuckets);
                      const closed = color === null;
                      const highlighted = !closed && (String(hoveredX) === xKey || String(hoveredY) === yKey);
                      const isTabStop = tabStop?.col === col && tabStop.row === row;
                      const shownValue = closed
                        ? closedLabel
                        : tooltipValueFormatter
                          ? tooltipValueFormatter(datum as object)
                          : String(value);

                      function showCell(event: SyntheticEvent<SVGRectElement>) {
                        activeCellRef.current = { el: event.currentTarget, datum: datum as object, xVal, yVal };
                        anchorTooltip();
                      }

                      function focusCell(event: SyntheticEvent<SVGRectElement>) {
                        setActiveCell({ col, row });
                        showCell(event);
                      }

                      return (
                        <rect
                          key={`cell-${col}-${row}`}
                          data-col={col}
                          data-row={row}
                          // Each cell is inset by half the gap on every side.
                          x={(xScale(xKey) ?? 0) + cellPadding / 2}
                          y={(yScale(yKey) ?? 0) + cellPadding / 2}
                          width={Math.max(bandWidth - cellPadding, 0)}
                          height={Math.max(bandHeight - cellPadding, 0)}
                          rx={cellRounding}
                          fill={color ?? 'none'}
                          className={cx(
                            styles.cell,
                            closed && styles.cellClosed,
                            highlighted && styles.cellHighlighted
                          )}
                          tabIndex={closed ? undefined : isTabStop ? 0 : -1}
                          role="gridcell"
                          aria-colindex={col + 1}
                          aria-label={`${formatYTick(yKey)}, ${formatXTick(xKey)}: ${shownValue}`}
                          onPointerEnter={!closed ? showCell : undefined}
                          onPointerLeave={!closed ? leaveCell : undefined}
                          onFocus={!closed ? focusCell : undefined}
                          onBlur={!closed ? leaveCell : undefined}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </Group>
          </svg>

          {yLabels && (
            <div className={styles.yAxisLayer} style={{ width: yAxisWidth }}>
              {/* Laid out left to right even in RTL: SVG `text-anchor="start"` follows the text direction, so in
                  an RTL context the labels would grow leftwards out of this layer and be clipped. The label text
                  itself still reads in its own direction. */}
              <svg width={yAxisWidth} height={svgHeight} style={{ direction: 'ltr' }} aria-hidden="true">
                <Group top={margin.top} left={rtl ? 0 : margin.left}>
                  {rtl ? (
                    <AxisRight
                      {...yTickProps}
                      axisClassName={styles.axisY}
                      innerRef={yAxisRef}
                      scale={yScale}
                      tickFormat={formatYTick}
                      tickLabelProps={function getYTickPropsRtl(v) {
                        return getTickLabelProps(String(v) === String(hoveredY), 'start');
                      }}
                    />
                  ) : (
                    <AxisLeft
                      {...yTickProps}
                      axisClassName={styles.axisY}
                      innerRef={yAxisRef}
                      scale={yScale}
                      tickFormat={formatYTick}
                      tickLabelProps={function getYTickProps(v) {
                        return getTickLabelProps(String(v) === String(hoveredY), 'end');
                      }}
                    />
                  )}
                </Group>
              </svg>
            </div>
          )}

          {xLabels && (
            <div className={styles.xAxisLayer} style={{ height: margin.bottom }}>
              <svg width={svgWidth} height={margin.bottom} aria-hidden="true">
                <Group left={margin.left}>
                  <AxisBottom
                    {...xTickProps}
                    axisClassName={styles.axisX}
                    innerRef={xAxisRef}
                    scale={xScale}
                    tickFormat={formatXTick}
                    tickLabelProps={function getXTickProps(v) {
                      return getTickLabelProps(String(v) === String(hoveredX), 'middle');
                    }}
                  />
                </Group>
              </svg>
            </div>
          )}

          {/* Covers the corner where the pinned labels meet, so neither axis draws into it. */}
          {xLabels && yLabels && (
            <div className={styles.corner} style={{ width: yAxisWidth, height: margin.bottom }} aria-hidden="true" />
          )}
        </div>
      )}
    </Box>
  );
}
