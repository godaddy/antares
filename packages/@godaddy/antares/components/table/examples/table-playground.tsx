import {
  Checkbox,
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

type Controls = Pick<TableProps, 'size' | 'stickyHeader' | 'pinnedColumns' | 'pinnedRows' | 'maxBlockSize' | 'dir'>;

/** Sorting changes the collection order. Selection stays with the account id. */
export function PlaygroundExample(props: Controls) {
  const [sort, setSort] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });
  const sorted = [...accounts].sort(function compareAccounts(a, b) {
    const comparison =
      sort.column === 'name' ? a.name.localeCompare(b.name) : sort.column === 'age' ? a.age - b.age : a.fee - b.fee;
    return sort.direction === 'ascending' ? comparison : -comparison;
  });
  return (
    <Table
      aria-label="Account renewals"
      {...props}
      selectionMode="multiple"
      sortDescriptor={sort}
      onSortChange={setSort}
      style={{ minWidth: '35rem' }}
    >
      <TableHeader>
        <TableColumn id="select" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="name" isRowHeader allowsSorting>
          Name
        </TableColumn>
        <TableColumn id="age" align="end" allowsSorting>
          Age
        </TableColumn>
        <TableColumn id="status">Status</TableColumn>
        <TableColumn id="fee" align="end" allowsSorting>
          Monthly fee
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
              <Tag size={props.size}>Good</Tag>
            </TableCell>
            <TableCell align="end">${item.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
