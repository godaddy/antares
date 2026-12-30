/**
 * Pinning markers consumed by the table stylesheet.
 * The native adapter marks leading body rows with data-pin-top and --_table-pin-top.
 * It marks fixed cells with data-pin-start and --_table-pin-start, and the trailing one with data-pin-edge.
 * The virtual adapter marks mounted row wrappers with data-table-pinned-row and sets data-pinned-row-group on the grid.
 * Both adapters mark the last fixed layer's row with data-pin-bottom and clear their own markers.
 * The sticky hook owns the scroll states, --_table-pin-release, --_table-outer-pin-offset and scroll padding.
 */
/** Geometry measured by either Antares table renderer for the shared sticky-layout hook. */
export interface TablePinningMeasurement {
  /** Sticky layers used to release the pinned group at the end of a page-flow table. */
  layers: HTMLElement[];

  /** Additional elements whose size can affect the pinned geometry. */
  observedElements: Element[];

  /** Total block size occupied by the header and pinned rows. */
  pinnedHeight: number;
}

/** A renderer-specific adapter that measures pins and removes the markers it owns. */
export interface TablePinningAdapter {
  /** Measures the current DOM and applies the renderer's sticky markers. */
  measure(): TablePinningMeasurement;

  /** Removes every marker and inline property applied by this adapter. */
  cleanup(): void;
}

/** Shared settings used to build native and virtualized pinning adapters. */
export interface TablePinningOptions {
  /** Whether the table header participates in the pinned group. */
  stickyHeader: boolean;

  /** Requested number of leading columns. */
  pinnedColumns: number;

  /** Requested number of leading body rows, excluding detail rows. */
  pinnedRows: number;
}

/** Restricts a requested pin count to the available items. */
export function pinCount(value: number, limit: number) {
  return Math.max(0, Math.min(limit, Math.floor(value) || 0));
}

/** Sets a custom property only when its value changes. */
export function setStyleVariable(element: HTMLElement, property: string, value: string) {
  if (element.style.getPropertyValue(property) !== value) element.style.setProperty(property, value);
}

/** Reads a CSS pixel value and treats non-numeric values as zero. */
export function cssPixelValue(value: string) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export const GRID_BOUNDARY = '[role="grid"], [role="treegrid"]';
