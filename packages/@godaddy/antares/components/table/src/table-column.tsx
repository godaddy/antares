import { forwardRef } from 'react';
import {
  Column as RACColumn,
  DEFAULT_SLOT,
  Provider as RACProvider,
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
        allowsSorting ? (
          <RACProvider values={[[IconContext, sortIconContext]]}>
            <span className={styles.columnContent}>{label}</span>
          </RACProvider>
        ) : (
          label
        )
      )}
    </RACColumn>
  );
});
