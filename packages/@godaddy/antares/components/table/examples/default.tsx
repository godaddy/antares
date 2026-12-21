import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

/**
 * Compose a named table from headers, rows, and cells.
 * @order 1
 */
export function DefaultExample() {
  return (
    <Table aria-label="Monthly subscriptions">
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="amount" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="andrea">
          <TableCell>Andrea</TableCell>
          <TableCell align="end">$5</TableCell>
        </TableRow>
        <TableRow id="bryan">
          <TableCell>Bryan</TableCell>
          <TableCell align="end">$10</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
