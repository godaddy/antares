import { createContext } from 'react';

export interface TableLayoutSettings {
  stickyHeader?: boolean;
  pinnedColumns?: number;
  pinnedRows?: number;
}

export const TableLayoutContext = createContext<TableLayoutSettings | null>(null);
