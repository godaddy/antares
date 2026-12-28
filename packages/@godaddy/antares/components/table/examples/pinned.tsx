import {
  Box,
  Checkbox,
  Icon,
  Tag,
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
  { id: 'royce', name: 'Royce', age: 86, fee: 10 },
  { id: 'steven', name: 'Steven', age: 53, fee: 5 },
  { id: 'tran', name: 'Tran', age: 29, fee: 10 },
  { id: 'veronica', name: 'Veronica', age: 43, fee: 8 },
  { id: 'zachary', name: 'Zachary', age: 32, fee: 10 }
];

/**
 * Set `pinnedRows={1}` and `pinnedColumns={2}` to keep the first row, selection column, and name column visible
 * while scrolling.
 * @order 6
 */
export function PinnedExample({
  pinnedColumns = 2,
  pinnedRows = 1
}: Pick<TableProps, 'pinnedColumns' | 'pinnedRows'> = {}) {
  const [sort, setSort] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });
  const sorted = [...accounts].sort(function compareAccounts(a, b) {
    const comparison =
      sort.column === 'name' ? a.name.localeCompare(b.name) : sort.column === 'age' ? a.age - b.age : a.fee - b.fee;
    return sort.direction === 'ascending' ? comparison : -comparison;
  });
  const sortIcon = (column: string) =>
    sort.column === column && sort.direction === 'descending' ? 'arrow-up' : 'arrow-down';

  return (
    <Box style={{ maxWidth: '28rem' }}>
      <Table
        aria-label="Account renewals"
        pinnedColumns={pinnedColumns}
        pinnedRows={pinnedRows}
        selectionMode="multiple"
        sortDescriptor={sort}
        onSortChange={setSort}
        containerProps={{ style: { maxBlockSize: '13rem' } }}
        style={{ minWidth: '35rem' }}
      >
        <TableHeader>
          <TableColumn id="select" aria-label="Selection">
            <Checkbox slot="selection" />
          </TableColumn>
          <TableColumn id="name" isRowHeader allowsSorting>
            Name
            <Icon slot="sort" icon={sortIcon('name')} />
          </TableColumn>
          <TableColumn id="age" align="end" allowsSorting>
            Age
            <Icon slot="sort" icon={sortIcon('age')} />
          </TableColumn>
          <TableColumn id="status">Status</TableColumn>
          <TableColumn id="fee" align="end" allowsSorting>
            Monthly fee
            <Icon slot="sort" icon={sortIcon('fee')} />
          </TableColumn>
        </TableHeader>
        <TableBody items={sorted}>
          {(item) => (
            <TableRow id={item.id} textValue={item.name}>
              <TableCell>
                <Checkbox slot="selection" />
              </TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell align="end">{item.age}</TableCell>
              <TableCell>
                <Tag>Good</Tag>
              </TableCell>
              <TableCell align="end">${item.fee}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Box>
  );
}
