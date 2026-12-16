import { createContext } from 'react';

export interface TableLayoutSettings {
  /** Keep the header visible while scrolling. Defaults to true. */
  stickyHeader?: boolean;
  /** Request this many leading columns. Defaults to zero. */
  pinnedColumns?: number;
  /** Request this many leading body rows. Defaults to zero. */
  pinnedRows?: number;
}

export const TableLayoutContext = createContext<TableLayoutSettings | null>(null);
