import {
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

interface SortIconContextFixtureProps {
  renderer: 'standard' | 'virtualized';
  includeNamedIcon: boolean;
}

/**
 * Composes a sort arrow with default and named icons in the same column header.
 * @ignore
 */
export function SortIconContextFixture({ renderer, includeNamedIcon }: SortIconContextFixtureProps) {
  const table = (
    <Table aria-label="Accounts with header icons" containerProps={{ style: { maxBlockSize: 200 } }}>
      <TableHeader>
        <TableColumn id="name" isRowHeader allowsSorting>
          Name
          <Icon icon="star" />
          {includeNamedIcon && <Icon icon="checkmark" slot="header-status" />}
          <Icon icon="arrow-down" slot="sort" className="custom-sort-icon" />
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="andrea">
          <TableCell>Andrea</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  return renderer === 'virtualized' ? (
    <Virtualizer layout={TableLayout} layoutOptions={{ estimatedRowHeight: 37, estimatedHeadingHeight: 36 }}>
      {table}
    </Virtualizer>
  ) : (
    table
  );
}
