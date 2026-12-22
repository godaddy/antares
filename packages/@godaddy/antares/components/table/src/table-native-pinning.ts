import {
  cssPixelValue,
  pinCount,
  setStyleVariable,
  type TablePinningAdapter,
  type TablePinningMeasurement,
  type TablePinningOptions
} from './table-pinning.ts';

/** Reads a cell's explicit logical column index or continues from its preceding sibling. */
function cellColumnStart(cell: Element, nextIndex: number) {
  const index = Number(cell.getAttribute('aria-colindex')) - 1;
  return index >= 0 ? index : nextIndex;
}

/** Creates a pinning adapter for a semantic HTML table. */
export function createNativeTablePinningAdapter(
  table: HTMLTableElement,
  { stickyHeader, pinnedColumns, pinnedRows }: TablePinningOptions
): TablePinningAdapter {
  let previousTopRows: HTMLTableRowElement[] = [];
  let previousPinnedCells = new Set<HTMLTableCellElement>();

  function pinnedColumnOffsets() {
    const columns = new Map<number, HTMLTableCellElement>();
    for (const row of Array.from(table.tHead?.rows ?? [])) {
      let nextIndex = 0;
      for (const cell of Array.from(row.cells)) {
        const start = cellColumnStart(cell, nextIndex);
        if (cell.colSpan === 1) columns.set(start, cell);
        nextIndex = start + cell.colSpan;
      }
    }

    const pinned = Array.from(columns.entries())
      .sort(([left], [right]) => left - right)
      .slice(0, pinCount(pinnedColumns, columns.size));
    const offsets = new Map<number, number>();
    let offset = 0;
    for (const [position, [index, cell]] of pinned.entries()) {
      offsets.set(index, offset);
      if (position < pinned.length - 1) offset += borderBoxInlineSize(cell);
    }
    return offsets;
  }

  function leadingRows() {
    const rows: HTMLTableRowElement[] = [];
    const count = pinCount(pinnedRows, Infinity);
    if (!count) return rows;
    for (const section of table.tBodies) {
      for (const row of section.rows) {
        if (row.cells[0]?.hasAttribute('data-detail')) continue;
        rows.push(row);
        if (rows.length === count) return rows;
      }
    }
    return rows;
  }

  function applyColumns(columnOffsets: Map<number, number>) {
    const lastPinnedColumn = Array.from(columnOffsets.keys()).at(-1);
    const currentPinnedCells = new Set<HTMLTableCellElement>();
    for (const row of table.rows) {
      let nextIndex = 0;
      for (const cell of row.cells) {
        const start = cellColumnStart(cell, nextIndex);
        const end = start + cell.colSpan;
        const inline = columnOffsets.get(start);
        let pinStart = inline !== undefined;
        for (let index = start + 1; pinStart && index < end; index++) {
          pinStart = columnOffsets.has(index);
        }
        const pinEdge = pinStart && end - 1 === lastPinnedColumn;
        cell.toggleAttribute('data-pin-start', pinStart);
        cell.toggleAttribute('data-pin-edge', pinEdge);
        if (pinStart) currentPinnedCells.add(cell);
        if (pinStart && inline !== undefined && inline > 0) {
          setStyleVariable(cell, '--_table-pin-start', `${inline}px`);
        } else {
          cell.style.removeProperty('--_table-pin-start');
        }
        nextIndex = end;
      }
    }
    for (const cell of previousPinnedCells) {
      if (currentPinnedCells.has(cell)) continue;
      cell.removeAttribute('data-pin-start');
      cell.removeAttribute('data-pin-edge');
      cell.style.removeProperty('--_table-pin-start');
    }
    previousPinnedCells = currentPinnedCells;
  }

  function measure(): TablePinningMeasurement {
    const headerRows = Array.from(table.tHead?.rows ?? []);
    const headerCells = headerRows.flatMap((row) => Array.from(row.cells));
    const header = stickyHeader ? table.tHead : null;
    const body = leadingRows();
    const topRows = header ? [...headerRows, ...body] : body;
    const columnOffsets = pinnedColumns > 0 ? pinnedColumnOffsets() : null;
    const offsets = new Map<HTMLTableRowElement, number>();
    let pinnedHeight = 0;
    for (const row of topRows) {
      offsets.set(row, pinnedHeight);
      pinnedHeight += Number.parseFloat(getComputedStyle(row).blockSize) || row.offsetHeight;
    }

    // Finish measuring before changing sticky markers or custom properties.
    for (const row of previousTopRows) {
      if (!offsets.has(row)) clearTopRow(row);
    }
    const lastRow = topRows.at(-1);
    for (const [row, top] of offsets) {
      const isBody = row.parentElement !== table.tHead;
      row.toggleAttribute('data-pin-top', isBody);
      row.toggleAttribute('data-pin-bottom', row === lastRow);
      if (isBody) setStyleVariable(row, '--_table-pin-top', `${top}px`);
    }
    previousTopRows = topRows;
    if (columnOffsets) applyColumns(columnOffsets);
    const layers = header ? [header, ...body] : body;
    return { layers, observedElements: [...headerCells, ...layers], pinnedHeight };
  }

  function cleanup() {
    for (const row of previousTopRows) clearTopRow(row);
    previousTopRows = [];
    if (pinnedColumns > 0) applyColumns(new Map());
  }

  return { measure, cleanup };
}

function borderBoxInlineSize(cell: HTMLTableCellElement) {
  const style = getComputedStyle(cell);
  const inlineSize = Number.parseFloat(style.inlineSize);
  if (Number.isFinite(inlineSize)) {
    if (style.boxSizing === 'border-box') return inlineSize;
    return (
      inlineSize +
      cssPixelValue(style.paddingInlineStart) +
      cssPixelValue(style.paddingInlineEnd) +
      cssPixelValue(style.borderInlineStartWidth) +
      cssPixelValue(style.borderInlineEndWidth)
    );
  }
  return cell.offsetWidth;
}

function clearTopRow(row: HTMLTableRowElement) {
  row.removeAttribute('data-pin-top');
  row.removeAttribute('data-pin-bottom');
  row.style.removeProperty('--_table-pin-top');
}
