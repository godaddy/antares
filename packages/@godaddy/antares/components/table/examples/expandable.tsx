import {
  Button,
  Checkbox,
  Icon,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell
} from '@godaddy/antares';
import { VisuallyHidden } from 'react-aria-components';

/**
 * Use `treeColumn` and a `Button` with `slot="chevron"` to show or hide a row’s details.
 * The header checkbox selects account rows. Use `disabledKeys` with `disabledBehavior="selection"` to keep detail rows out of that selection.
 * @order 4
 */
export function ExpandableExample({ expanded = false, size }: { expanded?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Table
      aria-label="Account details"
      size={size}
      selectionMode="multiple"
      disabledKeys={['queen-details']}
      disabledBehavior="selection"
      treeColumn="details"
      defaultExpandedKeys={expanded ? ['queen'] : []}
    >
      <TableHeader>
        <TableColumn id="select" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="fee" align="end">
          Fee
        </TableColumn>
        <TableColumn id="details" align="end">
          <VisuallyHidden elementType="span">Details</VisuallyHidden>
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="queen" textValue="Queen">
          <TableCell>
            <Checkbox slot="selection" />
          </TableCell>
          <TableCell>Queen</TableCell>
          <TableCell align="end">$8</TableCell>
          <TableCell align="end">
            <Button variant="minimal" slot="chevron" aria-label="Details">
              <Icon icon="chevron-down" aria-hidden="true" />
            </Button>
          </TableCell>
          <TableRow id="queen-details" textValue="Details for Queen">
            <TableCell variant="detail" />
            <TableCell colSpan={3} variant="detail">
              Lifetime value <strong>$12,958</strong>
            </TableCell>
          </TableRow>
        </TableRow>
        <TableRow id="zachary">
          <TableCell>
            <Checkbox slot="selection" />
          </TableCell>
          <TableCell>Zachary</TableCell>
          <TableCell align="end">$10</TableCell>
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  );
}
