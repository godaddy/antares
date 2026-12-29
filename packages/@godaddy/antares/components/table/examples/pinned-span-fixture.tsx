import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';

const layoutOptions = { estimatedRowHeight: 37, estimatedHeadingHeight: 37 };

/**
 * Compares merged cells in the pinned and scrolling regions, with an optional span across their boundary.
 * @ignore
 */
export function PinnedSpanFixtureExample({
  renderer,
  showCrossingSpan = false
}: {
  renderer: 'standard' | 'virtualized';
  showCrossingSpan?: boolean;
}) {
  const table = (
    <Table
      aria-label="Account plans"
      pinnedColumns={2}
      containerProps={{ style: { blockSize: showCrossingSpan ? 182 : 130 } }}
    >
      <TableHeader>
        <TableColumn id="account" isRowHeader minWidth={120} style={{ minInlineSize: 120 }}>
          Account
        </TableColumn>
        <TableColumn id="owner" minWidth={120} style={{ minInlineSize: 120 }}>
          Owner
        </TableColumn>
        <TableColumn id="reference" minWidth={112} style={{ minInlineSize: 112 }}>
          Reference
        </TableColumn>
        <TableColumn id="plan" minWidth={120} style={{ minInlineSize: 120 }}>
          Plan
        </TableColumn>
        <TableColumn id="status" minWidth={130} style={{ minInlineSize: 130 }}>
          Status
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="shared-account">
          <TableCell colSpan={2}>Shared account and owner</TableCell>
          <TableCell>REF-01</TableCell>
          <TableCell>Standard</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow id="standard-account">
          <TableCell>Standard account</TableCell>
          <TableCell>Andrea</TableCell>
          <TableCell>REF-02</TableCell>
          <TableCell colSpan={2}>Shared plan and status</TableCell>
        </TableRow>
        {showCrossingSpan && (
          <TableRow id="managed-account">
            <TableCell>Managed account</TableCell>
            <TableCell colSpan={2}>Shared owner and reference</TableCell>
            <TableCell>Business</TableCell>
            <TableCell>Pending</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <Box style={{ inlineSize: 466 }}>
      {renderer === 'virtualized' ? (
        <Virtualizer layout={TableLayout} layoutOptions={layoutOptions} shouldObserveItemSize>
          {table}
        </Virtualizer>
      ) : (
        table
      )}
    </Box>
  );
}
