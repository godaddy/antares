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

const subscriptions = Array.from({ length: 12 }, (_, index) => ({
  id: `subscription-${index + 1}`,
  customer: `Subscription ${index + 1}`,
  plan: index % 2 === 0 ? 'Standard' : 'Business'
}));

interface TableSSRFixtureProps {
  renderer?: 'standard' | 'virtualized';
  bounded?: boolean;
  id?: string;
}

/**
 * Renders a small collection for server snapshots, hydration, and scroll accessibility checks.
 * @ignore
 */
export function TableSSRFixtureExample({ renderer = 'standard', bounded = true, id }: TableSSRFixtureProps) {
  const grid = (
    <Table
      ref={function setGridId(grid) {
        if (grid && id) grid.id = id;
      }}
      aria-label="Subscription records"
      pinnedColumns={1}
      pinnedRows={1}
      containerProps={bounded ? { style: { maxBlockSize: '13rem' } } : undefined}
    >
      <TableHeader>
        <TableColumn id="customer" isRowHeader minWidth={240} style={{ minInlineSize: 240 }}>
          Customer
        </TableColumn>
        <TableColumn id="plan" minWidth={360} style={{ minInlineSize: 360 }}>
          Plan
        </TableColumn>
      </TableHeader>
      <TableBody items={subscriptions}>
        {(subscription) => (
          <TableRow id={subscription.id} textValue={subscription.customer}>
            <TableCell>{subscription.customer}</TableCell>
            <TableCell>{subscription.plan}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <div style={{ maxInlineSize: '28rem' }}>
      {renderer === 'virtualized' ? (
        <Virtualizer layout={TableLayout} layoutOptions={{ estimatedRowHeight: 37, estimatedHeadingHeight: 36 }}>
          {grid}
        </Virtualizer>
      ) : (
        grid
      )}
    </div>
  );
}
