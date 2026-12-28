import { Checkbox, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';
import { VisuallyHidden } from 'react-aria-components';

const accounts = [
  { id: 'andrea', name: 'Andrea', fee: 5 },
  { id: 'bryan', name: 'Bryan', fee: 10 },
  { id: 'queen', name: 'Queen', fee: 8 }
];

/**
 * Set `selectionMode="single"` and place a `Checkbox` with `slot="selection"` in each row. Selecting another row
 * replaces the current selection.
 * @title Single selection
 * @order 2
 */
export function SingleSelectionExample() {
  return (
    <Table aria-label="Choose an account" selectionMode="single" defaultSelectedKeys={['andrea']}>
      <TableHeader>
        <TableColumn id="select">
          <VisuallyHidden elementType="span">Selection</VisuallyHidden>
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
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
            <TableCell align="end">${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
