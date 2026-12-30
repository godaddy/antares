import { Checkbox, Tag, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

const accounts = [
  { id: 'andrea', name: 'Andrea', age: 45, fee: 5 },
  { id: 'bryan', name: 'Bryan', age: 32, fee: 10 },
  { id: 'kelly', name: 'Kelly', age: 47, fee: 5 },
  { id: 'queen', name: 'Queen', age: 23, fee: 8 },
  { id: 'royce', name: 'Royce', age: 86, fee: 10 }
];

/**
 * Set `selectionMode="multiple"` and add selection checkboxes to the header and rows. The header checkbox shows a
 * mixed state when some rows are selected.
 * @title Multiple selection
 * @order 3
 */
export function MultipleSelectionExample() {
  return (
    <Table aria-label="Accounts for renewal" selectionMode="multiple">
      <TableHeader>
        <TableColumn id="select" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="age" align="end">
          Age
        </TableColumn>
        <TableColumn id="status">Status</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>
              <Checkbox slot="selection" />
            </TableCell>
            <TableCell>{account.name}</TableCell>
            <TableCell align="end">{account.age}</TableCell>
            <TableCell>
              <Tag>Good</Tag>
            </TableCell>
            <TableCell align="end">${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
