import {
  Button,
  Checkbox,
  Icon,
  Input,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Text
} from '@godaddy/antares';
import { useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef
} from '@tanstack/react-table';

interface Account {
  id: string;
  name: string;
  fee: number;
}

const accounts: Account[] = [
  { id: 'ac-28', name: 'Veronica', fee: 80 },
  { id: 'ac-17', name: 'Queen', fee: 5 },
  { id: 'ac-09', name: 'Andrea', fee: 12 },
  { id: 'ac-31', name: 'Bryan', fee: 100 }
];

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});
const columns: ColumnDef<Account>[] = [
  { accessorKey: 'name', header: 'Account' },
  {
    accessorKey: 'fee',
    header: 'Monthly fee',
    cell: ({ row }) => usd.format(row.original.fee)
  }
];

/**
 * This example uses TanStack Table to sort and paginate data, and Antares components to render the table and
 * pagination controls. It requires `@tanstack/react-table` v8.
 * @title TanStack
 * @order 14
 */
export function TanStackExample() {
  const [selected, setSelected] = useState(new Set<string>());
  const model = useReactTable({
    data: accounts,
    columns,
    getRowId: (account) => account.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableMultiSort: false,
    initialState: { pagination: { pageIndex: 0, pageSize: 2 } }
  });
  const { sorting, pagination } = model.getState();
  const [sort] = sorting;
  const pageRows = model.getRowModel().rows;
  const pageIds = new Set(pageRows.map((row) => row.id));
  const pageSelection = new Set([...selected].filter((id) => pageIds.has(id)));

  return (
    <>
      <Table
        aria-label="Account fees"
        selectionMode="multiple"
        selectedKeys={pageSelection}
        onSelectionChange={function changeSelection(keys) {
          const next = new Set([...selected].filter((id) => !pageIds.has(id)));
          for (const key of keys === 'all' ? pageIds : keys) next.add(String(key));
          setSelected(next);
        }}
        sortDescriptor={
          sort && {
            column: sort.id,
            direction: sort.desc ? 'descending' : 'ascending'
          }
        }
        onSortChange={({ column, direction }) =>
          model.setSorting([{ id: String(column), desc: direction === 'descending' }])
        }
      >
        <TableHeader>
          <TableColumn id="select" aria-label="Selection">
            <Checkbox slot="selection" aria-label="Select this page" />
          </TableColumn>
          {model.getLeafHeaders().map((header) => (
            <TableColumn
              key={header.column.id}
              id={header.column.id}
              isRowHeader={header.column.id === 'name'}
              align={header.column.id === 'fee' ? 'end' : 'start'}
              allowsSorting={header.column.getCanSort()}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
              {header.column.getCanSort() && (
                <Icon slot="sort" icon={header.column.getIsSorted() === 'desc' ? 'arrow-up' : 'arrow-down'} />
              )}
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody items={pageRows}>
          {(row) => (
            <TableRow id={row.id} textValue={row.original.name}>
              <TableCell>
                <Checkbox slot="selection" />
              </TableCell>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.column.id} align={cell.column.id === 'fee' ? 'end' : 'start'}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Text>{selected.size} accounts selected</Text>
      <Button isDisabled={!selected.size} onPress={() => setSelected(new Set())}>
        Clear selection
      </Button>
      <Pagination
        aria-label="Account pages"
        value={pagination.pageIndex + 1}
        pageCount={model.getPageCount()}
        onChange={(page) => model.setPageIndex(page - 1)}
      >
        <Button slot="previous" aria-label="Previous page" />
        <Input aria-label="Current page" />
        <Text size="sm">of {model.getPageCount()}</Text>
        <Button slot="next" aria-label="Next page" />
      </Pagination>
    </>
  );
}
