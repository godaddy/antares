import { Flex, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Text } from '@godaddy/antares';

const accounts = [
  { id: 'andrea', name: 'Andrea', fee: 5 },
  { id: 'bryan', name: 'Bryan', fee: 10 }
];

function DensityTable({ size }: { size: 'sm' | 'md' | 'lg' }) {
  return (
    <section>
      <Text as="h3">{size === 'sm' ? 'Small' : size === 'md' ? 'Medium' : 'Large'}</Text>
      <Table aria-label={`Subscriptions, ${size} density`} size={size}>
        <TableHeader>
          <TableColumn id="name" isRowHeader>
            Name
          </TableColumn>
          <TableColumn id="fee" align="end">
            Monthly fee
          </TableColumn>
        </TableHeader>
        <TableBody items={accounts}>
          {(account) => (
            <TableRow id={account.id}>
              <TableCell>{account.name}</TableCell>
              <TableCell align="end">${account.fee}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}

/**
 * Use `size="sm"`, `"md"`, or `"lg"` to compare cell spacing and text size with the same data.
 * @order 7
 */
export function DensityExample() {
  return (
    <Flex direction="column" gap="lg">
      <DensityTable size="sm" />
      <DensityTable size="md" />
      <DensityTable size="lg" />
    </Flex>
  );
}
