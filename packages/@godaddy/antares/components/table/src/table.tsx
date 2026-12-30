import { forwardRef, useContext, useMemo, useRef } from 'react';
import {
  CollectionRendererContext,
  Provider as RACProvider,
  ResizableTableContainer,
  Table as RACTable,
  TableContext as RACTableContext,
  useSlottedContext,
  type TableProps as RACTableProps
} from 'react-aria-components';
import { mergeRefs } from '@react-aria/utils';
import { Box, type BoxProps } from '#components/layout/box';
import { SizeProvider, useDeclaredSize, type ScaleSize } from '#components/size-provider';
import { composeClassName } from '#utils/render-props.ts';
import { TableLayoutContext } from './table-layout-context.ts';
import { useTableHorizontalScrollbar } from './use-table-horizontal-scrollbar.ts';
import { useTableStickyLayout } from './use-table-sticky-layout.ts';
import styles from './index.module.css';

export interface TableProps extends Omit<RACTableProps, 'dragAndDropHooks'> {
  /**
   * Cell density. Inherits the nearest SizeProvider when omitted, or uses medium when none is declared.
   * @default 'md'
   */
  size?: ScaleSize;

  /**
   * Layout and scroll event props for the surrounding Box. Set `style.maxBlockSize` or `style.blockSize`
   * for local scrolling. Standard sends native scroll events to the Box. Virtualized sends them to the grid.
   */
  containerProps?: Pick<BoxProps<'div'>, 'alignSelf' | 'className' | 'flex' | 'gridArea' | 'onScroll' | 'style'>;

  /**
   * Keeps the header visible while scrolling the table or its enclosing surface.
   * @default true
   */
  stickyHeader?: boolean;

  /**
   * Number of leading columns to pin, including the selection column.
   * @default 0
   */
  pinnedColumns?: number;

  /**
   * Pins this many leading body rows. Rows with `variant="detail"` on their first cell are skipped.
   * @default 0
   */
  pinnedRows?: number;
}

/**
 * Displays records in a named grid. Mark the column that identifies each row with `isRowHeader`.
 *
 * Use `containerProps` to style the surrounding Box. The forwarded ref points to the grid.
 *
 * @param props - {@link TableProps}
 *
 * @example
 * ```tsx
 * import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@godaddy/antares';
 *
 * <Table aria-label="Subscriptions">
 *   <TableHeader>
 *     <TableColumn id="name" isRowHeader>Name</TableColumn>
 *     <TableColumn id="plan">Plan</TableColumn>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow id="account-1">
 *       <TableCell>Andrea</TableCell>
 *       <TableCell>Standard</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 */
export const Table = forwardRef<HTMLTableElement | HTMLDivElement, TableProps>(function Table(
  { className, containerProps, size, stickyHeader = true, pinnedColumns = 0, pinnedRows = 0, ...tableProps },
  ref
) {
  const density = useDeclaredSize(size) ?? 'md';
  const { isVirtualized } = useContext(CollectionRendererContext);
  const { dir } = tableProps;
  const { className: containerClassName, ...containerLayout } = containerProps ?? {};
  const { blockSize, maxBlockSize } = containerLayout.style ?? {};
  const tableContext = useSlottedContext(RACTableContext, tableProps.slot);
  const scrollLabel = (tableProps['aria-label'] ?? tableContext?.['aria-label'])?.trim() || undefined;
  const scrollLabelledBy = (tableProps['aria-labelledby'] ?? tableContext?.['aria-labelledby'])?.trim() || undefined;

  // Standard scrolls the Box. Virtualizer scrolls the grid itself.
  const tableRef = useRef<HTMLTableElement | HTMLDivElement>(null);
  const mergedTableRef = useMemo(() => mergeRefs(tableRef, ref), [tableRef, ref]);
  const scrollportRef = useRef<HTMLDivElement>(null);
  const scrollOwnerRef = isVirtualized ? tableRef : scrollportRef;
  const bounded = (maxBlockSize != null && maxBlockSize !== 'none') || (blockSize != null && blockSize !== 'auto');

  const layoutSettings = useMemo(
    () => ({
      density,
      stickyHeader,
      pinnedColumns,
      pinnedRows
    }),
    [density, pinnedRows, stickyHeader, pinnedColumns]
  );

  useTableStickyLayout({
    tableRef,
    scrollOwnerRef,
    stickyHeader,
    pinnedColumns,
    pinnedRows,
    bounded,
    virtualized: isVirtualized === true
  });

  const { scrollbarRef, insetRef } = useTableHorizontalScrollbar(scrollOwnerRef, tableRef, dir);

  const grid = (
    <RACTable
      {...tableProps}
      ref={mergedTableRef}
      data-size={density}
      data-page-scroll={!bounded || undefined}
      data-virtualized={isVirtualized || undefined}
      data-sticky-header={stickyHeader || undefined}
      className={composeClassName(className, styles.table)}
    />
  );

  return (
    <SizeProvider size={density}>
      {isVirtualized ? (
        <RACProvider values={[[TableLayoutContext, layoutSettings]]}>
          <Box
            {...containerLayout}
            as={ResizableTableContainer}
            slot={null}
            dir={dir}
            className={composeClassName(
              containerClassName,
              'react-aria-ResizableTableContainer',
              bounded && styles.boundedVirtualContainer
            )}
          >
            {grid}
          </Box>
        </RACProvider>
      ) : (
        <Box
          {...containerLayout}
          ref={scrollportRef}
          slot={null}
          className={composeClassName(containerClassName, styles.scrollport)}
          data-page-scroll={!bounded || undefined}
          dir={dir}
        >
          {grid}
        </Box>
      )}
      <div
        ref={scrollbarRef}
        className={styles.horizontalScrollbar}
        dir={dir}
        aria-label={scrollLabel}
        aria-labelledby={scrollLabelledBy}
        role={scrollLabel || scrollLabelledBy ? 'region' : undefined}
        tabIndex={0}
        hidden
      >
        <div aria-hidden="true" />
      </div>
      <span ref={insetRef} className={styles.horizontalScrollbarInset} aria-hidden="true" />
    </SizeProvider>
  );
});
