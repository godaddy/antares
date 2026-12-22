import { useId, useMemo, useRef, useState } from 'react';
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

/** A cell's position in the grid, as zero-based column and row indexes. */
interface GridPosition {
  col: number;
  row: number;
}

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
  const [activeCell, setActiveCell] = useState<GridPosition | null>(null);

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

  const formatXTick = useMemo(() => makeTickFormat(xValues, xTickFormat), [xValues, xTickFormat]);
  const formatYTick = useMemo(() => makeTickFormat(yValues, yTickFormat), [yValues, yTickFormat]);

  function datumAt(col: number, row: number) {
    return datumIndex.get(String(xValues[col]))?.get(String(yValues[row]));
  }

  // Cells that have a value, in reading order. Closed cells are skipped by the keyboard and cannot be focused.
  const { openCells, isOpen } = useMemo(
    function indexOpenCells() {
      const cells: GridPosition[] = [];
      const keys = new Set<string>();
      yValues.forEach(function eachRow(yVal, row) {
        xValues.forEach(function eachColumn(xVal, col) {
          const datum = datumIndex.get(String(xVal))?.get(String(yVal));
          if (datum !== undefined && resolveColor(valueAccessor(datum), colorBuckets) !== null) {
            cells.push({ col, row });
            keys.add(`${col}:${row}`);
          }
        });
      });
      return {
        openCells: cells,
        isOpen: function isOpen(col: number, row: number) {
          return keys.has(`${col}:${row}`);
        }
      };
    },
    [xValues, yValues, datumIndex, valueAccessor, colorBuckets]
  );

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

  // Roving tabindex: only one cell is a tab stop. It is the last focused cell, or the first open one.
  const tabStop = activeCell && isOpen(activeCell.col, activeCell.row) ? activeCell : (openCells[0] ?? null);

  function moveFocus(target: GridPosition | null | undefined) {
    if (!target) return;
    setActiveCell(target);
    svgRef.current?.querySelector<SVGRectElement>(`[data-col="${target.col}"][data-row="${target.row}"]`)?.focus();
  }

  function onGridKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    // Only the cells are focusable, so the key event always comes from one of them.
    const target = event.target as SVGElement;
    const col = Number(target.getAttribute('data-col'));
    const row = Number(target.getAttribute('data-row'));
    // Left and right are visual: in RTL the first column is on the right.
    const inline = rtl ? -1 : 1;
    const inRow = openCells.filter((cell) => cell.row === row);
    let next: GridPosition | null | undefined;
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
        next = event.ctrlKey ? openCells[0] : inRow[0];
        break;
      case 'End':
        next = event.ctrlKey ? openCells[openCells.length - 1] : inRow[inRow.length - 1];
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
            onKeyDown={onGridKeyDown}
            {...(desc ? { 'aria-describedby': descId } : {})}
          >
            {desc && <desc id={descId}>{desc}</desc>}

            <Group top={margin.top} left={margin.left}>
              {yValues.map(function renderRow(yVal, row) {
                const yKey = String(yVal);
                return (
                  <g key={`row-${row}`} role="row">
                    {xValues.map(function renderCell(xVal, col) {
                      const xKey = String(xVal);
                      const datum = datumAt(col, row);
                      const value = datum ? valueAccessor(datum) : null;
                      const color = resolveColor(value, colorBuckets);
                      const closed = color === null;
                      const highlighted = !closed && (String(hoveredX) === xKey || String(hoveredY) === yKey);
                      const isTabStop = tabStop?.col === col && tabStop.row === row;
                      let shownValue = closedLabel;
                      if (!closed)
                        shownValue = tooltipValueFormatter ? tooltipValueFormatter(datum as object) : String(value);

                      function showCell(event: SyntheticEvent<SVGRectElement>) {
                        handleCellEnter(datum as object, xVal, yVal, event.currentTarget);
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
                          x={(xScale(xKey) as number) + cellPadding / 2}
                          y={(yScale(yKey) as number) + cellPadding / 2}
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
                          aria-label={`${formatYTick(yKey)}, ${formatXTick(xKey)}: ${shownValue}`}
                          onPointerEnter={!closed ? showCell : undefined}
                          onPointerLeave={!closed ? handleCellLeave : undefined}
                          onFocus={!closed ? focusCell : undefined}
                          onBlur={!closed ? handleCellLeave : undefined}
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
