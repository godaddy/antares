import {
  cssPixelValue,
  GRID_BOUNDARY,
  type TablePinningAdapter,
  type TablePinningMeasurement,
  type TablePinningOptions
} from './table-pinning.ts';

/** Returns descendants belonging to this grid, excluding nested grids. */
function gridElements<T extends Element>(grid: HTMLElement, selector: string): T[] {
  return Array.from(grid.querySelectorAll<T>(selector)).filter((element) => element.closest(GRID_BOUNDARY) === grid);
}

const virtualStickyRows = '[role="presentation"] > [role="row"]';

interface VirtualRowCandidate {
  wrapper: HTMLElement;
  position: number;
}

/** Creates a pinning adapter for React Aria's virtualized grid renderer. */
export function createVirtualizedTablePinningAdapter(
  grid: HTMLElement,
  { stickyHeader, pinnedRows }: TablePinningOptions
): TablePinningAdapter {
  let pinnedRowsInDom: HTMLElement[] = [];

  function measure(): TablePinningMeasurement {
    const headerCells = gridElements<HTMLElement>(grid, '[role="columnheader"][aria-colindex]');
    const headerGroup = headerCells[0]?.closest('[role="rowgroup"]') ?? null;
    const headerLayer = stickyHeader ? (headerGroup?.parentElement as HTMLElement | null) : null;
    const currentRows = findPinnedRows(grid, headerGroup, pinnedRows);

    for (const previousRow of pinnedRowsInDom) {
      if (!currentRows.includes(previousRow)) clearVirtualPinnedRow(previousRow);
    }
    const lastRow = currentRows.at(-1);
    for (const row of currentRows) {
      row.toggleAttribute('data-table-pinned-row', true);
      row.toggleAttribute('data-pin-bottom', row === lastRow);
    }
    grid.toggleAttribute('data-pinned-row-group', currentRows.length > 0);
    pinnedRowsInDom = currentRows;

    const layers = [...(headerLayer ? [headerLayer] : []), ...currentRows];
    const pinnedHeight = layers.reduce((height, layer) => height + layer.offsetHeight, 0);
    const content = grid.querySelector(':scope > [role="presentation"]');
    const observedElements = [
      ...headerCells,
      ...currentRows,
      ...(headerLayer ? [headerLayer] : []),
      ...(content ? [content] : [])
    ];

    return {
      layers,
      observedElements,
      pinnedHeight
    };
  }

  function cleanup() {
    for (const row of pinnedRowsInDom) clearVirtualPinnedRow(row);
    pinnedRowsInDom = [];
    grid.removeAttribute('data-pinned-row-group');
  }

  return { measure, cleanup };
}

function findPinnedRows(grid: HTMLElement, headerGroup: Element | null, pinnedRows: number) {
  if (pinnedRows <= 0) return [];

  const candidates: VirtualRowCandidate[] = [];
  for (const row of gridElements<HTMLElement>(grid, virtualStickyRows)) {
    const wrapper = row.parentElement;
    const group = row.closest('[role="rowgroup"]');
    if (wrapper?.style.position !== 'sticky' || !group?.parentElement || group === headerGroup) continue;

    const firstCell = row.querySelector(':scope > :first-child > :is([role="gridcell"], [role="rowheader"])');
    if (firstCell?.hasAttribute('data-detail')) continue;

    const groupTop = cssPixelValue((group.parentElement as HTMLElement).style.top);
    const rowTop = cssPixelValue(wrapper.style.top);
    candidates.push({ wrapper, position: groupTop + rowTop });
  }
  candidates.sort((left, right) => left.position - right.position);
  return candidates.slice(0, pinnedRows).map(({ wrapper }) => wrapper);
}

function clearVirtualPinnedRow(row: HTMLElement) {
  row.removeAttribute('data-table-pinned-row');
  row.removeAttribute('data-pin-bottom');
}
