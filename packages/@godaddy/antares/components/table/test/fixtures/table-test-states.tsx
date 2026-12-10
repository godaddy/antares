import { VisuallyHidden } from 'react-aria-components';
import { Button, Checkbox, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@godaddy/antares';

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
              <TableCell data-detail />
              <TableCell data-detail>
                <VisuallyHidden>Details for {name}</VisuallyHidden>
              </TableCell>
              <TableCell colSpan={2} data-detail>
                <Button aria-label={`Manage ${name}`}>Manage account</Button>
              </TableCell>
            </TableRow>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}

const reportRecords = Array.from({ length: 32 }, (_, index) => `Account ${index + 1}`);

/** A report with a detail row between the first and second pinned records. */
export function ExpandedPinnedReportFixture() {
  return (
    <Table aria-label="Pinned accounts" treeColumn="details" defaultExpandedKeys={['Account 1']} pinnedRows={2}>
      <TableHeader>
        <TableColumn id="account" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="details">Details</TableColumn>
      </TableHeader>
      <TableBody>
        {reportRecords.map(function accountRecord(name, index) {
          return (
            <TableRow id={name} key={name} textValue={name}>
              <TableCell>{name}</TableCell>
              <TableCell>{index === 0 && <Button slot="chevron">Details</Button>}</TableCell>
              {index === 0 && (
                <TableRow id="account-1-detail" textValue="Account history">
                  <TableCell data-detail colSpan={2}>
                    Account history
                  </TableCell>
                </TableRow>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
