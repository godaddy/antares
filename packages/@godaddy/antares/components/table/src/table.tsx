import { forwardRef, useContext, useMemo, type CSSProperties, type RefObject } from 'react';
import {
  CollectionRendererContext,
  ResizableTableContainer,
  Table as RACTable,
  composeRenderProps,
  type TableProps as RACTableProps
} from 'react-aria-components';
import { SizeProvider, useDeclaredSize, type ScaleSize } from '#components/size-provider';
import { composeClassName } from '#utils/render-props.ts';
import { ScrollSurface } from './scroll-surface.tsx';
import { TableLayoutContext } from './table-layout-context.ts';
import styles from './table.module.css';

export interface TableProps extends Omit<RACTableProps, 'dragAndDropHooks'> {
  /** Cell density. Inherits the nearest SizeProvider and defaults to Medium. */
  size?: ScaleSize;

  /** Keep the headers visible while scrolling. Defaults to true. */
  stickyHeader?: boolean;

  /** Number of leading columns to request as pinned, including the selection column. */
  pinnedColumns?: number;

  /** Number of leading body rows to keep above the moving rows. */
  pinnedRows?: number;

  /** Maximum block size when the table needs to scroll within its own panel. */
  maxBlockSize?: CSSProperties['maxBlockSize'];

  /** Footer covering the lower edge of the outer dialog scroll region. */
  footerRef?: RefObject<HTMLElement | null>;

  /** Localized accessible name for the auxiliary horizontal scrollbar. */
  scrollbarLabel?: string;
}

/** A named data grid with rows, columns and composed Antares controls. */
export const Table = forwardRef<HTMLTableElement | HTMLDivElement, TableProps>(function Table(
  {
    className,
    size,
    stickyHeader = true,
    pinnedColumns = 0,
    pinnedRows = 0,
    maxBlockSize,
    footerRef,
    scrollbarLabel,
    style,
    ...props
  },
  ref
) {
  const density = useDeclaredSize(size) ?? 'md';
  const { isVirtualized } = useContext(CollectionRendererContext);
  const layoutSettings = useMemo(
    () => ({ stickyHeader, pinnedColumns, pinnedRows }),
    [stickyHeader, pinnedColumns, pinnedRows]
  );
  const grid = (
    <RACTable
      {...props}
      ref={ref}
      style={
        isVirtualized && maxBlockSize != null
          ? composeRenderProps(style, (value) => ({ ...value, maxBlockSize }))
          : style
      }
      data-size={density}
      data-virtualized={isVirtualized || undefined}
      className={composeClassName(className, styles.table)}
    />
  );

  return (
    <SizeProvider size={density}>
      <ScrollSurface
        virtualized={isVirtualized}
        dir={props.dir}
        {...{ stickyHeader, pinnedColumns, pinnedRows, maxBlockSize, footerRef, scrollbarLabel }}
      >
        {isVirtualized ? (
          <TableLayoutContext.Provider value={layoutSettings}>
            <ResizableTableContainer>{grid}</ResizableTableContainer>
          </TableLayoutContext.Provider>
        ) : (
          grid
        )}
      </ScrollSurface>
    </SizeProvider>
  );
});
