import { forwardRef } from 'react';
import { Column as RACColumn, composeRenderProps, type ColumnProps as RACColumnProps } from 'react-aria-components';
import { Icon } from '#components/icon';
import { composeClassName } from '#utils/render-props.ts';
import styles from './table-column.module.css';

export interface TableColumnProps extends RACColumnProps {
  /** Logical alignment of the header label. Match the data cells in the column. */
  align?: 'start' | 'center' | 'end';
}

/** A column header whose sorting interaction and state come from the collection. */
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
      {composeRenderProps(children, (label, { allowsSorting, sortDirection }) => (
        <>
          {label}
          {allowsSorting && (
            <Icon
              aria-hidden="true"
              icon={sortDirection === 'ascending' ? 'arrow-up' : 'arrow-down'}
              className={styles.arrow}
            />
          )}
        </>
      ))}
    </RACColumn>
  );
});
