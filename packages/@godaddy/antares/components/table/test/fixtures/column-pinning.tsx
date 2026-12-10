import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';

interface ColumnPinningFixtureProps {
  width: number;
  dir: 'ltr' | 'rtl';
  virtualized: boolean;
  planMinimum?: number;
  feeWidth?: number;
}

/** Exercise the same column sizes and selection in both rendering modes. */
export function ColumnPinningFixture({
  width,
  dir,
  virtualized,
  planMinimum,
  feeWidth = 192
}: ColumnPinningFixtureProps) {
  const table = (
    <Table
      aria-label="Pinned billing accounts"
      dir={dir}
      pinnedColumns={2}
      selectionMode="multiple"
      defaultSelectedKeys={['account-1']}
      style={virtualized ? { blockSize: 200 } : { inlineSize: 636, tableLayout: 'fixed' }}
    >
      <TableHeader>
        <TableColumn
          id="select"
          aria-label="Selection"
          width={64}
          minWidth={64}
          style={{ inlineSize: 64, boxSizing: 'border-box' }}
        >
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn
          id="account"
          isRowHeader
          width={160}
          minWidth={160}
          style={{ inlineSize: 160, boxSizing: 'border-box' }}
        >
          Account
        </TableColumn>
        <TableColumn
          id="plan"
          width={220}
          minWidth={planMinimum}
          style={{ inlineSize: 220, minInlineSize: planMinimum, boxSizing: 'border-box' }}
        >
          Plan
        </TableColumn>
        <TableColumn id="fee" width={feeWidth} minWidth={192} style={{ inlineSize: feeWidth, boxSizing: 'border-box' }}>
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="account-1" textValue="Account 1">
          <TableCell>
            <Checkbox slot="selection" />
          </TableCell>
          <TableCell>Account 1</TableCell>
          <TableCell>Standard</TableCell>
          <TableCell>$8</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  const panel = (
    <div dir={dir} style={{ inlineSize: width }}>
      {virtualized ? <Virtualizer layout={TableLayout}>{table}</Virtualizer> : table}
    </div>
  );

  return dir === 'rtl' ? <RTLProvider>{panel}</RTLProvider> : panel;
}
