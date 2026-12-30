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

const headings = ['A', 'B', 'C', 'D', 'E', 'F'];
const values = ['First', 'Second', 'Third', 'Fourth'];
const initialSpans = [1, 2, 1, 2];
const updatedSpans = [2, 1, 2, 1];
const layoutOptions = { estimatedRowHeight: 37, estimatedHeadingHeight: 37 };

/**
 * Changes column spans on retained cells without changing the table or header dimensions.
 * @ignore
 */
export function DynamicPinnedSpanFixtureExample({
  renderer,
  updated = false
}: {
  renderer: 'standard' | 'virtualized';
  updated?: boolean;
}) {
  const spans = updated ? updatedSpans : initialSpans;
  const table = (
    <Table
      aria-label="Dynamic column spans"
      pinnedColumns={3}
      containerProps={{ style: { blockSize: 128 } }}
      style={renderer === 'standard' ? { tableLayout: 'fixed', inlineSize: 720 } : undefined}
    >
      <TableHeader>
        {headings.map(function renderHeading(heading, index) {
          const width = renderer === 'standard' ? { style: { inlineSize: 120 } } : { width: 120 };
          return (
            <TableColumn key={heading} id={heading} isRowHeader={index === 0} {...width}>
              {heading}
            </TableColumn>
          );
        })}
      </TableHeader>
      <TableBody>
        <TableRow id="dynamic-spans">
          {values.map(function renderCell(value, index) {
            return (
              <TableCell key={value} colSpan={spans[index]}>
                {value}
              </TableCell>
            );
          })}
        </TableRow>
      </TableBody>
    </Table>
  );

  return (
    <Box style={{ inlineSize: 430 }}>
      {renderer === 'virtualized' ? (
        <Virtualizer layout={TableLayout} layoutOptions={layoutOptions}>
          {table}
        </Virtualizer>
      ) : (
        table
      )}
    </Box>
  );
}
