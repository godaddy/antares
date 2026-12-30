import {
  Button,
  Icon,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';
import { VisuallyHidden } from 'react-aria-components';

const accounts = [
  { id: 'queen', name: 'Queen', value: '$12,958' },
  { id: 'zachary', name: 'Zachary', value: '$8,219' },
  { id: 'andrea', name: 'Andrea', value: '$7,103' },
  { id: 'bryan', name: 'Bryan', value: '$6,542' },
  { id: 'royce', name: 'Royce', value: '$5,935' },
  { id: 'tran', name: 'Tran', value: '$4,881' },
  { id: 'veronica', name: 'Veronica', value: '$4,106' },
  { id: 'zara', name: 'Zara', value: '$3,270' },
  ...Array.from({ length: 16 }, (_, index) => ({
    id: `account-${index + 1}`,
    name: `Account ${index + 1}`,
    value: `$${index + 1},000`
  }))
];

/**
 * Keeps the first two account rows pinned while the first account's detail row scrolls with the table.
 * @ignore
 */
export function VirtualizedExpandableFixtureExample() {
  return (
    <Virtualizer
      layout={TableLayout}
      layoutOptions={{ estimatedRowHeight: 44, estimatedHeadingHeight: 44 }}
      shouldObserveItemSize
    >
      <Table
        aria-label="Virtualized account details"
        pinnedRows={2}
        treeColumn="details"
        containerProps={{ style: { blockSize: 220 } }}
      >
        <TableHeader>
          <TableColumn id="name" isRowHeader>
            Name
          </TableColumn>
          <TableColumn id="value" align="end">
            Lifetime value
          </TableColumn>
          <TableColumn id="details" align="end">
            <VisuallyHidden elementType="span">Details</VisuallyHidden>
          </TableColumn>
        </TableHeader>
        <TableBody items={accounts}>
          {(account) => (
            <TableRow id={account.id} textValue={account.name}>
              <TableCell>{account.name}</TableCell>
              <TableCell align="end">{account.value}</TableCell>
              <TableCell align="end">
                {account.id === 'queen' && (
                  <Button variant="minimal" slot="chevron" aria-label={`Details for ${account.name}`}>
                    <Icon icon="chevron-down" aria-hidden="true" />
                  </Button>
                )}
              </TableCell>
              {account.id === 'queen' && (
                <TableRow id="queen-details" textValue="Details for Queen">
                  <TableCell variant="detail" />
                  <TableCell colSpan={2} variant="detail">
                    <div style={{ blockSize: 144 }}>Lifetime value for Queen is $12,958.</div>
                  </TableCell>
                </TableRow>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Virtualizer>
  );
}
