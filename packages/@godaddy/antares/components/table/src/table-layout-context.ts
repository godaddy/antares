import { createContext } from 'react';
import type { ScaleSize } from '#components/size-provider';

/** Settings that Antares Table adds to React Aria's virtual table layout. */
export interface TableLayoutSettings {
  /** Keep the header visible while scrolling the table or its enclosing surface. */
  stickyHeader?: boolean;

  /** Request this many leading columns, including the selection column when present. Defaults to zero. */
  pinnedColumns?: number;

  /** Keep this many leading body rows visible while scrolling. Detail rows are skipped. Defaults to zero. */
  pinnedRows?: number;
}

interface TableLayoutContextValue extends TableLayoutSettings {
  density: ScaleSize;
}

/**
 * Shares Antares table settings with its virtual layout. The provider exists only for virtualized
 * rendering, so a null value means that no table overrides are available.
 */
export const TableLayoutContext = createContext<TableLayoutContextValue | null>(null);
