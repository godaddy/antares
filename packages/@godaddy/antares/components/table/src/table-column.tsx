import { forwardRef, useContext, type ReactNode } from 'react';
import {
  Column as RACColumn,
  DEFAULT_SLOT,
  composeRenderProps,
  type ColumnProps as RACColumnProps
} from 'react-aria-components';
import { IconContext } from '#components/icon';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

const sortIconContext = {
  slots: {
    [DEFAULT_SLOT]: {},
    sort: {
      className: styles.sortIcon,
      'aria-hidden': true
    }
  }
};

/** Adds the sort-arrow treatment while preserving context for the other header icons. */
function SortableColumnContent({ children }: { children: ReactNode }) {
  const inherited = useContext(IconContext);
  const slots = inherited && 'slots' in inherited ? inherited.slots : undefined;
  const value = inherited
    ? {
        slots: {
          [DEFAULT_SLOT]: 'slots' in inherited ? {} : inherited,
          ...slots,
          sort: sortIconContext.slots.sort
        }
      }
    : sortIconContext;

  return (
    <IconContext.Provider value={value}>
      <span className={styles.columnContent}>{children}</span>
    </IconContext.Provider>
  );
}

export interface TableColumnProps extends Omit<RACColumnProps, 'allowsSorting'> {
  /**
   * Enable React Aria's sorting interaction. Place an `Icon` in the `sort` slot after the label, then handle
   * `onSortChange` on the table.
   * @default false
   */
  allowsSorting?: boolean;

  /**
   * Logical alignment of the header content. A composed sort icon follows its label.
   * @default 'start'
   */
  align?: 'start' | 'center' | 'end';
}

/**
 * Defines a column in a table header. For sortable columns, place an `Icon` in the
 * `sort` slot after the label. Handle `onSortChange` on the table to reorder the rows.
 *
 * @param props - {@link TableColumnProps}
 *
 * @example
 * ```tsx
 * import { Icon, TableColumn } from '@godaddy/antares';
 *
 * <TableColumn id="name" isRowHeader allowsSorting>
 *   Name
 *   <Icon slot="sort" icon="arrow-down" />
 * </TableColumn>
 * ```
 */
export const TableColumn = forwardRef<HTMLTableCellElement | HTMLDivElement, TableColumnProps>(function TableColumn(
  { align = 'start', children, className, isRowHeader, ...props },
  ref
) {
  return (
    <RACColumn
      {...props}
      ref={ref}
      isRowHeader={isRowHeader}
      className={composeClassName(className, styles.column)}
      data-align={align}
      data-table-row-header={isRowHeader || undefined}
    >
      {composeRenderProps(children, (label, { allowsSorting }) =>
        allowsSorting ? <SortableColumnContent>{label}</SortableColumnContent> : label
      )}
    </RACColumn>
  );
});
