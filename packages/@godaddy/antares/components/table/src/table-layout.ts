import { useContext, useMemo } from 'react';
import {
  TableLayout as RACTableLayout,
  type Key,
  type TableLayoutProps as RACTableLayoutProps
} from 'react-aria-components';
import type { ScaleSize } from '#components/size-provider';
import { TableLayoutContext, type TableLayoutSettings } from './table-layout-context.ts';
import { pinCount } from './table-pinning.ts';

/** React Aria sizing options and the pinning settings supplied by Antares Table. */
export interface TableLayoutOptions extends RACTableLayoutProps, TableLayoutSettings {}

interface LayoutOptions extends TableLayoutOptions {
  density?: ScaleSize;
}

type LayoutUpdateContext = Parameters<RACTableLayout<unknown, LayoutOptions>['update']>[0];
type LayoutViewport = Parameters<RACTableLayout<unknown, LayoutOptions>['getVisibleLayoutInfos']>[0];
type VisibleLayoutInfo = ReturnType<RACTableLayout<unknown, LayoutOptions>['getVisibleLayoutInfos']>[number];
type StickyColumnNode = Parameters<RACTableLayout<unknown>['isStickyColumn']>[0];
type HeaderLayout = ReturnType<RACTableLayout<unknown>['buildTableHeader']>;
type RowGroupArguments = Parameters<RACTableLayout<unknown>['buildRowGroup']>;
type RowGroupLayout = ReturnType<RACTableLayout<unknown>['buildRowGroup']>;

/** Leaves sticky layer ordering to the table's CSS rules. */
function removeLayoutZIndex(layoutInfo: { zIndex: number }) {
  Reflect.deleteProperty(layoutInfo, 'zIndex');
}

/** Combines RAC sizing options with settings provided by the Antares Table. */
function useTableLayoutOptions(base: RACTableLayoutProps): LayoutOptions {
  const settings = useContext(TableLayoutContext);
  return useMemo(() => ({ ...base, ...settings }), [base, settings]);
}

/**
 * Lays out a virtualized table with {@link TableLayoutOptions}. Each mounted row includes all columns so its height
 * accounts for content outside the horizontal viewport. This relies on RAC collection row keys and
 * layout nodes for mounted cells, so recheck it when upgrading React Aria Components.
 *
 * Set `pinnedRows`, `pinnedColumns` and `stickyHeader` on the nested table.
 *
 * @example
 * ```tsx
 * import { Table, TableBody, TableCell, TableColumn, TableHeader, TableLayout, TableRow, Virtualizer } from '@godaddy/antares';
 *
 * const accounts = [{ id: 'account-1', name: 'Andrea', plan: 'Standard' }];
 *
 * <Virtualizer layout={TableLayout} layoutOptions={{ estimatedRowHeight: 49 }}>
 *   <Table aria-label="Subscriptions" pinnedColumns={1}>
 *     <TableHeader>
 *       <TableColumn id="name" isRowHeader>Name</TableColumn>
 *       <TableColumn id="plan">Plan</TableColumn>
 *     </TableHeader>
 *     <TableBody items={accounts}>
 *       {account => (
 *         <TableRow id={account.id}>
 *           <TableCell>{account.name}</TableCell>
 *           <TableCell>{account.plan}</TableCell>
 *         </TableRow>
 *       )}
 *     </TableBody>
 *   </Table>
 * </Virtualizer>
 * ```
 */
export class TableLayout extends RACTableLayout<unknown, LayoutOptions> {
  private pinnedColumnIndices = new Set<number>();
  private pinnedBodyRowCount = 0;
  private stickyHeader = true;
  private density: LayoutOptions['density'];
  private rowCollection: typeof this.collection | undefined;
  private rowKeys: Key[] = [];

  override useLayoutOptions(): LayoutOptions {
    return useTableLayoutOptions(super.useLayoutOptions());
  }

  override shouldInvalidateLayoutOptions(next: LayoutOptions, previous: LayoutOptions) {
    return (
      next.density !== previous.density ||
      next.pinnedColumns !== previous.pinnedColumns ||
      next.pinnedRows !== previous.pinnedRows ||
      next.stickyHeader !== previous.stickyHeader ||
      super.shouldInvalidateLayoutOptions(next, previous)
    );
  }

  /** Invalidates cached cells when their pinning changes and lets height-only updates settle. */
  override update(context: LayoutUpdateContext) {
    const options = context.layoutOptions ?? {};
    const densityChanged = options.density !== this.density;

    this.density = options.density;
    this.pinnedBodyRowCount = pinCount(options.pinnedRows ?? 0, Infinity);
    this.stickyHeader = options.stickyHeader ?? true;
    const pinnedColumnsChanged = this.updatePinnedColumns(options.pinnedColumns ?? 0);

    const rowOrderChanged = this.updateRowOrder();
    // Height-only updates in page flow can settle using measured rows. Changes to density or row
    // order still need to rebuild cached positions. A column pin change also invalidates RAC’s cached sticky cells.
    const heightOnlyChanged = context.heightChanged && !context.widthChanged;
    super.update({
      ...context,
      sizeChanged:
        pinnedColumnsChanged || densityChanged || rowOrderChanged || (context.sizeChanged && !heightOnlyChanged)
    });
  }

  /** Pins a cell only when its entire column span is inside the pinned region. */
  protected override isStickyColumn(node: StickyColumnNode) {
    const start = node.colIndex ?? node.index;
    const end = start + (node.colSpan ?? 1);
    for (let index = start; index < end; index++) {
      if (!this.pinnedColumnIndices.has(index)) return false;
    }
    return true;
  }

  /** Configures the header wrapper while preserving RAC's header construction. */
  protected override buildTableHeader(): HeaderLayout {
    const header = super.buildTableHeader();
    header.layoutInfo.allowOverflow = true;
    header.layoutInfo.isSticky = this.stickyHeader;
    removeLayoutZIndex(header.layoutInfo);
    return header;
  }

  /** Allows cell content to overflow the row-group wrapper for sticky columns. */
  protected override buildRowGroup(y: RowGroupArguments[0], node: RowGroupArguments[1]): RowGroupLayout {
    const group = super.buildRowGroup(y, node);
    group.layoutInfo.allowOverflow = true;
    return group;
  }

  /**
   * Returns the visible table layout, measuring complete rows across all columns and then applying
   * Antares pinning to the rows that RAC placed in its visible window.
   */
  override getVisibleLayoutInfos(rect: LayoutViewport): VisibleLayoutInfo[] {
    const visible = this.getVisibleInfosAcrossAllColumns(rect);
    this.matchColumnHeightsToHeaderRows(visible);

    const pinned = this.pinnedBodyRowCount > 0 && rect.height > 1 ? this.pinLeadingRows(visible) : visible;
    for (const info of pinned) removeLayoutZIndex(info);
    return pinned;
  }

  private updatePinnedColumns(requestedCount: number) {
    const columnCount = pinCount(requestedCount, this.collection.columns.length);
    const indices = this.collection.columns.slice(0, columnCount).map((column) => column.index);
    if (
      indices.length === this.pinnedColumnIndices.size &&
      indices.every((index) => this.pinnedColumnIndices.has(index))
    ) {
      return false;
    }
    this.pinnedColumnIndices = new Set(indices);
    return true;
  }

  /**
   * Tracks row keys when RAC replaces the collection, allowing sorting to invalidate cached layout
   * positions while preserving measurements for updates that only change the collection instance.
   */
  private updateRowOrder(): boolean {
    if (this.collection === this.rowCollection) return false;

    const rowKeys = Array.from(this.collection.getChildren?.(this.collection.body.key) ?? [])
      .filter((row) => row.type === 'item')
      .map((row) => row.key);
    const rowOrderChanged =
      rowKeys.length !== this.rowKeys.length || rowKeys.some((key, index) => key !== this.rowKeys[index]);

    this.rowCollection = this.collection;
    this.rowKeys = rowKeys;
    return rowOrderChanged;
  }

  /** Expands the horizontal request so RAC can measure each rendered row across every column. */
  private getVisibleInfosAcrossAllColumns(rect: LayoutViewport): VisibleLayoutInfo[] {
    const fullTableRect = rect.copy();
    fullTableRect.x = 0;
    fullTableRect.width = Math.max(fullTableRect.width, this.getContentSize().width);
    return super.getVisibleLayoutInfos(fullTableRect);
  }

  /** Prevents a shorter cached column from reducing the height of its header row. */
  private matchColumnHeightsToHeaderRows(layoutInfos: VisibleLayoutInfo[]) {
    const headerHeights = new Map<Key, number>();

    for (const [index, info] of layoutInfos.entries()) {
      if (info.type === 'headerrow') headerHeights.set(info.key, info.rect.height);
      if (info.type !== 'column' || info.parentKey == null) continue;

      const headerHeight = headerHeights.get(info.parentKey);
      if (headerHeight === undefined || headerHeight <= info.rect.height) continue;

      const column = info.copy();
      column.rect.height = headerHeight;
      layoutInfos[index] = column;
    }
  }

  /** Repositions leading data rows and their cells over RAC's normal visible layout. */
  private pinLeadingRows(visible: VisibleLayoutInfo[]): VisibleLayoutInfo[] {
    const byKey = new Map(visible.map((info) => [info.key, info]));
    const headerKey = this.collection.head?.key ?? 'header';
    let stickyTop = this.stickyHeader ? (this.getLayoutInfo(headerKey)?.rect.height ?? 0) : 0;
    let rowsLeftToPin = this.pinnedBodyRowCount;
    const visibleDetails: Key[] = [];

    for (const row of this.collection.getChildren?.(this.collection.body.key) ?? []) {
      if (rowsLeftToPin === 0) break;
      if (row.type !== 'item') continue;

      const firstCell = row.firstChildKey == null ? null : this.collection.getItem(row.firstChildKey);
      if (firstCell?.props?.['data-detail'] != null) {
        if (byKey.has(row.key)) visibleDetails.push(row.key);
        continue;
      }

      rowsLeftToPin--;
      if (visibleDetails.length) this.moveDetailsOutOfFlow(visibleDetails, byKey);
      visibleDetails.length = 0;

      const pinnedRow = this.placeRowInFlow(row.key, stickyTop, byKey);
      if (pinnedRow) stickyTop += pinnedRow.rect.height;
    }

    return Array.from(byKey.values());
  }

  /** Preserves wrapper flow with an offscreen sticky inset so intervening details scroll away. */
  private moveDetailsOutOfFlow(detailKeys: Key[], byKey: Map<Key, VisibleLayoutInfo>) {
    const offscreenTop = -this.getContentSize().height;
    for (const key of detailKeys) this.placeRowInFlow(key, offscreenTop, byKey);
  }

  /** Places a copied row and its copied cells at the same vertical offset. */
  private placeRowInFlow(key: Key, top: number, byKey: Map<Key, VisibleLayoutInfo>): VisibleLayoutInfo | undefined {
    const originalRow = this.getLayoutInfo(key);
    if (!originalRow) return undefined;

    const rowInfo = originalRow.copy();
    rowInfo.isSticky = true;
    rowInfo.rect.y = top;
    byKey.set(rowInfo.key, rowInfo);

    const verticalOffset = rowInfo.rect.y - originalRow.rect.y;
    for (const { layoutInfo } of this.layoutNodes.get(key)?.children ?? []) {
      const cellInfo = layoutInfo.copy();
      cellInfo.rect.y += verticalOffset;
      byKey.set(cellInfo.key, cellInfo);
    }

    return rowInfo;
  }
}
