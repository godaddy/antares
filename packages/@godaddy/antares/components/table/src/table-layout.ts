import { useContext, useMemo } from 'react';
import { TableLayout as RACTableLayout, type TableLayoutProps as RACTableLayoutProps } from 'react-aria-components';
import { TableLayoutContext, type TableLayoutSettings } from './table-layout-context.ts';

export interface TableLayoutOptions extends RACTableLayoutProps, TableLayoutSettings {}

function useTableLayoutOptions(base: RACTableLayoutProps): TableLayoutOptions {
  const settings = useContext(TableLayoutContext);
  return useMemo(() => ({ ...base, ...settings }), [base, settings]);
}

/** Retains pinned cells in a virtualized Antares grid without creating a second collection. */
export class TableLayout extends RACTableLayout<unknown, TableLayoutOptions> {
  private pinned = new Set<number>();
  private leadingRows = 0;
  private stickyHeader = true;

  override useLayoutOptions(): TableLayoutOptions {
    return useTableLayoutOptions(super.useLayoutOptions());
  }

  override shouldInvalidateLayoutOptions(next: TableLayoutOptions, previous: TableLayoutOptions) {
    return (
      next.pinnedColumns !== previous.pinnedColumns ||
      next.pinnedRows !== previous.pinnedRows ||
      next.stickyHeader !== previous.stickyHeader ||
      super.shouldInvalidateLayoutOptions(next, previous)
    );
  }

  override update(context: Parameters<RACTableLayout<unknown, TableLayoutOptions>['update']>[0]) {
    const { pinnedColumns = 0, pinnedRows = 0, stickyHeader = true, columnWidths } = context.layoutOptions ?? {};
    this.leadingRows = Math.max(0, Math.floor(pinnedRows) || 0);
    this.stickyHeader = stickyHeader;
    const columns = this.collection.columns;
    const width = this.virtualizer?.size.width ?? 0;
    const requested = columns.slice(0, Math.min(columns.length, Math.max(0, Math.floor(pinnedColumns) || 0)));
    const identifier = requested.find((column) => this.collection.rowHeaderColumnKeys.has(column.key));
    const getWidth = (column: (typeof columns)[number]) => columnWidths?.get(column.key) ?? 0;
    const reserveColumn = columns[requested.length] ?? columns.findLast((column) => column !== identifier);
    const reserve = reserveColumn ? Math.min(width, getWidth(reserveColumn)) : width;
    const budget = Math.max(0, width - reserve);
    let pinnedWidth = requested.reduce((sum, column) => sum + getWidth(column), 0);

    if (identifier && getWidth(identifier) > budget) {
      this.pinned = new Set();
    } else {
      for (let i = requested.length - 1; i >= 0 && pinnedWidth > budget; i--) {
        const column = requested[i];
        if (column === identifier) continue;
        pinnedWidth -= getWidth(column);
        requested.splice(i, 1);
      }
      this.pinned = new Set(requested.map((column) => column.index));
    }
    super.update(context);
  }

  protected override isStickyColumn(node: { index: number; colIndex?: number | null; colspan?: number }) {
    return (node.colspan ?? 1) === 1 && this.pinned.has(node.colIndex ?? node.index);
  }

  protected override buildTableHeader(): ReturnType<RACTableLayout<unknown>['buildTableHeader']> {
    const header = super.buildTableHeader();
    header.layoutInfo.allowOverflow = true;
    header.layoutInfo.isSticky = this.stickyHeader;
    header.layoutInfo.zIndex = 3;
    return header;
  }

  protected override buildHeaderRow(
    ...args: Parameters<RACTableLayout<unknown>['buildHeaderRow']>
  ): ReturnType<RACTableLayout<unknown>['buildHeaderRow']> {
    const row = super.buildHeaderRow(...args);
    row.layoutInfo.allowOverflow = true;
    return row;
  }

  protected override buildRowGroup(
    ...args: Parameters<RACTableLayout<unknown>['buildRowGroup']>
  ): ReturnType<RACTableLayout<unknown>['buildRowGroup']> {
    const group = super.buildRowGroup(...args);
    group.layoutInfo.allowOverflow = true;
    return group;
  }

  protected override buildRow(
    ...args: Parameters<RACTableLayout<unknown>['buildRow']>
  ): ReturnType<RACTableLayout<unknown>['buildRow']> {
    const row = super.buildRow(...args);
    row.layoutInfo.allowOverflow = true;
    return row;
  }

  override getVisibleLayoutInfos(rect: Parameters<RACTableLayout<unknown>['getVisibleLayoutInfos']>[0]) {
    const visible = super.getVisibleLayoutInfos(rect);
    if (!this.leadingRows || rect.height <= 1) return visible;

    const group = this.layoutNodes.get(this.collection.body.key);
    const keys = new Set(visible.map((info) => info.key));
    for (const row of group?.children?.slice(0, this.leadingRows) ?? []) {
      const info = this.getLayoutInfo(row.layoutInfo.key);
      if (!info) continue;
      info.isSticky = true;
      info.zIndex = 2;
      if (!keys.has(info.key)) visible.push(info);
      for (const cell of this.layoutNodes.get(info.key)?.children ?? []) {
        if (!keys.has(cell.layoutInfo.key)) visible.push(cell.layoutInfo);
      }
    }
    return visible;
  }
}
