import { Button, Checkbox } from '@godaddy/antares';
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '../../src/index.tsx';

const rows = [
  { id: 'beatriz', name: 'Beatriz', fee: 10 },
  { id: 'andrea', name: 'Andrea', fee: 5 }
];

export function ControlledTableFixture() {
  return (
    <Table
      aria-label="Controlled accounts"
      selectionMode="multiple"
      selectedKeys={['beatriz']}
      sortDescriptor={{ column: 'fee', direction: 'descending' }}
      defaultExpandedKeys={['beatriz']}
      treeColumn="details"
    >
      <TableHeader>
        <TableColumn id="selection" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="account" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="fee" align="end" allowsSorting>
          Fee
        </TableColumn>
        <TableColumn id="details">Details</TableColumn>
      </TableHeader>
      <TableBody items={rows}>
        {({ id, name, fee }) => (
          <TableRow id={id} textValue={name}>
            <TableCell>
              <Checkbox slot="selection" />
            </TableCell>
            <TableCell>{name}</TableCell>
            <TableCell align="end">${fee}</TableCell>
            <TableCell>
              <Button slot="chevron" aria-label={`Details for ${name}`}>
                Details
              </Button>
            </TableCell>
            <TableRow id={`${id}-details`} textValue={`Details for ${name}`}>
              <TableCell colSpan={4} data-detail>
                <Button aria-label={`Manage ${name}`}>Manage account</Button>
              </TableCell>
            </TableRow>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
