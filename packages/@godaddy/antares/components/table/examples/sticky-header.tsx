import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

const accounts = Array.from({ length: 10 }, (_, index) => ({
  id: `account-${index + 1}`,
  name: ['Andrea', 'Bryan', 'Kelly', 'Queen', 'Royce'][index % 5],
  plan: index % 2 === 0 ? 'Standard' : 'Business',
  fee: index % 2 === 0 ? '$8' : '$18'
}));

/**
 * Keep column labels visible while scrolling through the table rows.
 * @order 5
 */
export function StickyHeaderExample() {
  return (
    <Table
      aria-label="Renewals with sticky headings"
      containerProps={{ style: { maxBlockSize: '13rem' } }}
      stickyHeader
    >
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="plan">Plan</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id}>
            <TableCell>{account.name}</TableCell>
            <TableCell>{account.plan}</TableCell>
            <TableCell align="end">{account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
