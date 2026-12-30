import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';

const accounts = Array.from({ length: 1000 }, (_, index) => ({
  id: `ac-${index + 1}`,
  name: `Account ${index + 1}`,
  plan: index % 5 === 0 ? 'Team plan' : 'Standard plan',
  renewals: (index % 12) + 1
}));

const layoutOptions = { estimatedRowHeight: 37, estimatedHeadingHeight: 37 };

/**
 * Compose `Virtualizer` with `layout={TableLayout}` to browse 1,000 records. The header stays visible while rows
 * mount near the viewport.
 * @order 9
 */
export function VirtualizedExample() {
  return (
    <Virtualizer layout={TableLayout} layoutOptions={layoutOptions} shouldObserveItemSize>
      <Table aria-label="Account directory" stickyHeader containerProps={{ style: { maxBlockSize: '16rem' } }}>
        <TableHeader>
          <TableColumn id="name" isRowHeader minWidth={160}>
            Account
          </TableColumn>
          <TableColumn id="plan" minWidth={180}>
            Plan
          </TableColumn>
          <TableColumn id="renewals" align="end" minWidth={128}>
            Renewals
          </TableColumn>
        </TableHeader>
        <TableBody items={accounts}>
          {(account) => (
            <TableRow id={account.id} textValue={account.name}>
              <TableCell>{account.name}</TableCell>
              <TableCell>{account.plan}</TableCell>
              <TableCell align="end">{account.renewals}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Virtualizer>
  );
}
