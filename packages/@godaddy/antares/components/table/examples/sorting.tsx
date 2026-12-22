import {
  Icon,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  type TableProps
} from '@godaddy/antares';
import { useState } from 'react';

const accounts = [
  { id: 'andrea', name: 'Andrea', age: 45, fee: 5 },
  { id: 'bryan', name: 'Bryan', age: 32, fee: 10 },
  { id: 'kelly', name: 'Kelly', age: 47, fee: 5 },
  { id: 'queen', name: 'Queen', age: 23, fee: 8 },
  { id: 'royce', name: 'Royce', age: 86, fee: 10 }
];

/**
 * Set `allowsSorting` on sortable columns. Use `sortDescriptor` and `onSortChange` to order the rows, and place an
 * `Icon` with `slot="sort"` after the column label to show the sort direction.
 * @order 8
 */
export function SortingExample() {
  const [sort, setSort] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });
  const sorted = [...accounts].sort(function compareAccounts(a, b) {
    const comparison = sort.column === 'name' ? a.name.localeCompare(b.name) : a.fee - b.fee;
    return sort.direction === 'ascending' ? comparison : -comparison;
  });
  const sortIcon = (column: string) =>
    sort.column === column && sort.direction === 'descending' ? 'arrow-up' : 'arrow-down';

  return (
    <Table aria-label="Sortable accounts" sortDescriptor={sort} onSortChange={setSort}>
      <TableHeader>
        <TableColumn id="name" isRowHeader allowsSorting>
          Name
          <Icon slot="sort" icon={sortIcon('name')} />
        </TableColumn>
        <TableColumn id="age" align="end">
          Age
        </TableColumn>
        <TableColumn id="fee" align="end" allowsSorting>
          Monthly fee
          <Icon slot="sort" icon={sortIcon('fee')} />
        </TableColumn>
      </TableHeader>
      <TableBody items={sorted}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>{account.name}</TableCell>
            <TableCell align="end">{account.age}</TableCell>
            <TableCell align="end">${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
