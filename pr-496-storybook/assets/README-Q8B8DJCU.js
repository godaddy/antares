import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-BS7OE-Qg.js";import{_ as l,a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E,v as D,y as O}from"./table.stories-C2SyUIFw.js";function k(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(s,{of:d,name:`Overview`}),`
`,(0,j.jsx)(t.h1,{id:`table`,children:`Table`}),`
`,(0,j.jsx)(t.p,{children:`Compare records, sort values, select rows and compose controls in cells.`}),`
`,(0,j.jsx)(t.p,{children:`A table helps people find a record, compare values in the same column and take action on a row. Choose a short label for each column and identify the column that names the row.`}),`
`,(0,j.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsx)(t.li,{children:`Compose a table from JSX or render rows from keyed data.`}),`
`,(0,j.jsx)(t.li,{children:`Sort columns, select records and compose Antares controls in cells.`}),`
`,(0,j.jsx)(t.li,{children:`Three sizes, native scrolling, sticky headers and pinned leading columns or rows.`}),`
`,(0,j.jsx)(t.li,{children:`Editable cells and expanded-row details with application-owned state.`}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-bash`,children:`npm install @godaddy/antares
`})}),`
`,(0,j.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,j.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,j.jsx)(t.p,{children:`Compose a named table from headers, rows, and cells.`}),`
`,(0,j.jsx)(a,{of:C,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Table aria-label="Monthly subscriptions">
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="amount" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="andrea">
          <TableCell>Andrea</TableCell>
          <TableCell align="end">$5</TableCell>
        </TableRow>
        <TableRow id="bryan">
          <TableCell>Bryan</TableCell>
          <TableCell align="end">$10</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`single-selection`,children:`Single selection`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`selectionMode="single"`}),` and place a `,(0,j.jsx)(t.code,{children:`Checkbox`}),` with `,(0,j.jsx)(t.code,{children:`slot="selection"`}),` in each row. Selecting another row
replaces the current selection.`]}),`
`,(0,j.jsx)(a,{of:p,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Checkbox, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';
import { VisuallyHidden } from 'react-aria-components';

const accounts = [
  { id: 'andrea', name: 'Andrea', fee: 5 },
  { id: 'bryan', name: 'Bryan', fee: 10 },
  { id: 'queen', name: 'Queen', fee: 8 }
];

export function SingleSelectionExample() {
  return (
    <Table aria-label="Choose an account" selectionMode="single" defaultSelectedKeys={['andrea']}>
      <TableHeader>
        <TableColumn id="select">
          <VisuallyHidden elementType="span">Selection</VisuallyHidden>
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>
              <Checkbox slot="selection" />
            </TableCell>
            <TableCell>{account.name}</TableCell>
            <TableCell align="end">\${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`selectionMode="multiple"`}),` and add selection checkboxes to the header and rows. The header checkbox shows a
mixed state when some rows are selected.`]}),`
`,(0,j.jsx)(a,{of:f,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Checkbox, Tag, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

const accounts = [
  { id: 'andrea', name: 'Andrea', age: 45, fee: 5 },
  { id: 'bryan', name: 'Bryan', age: 32, fee: 10 },
  { id: 'kelly', name: 'Kelly', age: 47, fee: 5 },
  { id: 'queen', name: 'Queen', age: 23, fee: 8 },
  { id: 'royce', name: 'Royce', age: 86, fee: 10 }
];

export function MultipleSelectionExample() {
  return (
    <Table aria-label="Accounts for renewal" selectionMode="multiple">
      <TableHeader>
        <TableColumn id="select" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="age" align="end">
          Age
        </TableColumn>
        <TableColumn id="status">Status</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>
              <Checkbox slot="selection" />
            </TableCell>
            <TableCell>{account.name}</TableCell>
            <TableCell align="end">{account.age}</TableCell>
            <TableCell>
              <Tag>Good</Tag>
            </TableCell>
            <TableCell align="end">\${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`expandable`,children:`Expandable`}),`
`,(0,j.jsxs)(t.p,{children:[`Use `,(0,j.jsx)(t.code,{children:`treeColumn`}),` and a `,(0,j.jsx)(t.code,{children:`Button`}),` with `,(0,j.jsx)(t.code,{children:`slot="chevron"`}),` to show or hide a row’s details.
The header checkbox selects account rows. Use `,(0,j.jsx)(t.code,{children:`disabledKeys`}),` with `,(0,j.jsx)(t.code,{children:`disabledBehavior="selection"`}),` to keep detail rows out of that selection.`]}),`
`,(0,j.jsx)(a,{of:x,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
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
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`sticky-header`,children:`Sticky Header`}),`
`,(0,j.jsx)(t.p,{children:`Keep column labels visible while scrolling through the table rows.`}),`
`,(0,j.jsx)(a,{of:S,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

const accounts = Array.from({ length: 10 }, (_, index) => ({
  id: \`account-\${index + 1}\`,
  name: ['Andrea', 'Bryan', 'Kelly', 'Queen', 'Royce'][index % 5],
  plan: index % 2 === 0 ? 'Standard' : 'Business',
  fee: index % 2 === 0 ? '$8' : '$18'
}));

export function StickyHeaderExample() {
  return (
    <Table
      aria-label="Renewals with sticky headings"
      containerProps={{ style: { maxBlockSize: '13rem' } }}
      stickyHeader
    >
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="plan">Plan</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id}>
            <TableCell>{account.name}</TableCell>
            <TableCell>{account.plan}</TableCell>
            <TableCell align="end">{account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`pinned`,children:`Pinned`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`pinnedRows={1}`}),` and `,(0,j.jsx)(t.code,{children:`pinnedColumns={2}`}),` to keep the first row, selection column, and name column visible
while scrolling.`]}),`
`,(0,j.jsx)(a,{of:v,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Box,
  Checkbox,
  Icon,
  Tag,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  type TableProps
} from '@godaddy/antares';
import { useState } from 'react';

const accounts = [
  { id: 'andrea', name: 'Andrea', age: 45, fee: 5 },
  { id: 'bryan', name: 'Bryan', age: 32, fee: 10 },
  { id: 'kelly', name: 'Kelly', age: 47, fee: 5 },
  { id: 'queen', name: 'Queen', age: 23, fee: 8 },
  { id: 'royce', name: 'Royce', age: 86, fee: 10 },
  { id: 'steven', name: 'Steven', age: 53, fee: 5 },
  { id: 'tran', name: 'Tran', age: 29, fee: 10 },
  { id: 'veronica', name: 'Veronica', age: 43, fee: 8 },
  { id: 'zachary', name: 'Zachary', age: 32, fee: 10 }
];

export function PinnedExample({
  pinnedColumns = 2,
  pinnedRows = 1
}: Pick<TableProps, 'pinnedColumns' | 'pinnedRows'> = {}) {
  const [sort, setSort] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });
  const sorted = [...accounts].sort(function compareAccounts(a, b) {
    const comparison =
      sort.column === 'name' ? a.name.localeCompare(b.name) : sort.column === 'age' ? a.age - b.age : a.fee - b.fee;
    return sort.direction === 'ascending' ? comparison : -comparison;
  });
  const sortIcon = (column: string) =>
    sort.column === column && sort.direction === 'descending' ? 'arrow-up' : 'arrow-down';

  return (
    <Box style={{ maxWidth: '28rem' }}>
      <Table
        aria-label="Account renewals"
        pinnedColumns={pinnedColumns}
        pinnedRows={pinnedRows}
        selectionMode="multiple"
        sortDescriptor={sort}
        onSortChange={setSort}
        containerProps={{ style: { maxBlockSize: '13rem' } }}
        style={{ minWidth: '35rem' }}
      >
        <TableHeader>
          <TableColumn id="select" aria-label="Selection">
            <Checkbox slot="selection" />
          </TableColumn>
          <TableColumn id="name" isRowHeader allowsSorting>
            Name
            <Icon slot="sort" icon={sortIcon('name')} />
          </TableColumn>
          <TableColumn id="age" align="end" allowsSorting>
            Age
            <Icon slot="sort" icon={sortIcon('age')} />
          </TableColumn>
          <TableColumn id="status">Status</TableColumn>
          <TableColumn id="fee" align="end" allowsSorting>
            Monthly fee
            <Icon slot="sort" icon={sortIcon('fee')} />
          </TableColumn>
        </TableHeader>
        <TableBody items={sorted}>
          {(item) => (
            <TableRow id={item.id} textValue={item.name}>
              <TableCell>
                <Checkbox slot="selection" />
              </TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell align="end">{item.age}</TableCell>
              <TableCell>
                <Tag>Good</Tag>
              </TableCell>
              <TableCell align="end">\${item.fee}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Box>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,j.jsxs)(t.p,{children:[`Use `,(0,j.jsx)(t.code,{children:`size="sm"`}),`, `,(0,j.jsx)(t.code,{children:`"md"`}),`, or `,(0,j.jsx)(t.code,{children:`"lg"`}),` to compare cell spacing and text size with the same data.`]}),`
`,(0,j.jsx)(a,{of:_,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Flex, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Text } from '@godaddy/antares';

const accounts = [
  { id: 'andrea', name: 'Andrea', fee: 5 },
  { id: 'bryan', name: 'Bryan', fee: 10 }
];

function DensityTable({ size }: { size: 'sm' | 'md' | 'lg' }) {
  return (
    <section>
      <Text as="h3">{size === 'sm' ? 'Small' : size === 'md' ? 'Medium' : 'Large'}</Text>
      <Table aria-label={\`Subscriptions, \${size} density\`} size={size}>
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
              <TableCell align="end">\${account.fee}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}

export function DensityExample() {
  return (
    <Flex direction="column" gap="lg">
      <DensityTable size="sm" />
      <DensityTable size="md" />
      <DensityTable size="lg" />
    </Flex>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`sorting`,children:`Sorting`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`allowsSorting`}),` on sortable columns. Use `,(0,j.jsx)(t.code,{children:`sortDescriptor`}),` and `,(0,j.jsx)(t.code,{children:`onSortChange`}),` to order the rows, and place an
`,(0,j.jsx)(t.code,{children:`Icon`}),` with `,(0,j.jsx)(t.code,{children:`slot="sort"`}),` after the column label to show the sort direction.`]}),`
`,(0,j.jsx)(a,{of:m,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Icon,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  type TableProps
} from '@godaddy/antares';
import { useState } from 'react';

const accounts = [
  { id: 'andrea', name: 'Andrea', age: 45, fee: 5 },
  { id: 'bryan', name: 'Bryan', age: 32, fee: 10 },
  { id: 'kelly', name: 'Kelly', age: 47, fee: 5 },
  { id: 'queen', name: 'Queen', age: 23, fee: 8 },
  { id: 'royce', name: 'Royce', age: 86, fee: 10 }
];

export function SortingExample() {
  const [sort, setSort] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });
  const sorted = [...accounts].sort(function compareAccounts(a, b) {
    const comparison = sort.column === 'name' ? a.name.localeCompare(b.name) : a.fee - b.fee;
    return sort.direction === 'ascending' ? comparison : -comparison;
  });
  const sortIcon = (column: string) =>
    sort.column === column && sort.direction === 'descending' ? 'arrow-up' : 'arrow-down';

  return (
    <Table aria-label="Sortable accounts" sortDescriptor={sort} onSortChange={setSort}>
      <TableHeader>
        <TableColumn id="name" isRowHeader allowsSorting>
          Name
          <Icon slot="sort" icon={sortIcon('name')} />
        </TableColumn>
        <TableColumn id="age" align="end">
          Age
        </TableColumn>
        <TableColumn id="fee" align="end" allowsSorting>
          Monthly fee
          <Icon slot="sort" icon={sortIcon('fee')} />
        </TableColumn>
      </TableHeader>
      <TableBody items={sorted}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>{account.name}</TableCell>
            <TableCell align="end">{account.age}</TableCell>
            <TableCell align="end">\${account.fee}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`virtualized`,children:`Virtualized`}),`
`,(0,j.jsxs)(t.p,{children:[`Compose `,(0,j.jsx)(t.code,{children:`Virtualizer`}),` with `,(0,j.jsx)(t.code,{children:`layout={TableLayout}`}),` to browse 1,000 records. The header stays visible while rows
mount near the viewport.`]}),`
`,(0,j.jsx)(a,{of:D,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Virtualizer
} from '@godaddy/antares';

const accounts = Array.from({ length: 1000 }, (_, index) => ({
  id: \`ac-\${index + 1}\`,
  name: \`Account \${index + 1}\`,
  plan: index % 5 === 0 ? 'Team plan' : 'Standard plan',
  renewals: (index % 12) + 1
}));

const layoutOptions = { estimatedRowHeight: 37, estimatedHeadingHeight: 37 };

export function VirtualizedExample() {
  return (
    <Virtualizer layout={TableLayout} layoutOptions={layoutOptions} shouldObserveItemSize>
      <Table aria-label="Account directory" stickyHeader containerProps={{ style: { maxBlockSize: '16rem' } }}>
        <TableHeader>
          <TableColumn id="name" isRowHeader minWidth={160}>
            Account
          </TableColumn>
          <TableColumn id="plan" minWidth={180}>
            Plan
          </TableColumn>
          <TableColumn id="renewals" align="end" minWidth={128}>
            Renewals
          </TableColumn>
        </TableHeader>
        <TableBody items={accounts}>
          {(account) => (
            <TableRow id={account.id} textValue={account.name}>
              <TableCell>{account.name}</TableCell>
              <TableCell>{account.plan}</TableCell>
              <TableCell align="end">{account.renewals}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Virtualizer>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`editable`,children:`Editable`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`variant="editable"`}),` on `,(0,j.jsx)(t.code,{children:`TableCell`}),` to edit values with an inline `,(0,j.jsx)(t.code,{children:`Input`}),`, a `,(0,j.jsx)(t.code,{children:`Select`}),`, or a form in a
`,(0,j.jsx)(t.code,{children:`Popover`}),`. Save a fee of `,(0,j.jsx)(t.code,{children:`0`}),` to simulate a failed save, then retry.`]}),`
`,(0,j.jsx)(a,{of:u,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Checkbox,
  CloseButton,
  Content,
  Flex,
  Heading,
  Input,
  Label,
  Popover,
  PopoverTrigger,
  Select,
  SelectItem,
  SelectOptions,
  Text,
  TextField,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell
} from '@godaddy/antares';
import { useRef, useState } from 'react';

export function EditableExample({ size }: { size?: 'sm' | 'md' | 'lg' }) {
  const [name, setName] = useState('Andrea');
  const [draft, setDraft] = useState(name);
  const draftName = useRef(draft);
  const [cycle, setCycle] = useState('monthly');
  const [fee, setFee] = useState('5');
  const [feeDraft, setFeeDraft] = useState(fee);
  const [saveError, setSaveError] = useState(false);
  const [open, setOpen] = useState(false);
  const feeCell = useRef<HTMLTableCellElement | HTMLDivElement>(null);

  function commitName() {
    const nextName = draftName.current.trim() || name;
    draftName.current = nextName;
    setName(nextName);
    setDraft(nextName);
  }

  function cancelNameEdit(input: HTMLInputElement) {
    draftName.current = name;
    setDraft(name);
    input.closest<HTMLElement>('[role="gridcell"], [role="rowheader"]')?.focus();
  }

  return (
    <Table aria-label="Edit subscription" size={size} selectionMode="multiple" keyboardNavigationBehavior="tab">
      <TableHeader>
        <TableColumn id="selection" aria-label="Selection">
          <Checkbox slot="selection" />
        </TableColumn>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="cycle">Cycle</TableColumn>
        <TableColumn id="fee">Fee</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="account-01" textValue={name}>
          <TableCell>
            <Checkbox slot="selection" />
          </TableCell>
          <TableCell variant="editable">
            <Input
              slot="inline-editor"
              aria-label="Account name"
              value={draft}
              onChange={function updateDraft(event) {
                draftName.current = event.target.value;
                setDraft(event.target.value);
              }}
              onBlur={function blurEditor() {
                commitName();
              }}
              onKeyDown={function editKeys(event) {
                // Keep the grid's typeahead from moving focus while the input receives text.
                event.stopPropagation();
                if (event.nativeEvent.isComposing) return;
                if (event.key === 'Enter') {
                  event.preventDefault();
                  commitName();
                  event.currentTarget.closest<HTMLElement>('[role="gridcell"], [role="rowheader"]')?.focus();
                }
                if (event.key === 'Escape') {
                  event.preventDefault();
                  cancelNameEdit(event.currentTarget);
                }
              }}
            />
          </TableCell>
          <TableCell variant="editable">
            <Select
              aria-label="Billing cycle"
              variant="control"
              selectedKey={cycle}
              onSelectionChange={(key) => setCycle(String(key))}
            >
              <Button slot="trigger" data-table-editor="trigger" />
              <SelectOptions popoverProps={{ 'aria-label': 'Billing cycle options' }}>
                <SelectItem id="monthly">Monthly</SelectItem>
                <SelectItem id="annual">Annual</SelectItem>
              </SelectOptions>
            </Select>
          </TableCell>
          <TableCell ref={feeCell} variant="editable">
            <PopoverTrigger
              isOpen={open}
              onOpenChange={function toggleEditor(next) {
                if (next) {
                  feeCell.current?.focus({ preventScroll: true });
                  setFeeDraft(fee);
                  setSaveError(false);
                }
                setOpen(next);
              }}
            >
              <Button variant="minimal" data-table-editor="trigger" aria-label={'Edit fee, ' + fee + ' dollars'}>
                \${fee}
              </Button>
              <Popover placement="top">
                <Heading slot="title">Edit monthly fee</Heading>
                <CloseButton />
                <Content>
                  <Flex
                    as="form"
                    direction="column"
                    gap="sm"
                    onSubmit={function saveFee(event) {
                      event.preventDefault();
                      if (feeDraft === '0' && !saveError) {
                        setSaveError(true);
                        return;
                      }
                      setFee(feeDraft);
                      setOpen(false);
                    }}
                  >
                    <Text size="sm">Save to apply the new fee or cancel to keep the current amount.</Text>
                    <TextField value={feeDraft} onChange={setFeeDraft}>
                      <Label>Fee in dollars</Label>
                      <Input required pattern="[0-9]+([.][0-9]{1,2})?" />
                    </TextField>
                    {saveError && (
                      <Text as="p" role="alert">
                        The fee could not be saved. Try again.
                      </Text>
                    )}
                    <Flex gap="sm" justifyContent="end">
                      <Button type="button" onPress={() => setOpen(false)}>
                        Cancel
                      </Button>
                      <Button variant="primary" type="submit">
                        Save
                      </Button>
                    </Flex>
                  </Flex>
                </Content>
              </Popover>
            </PopoverTrigger>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`modal`,children:`Modal`}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`containerProps.style.maxBlockSize`}),` to `,(0,j.jsx)(t.code,{children:`'100%'`}),` inside `,(0,j.jsx)(t.code,{children:`Modal`}),`. The table scrolls while the dialog title and
footer actions stay visible.`]}),`
`,(0,j.jsx)(a,{of:w,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Box,
  Button,
  ButtonGroup,
  CloseButton,
  Content,
  Footer,
  Heading,
  Modal,
  ModalTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Text
} from '@godaddy/antares';

const subscriptions = [
  { id: 'sub-101', customer: 'Northstar Studio', plan: 'Growth', renewal: 'Jan 15, 2027', monthly: '$24' },
  { id: 'sub-102', customer: 'Willow Works', plan: 'Starter', renewal: 'Jan 18, 2027', monthly: '$12' },
  { id: 'sub-103', customer: 'Redwood Market', plan: 'Scale', renewal: 'Jan 21, 2027', monthly: '$48' },
  { id: 'sub-104', customer: 'Bluebird Labs', plan: 'Growth', renewal: 'Jan 24, 2027', monthly: '$24' },
  { id: 'sub-105', customer: 'Cedar House', plan: 'Starter', renewal: 'Jan 27, 2027', monthly: '$12' },
  { id: 'sub-106', customer: 'Open Field Co.', plan: 'Scale', renewal: 'Jan 30, 2027', monthly: '$48' },
  { id: 'sub-107', customer: 'Silver Pine', plan: 'Growth', renewal: 'Feb 2, 2027', monthly: '$24' },
  { id: 'sub-108', customer: 'Daybreak Studio', plan: 'Starter', renewal: 'Feb 5, 2027', monthly: '$12' },
  { id: 'sub-109', customer: 'Brightwater', plan: 'Scale', renewal: 'Feb 8, 2027', monthly: '$48' },
  { id: 'sub-110', customer: 'Juniper & Co.', plan: 'Growth', renewal: 'Feb 11, 2027', monthly: '$24' },
  { id: 'sub-111', customer: 'Meadowline', plan: 'Starter', renewal: 'Feb 14, 2027', monthly: '$12' },
  { id: 'sub-112', customer: 'Copper Finch', plan: 'Scale', renewal: 'Feb 17, 2027', monthly: '$48' }
];

export function ModalWithBoundedTableScrollExample() {
  return (
    <ModalTrigger>
      <Button variant="primary">Review subscriptions</Button>
      <Modal style={{ blockSize: 'min(34rem, calc(100dvh - 2rem))', inlineSize: 'min(48rem, calc(100dvw - 2rem))' }}>
        <Heading slot="title">Review subscriptions</Heading>
        <CloseButton />
        <Content>
          <Text as="p">
            Only the table rows scroll; the modal title, description, count, and actions stay in place.
          </Text>
          <Box role="region" aria-label="Subscription table scroll area" flex="1 1 0" style={{ minBlockSize: 0 }}>
            <Table
              aria-label="Subscriptions pending renewal"
              containerProps={{ style: { maxBlockSize: '100%' } }}
              style={{ minWidth: '58rem' }}
            >
              <TableHeader>
                <TableColumn id="customer" isRowHeader>
                  Customer
                </TableColumn>
                <TableColumn id="plan">Plan</TableColumn>
                <TableColumn id="renewal">Next renewal</TableColumn>
                <TableColumn id="monthly" align="end">
                  Monthly total
                </TableColumn>
              </TableHeader>
              <TableBody items={subscriptions}>
                {(subscription) => (
                  <TableRow id={subscription.id} textValue={subscription.customer}>
                    <TableCell>{subscription.customer}</TableCell>
                    <TableCell>{subscription.plan}</TableCell>
                    <TableCell>{subscription.renewal}</TableCell>
                    <TableCell align="end">{subscription.monthly}</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Content>
        <Footer>
          <Text as="span">12 subscriptions</Text>
        </Footer>
        <ButtonGroup>
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button slot="close" variant="primary">
            Done
          </Button>
        </ButtonGroup>
      </Modal>
    </ModalTrigger>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`tanstack`,children:`TanStack`}),`
`,(0,j.jsxs)(t.p,{children:[`This example uses TanStack Table to sort and paginate data, and Antares components to render the table and
pagination controls. It requires `,(0,j.jsx)(t.code,{children:`@tanstack/react-table`}),` v8.`]}),`
`,(0,j.jsx)(a,{of:l,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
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
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Size and alignment.`}),` Choose `,(0,j.jsx)(t.code,{children:`sm`}),`, `,(0,j.jsx)(t.code,{children:`md`}),`, or `,(0,j.jsx)(t.code,{children:`lg`}),` with `,(0,j.jsx)(t.code,{children:`size`}),`. It sets cell spacing and the size inherited by Antares controls. Use matching `,(0,j.jsx)(t.code,{children:`align="end"`}),` on headers and cells for numbers. Text wraps by default. Use `,(0,j.jsx)(t.code,{children:`overflow="truncate"`}),` with a bounded column and a way to read the full value.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Layout and scrolling.`}),` Use `,(0,j.jsx)(t.code,{children:`className`}),` and `,(0,j.jsx)(t.code,{children:`style`}),` on the grid and `,(0,j.jsx)(t.code,{children:`containerProps`}),` on its surrounding Box. Set `,(0,j.jsx)(t.code,{children:`containerProps.style.maxBlockSize`}),` or `,(0,j.jsx)(t.code,{children:`blockSize`}),` for local scrolling. Listen to `,(0,j.jsx)(t.code,{children:`containerProps.onScroll`}),` in Standard and `,(0,j.jsx)(t.code,{children:`Table.onScroll`}),` in Virtualized. The horizontal scrollbar follows the visible table while columns overflow in browsers that support styled native scrollbars.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Sticky and pinned regions.`}),` The header sticks by default. `,(0,j.jsx)(t.code,{children:`pinnedColumns`}),` counts leading columns in reading order, including the selection column. `,(0,j.jsx)(t.code,{children:`pinnedRows`}),` counts leading records. Mark the first cell of a detail row with `,(0,j.jsx)(t.code,{children:`variant="detail"`}),` to exclude it from that count. Keep each `,(0,j.jsx)(t.code,{children:`colSpan`}),` entirely within the pinned columns or entirely within the scrolling columns so the merged cell moves with the columns it covers.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Virtualization.`}),` See `,(0,j.jsx)(t.strong,{children:`Virtualized`}),` for `,(0,j.jsx)(t.code,{children:`Virtualizer`}),` with `,(0,j.jsx)(t.code,{children:`TableLayout`}),`. Use `,(0,j.jsx)(t.code,{children:`TableLayoutOptions`}),` to estimate row and header heights. The layout measures every column in a mounted row so offscreen content can contribute to its height.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Editing and expansion.`}),` See `,(0,j.jsx)(t.strong,{children:`Editable`}),` for the `,(0,j.jsx)(t.code,{children:`inline-editor`}),` input slot and `,(0,j.jsx)(t.code,{children:`data-table-editor="trigger"`}),` for editable triggers. See `,(0,j.jsx)(t.strong,{children:`Expandable`}),` for `,(0,j.jsx)(t.code,{children:`treeColumn`}),`, the `,(0,j.jsx)(t.code,{children:`chevron`}),` button slot, and detail rows. The application owns the data, editing state, and expanded content.`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.strong,{children:`Right-to-left layouts.`}),` Pair `,(0,j.jsx)(t.code,{children:`dir="rtl"`}),` on the table or an ancestor with an RTL locale in React Aria Components' `,(0,j.jsx)(t.code,{children:`I18nProvider`}),` so layout and keyboard navigation agree.`]}),`
`]}),`
`,(0,j.jsxs)(t.p,{children:[`The `,(0,j.jsx)(t.strong,{children:`Modal`}),` example lets the dialog allocate space for its heading and actions. For a footer that overlays the table, set `,(0,j.jsx)(t.code,{children:`--table-horizontal-scroll-bottom-inset`}),` on a shared ancestor to the amount of overlap. It defaults to `,(0,j.jsx)(t.code,{children:`0px`}),`. Reserve enough space at the end of the scrollable content for the last row to clear both the footer and the scrollbar.`]}),`
`,(0,j.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,j.jsx)(t.h3,{id:`keyboard`,children:`Keyboard`}),`
`,(0,j.jsxs)(t.table,{children:[(0,j.jsx)(t.thead,{children:(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.th,{children:`Key`}),(0,j.jsx)(t.th,{children:`Action`})]})}),(0,j.jsxs)(t.tbody,{children:[(0,j.jsxs)(t.tr,{children:[(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.code,{children:`Tab`}),` / `,(0,j.jsx)(t.code,{children:`Shift + Tab`})]}),(0,j.jsx)(t.td,{children:`Move into and out of the table and between focusable controls according to the table's keyboard navigation mode`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Arrow keys`}),(0,j.jsxs)(t.td,{children:[`Navigate rows and cells. When the horizontal scrollbar has focus, `,(0,j.jsx)(t.code,{children:`Left Arrow`}),` and `,(0,j.jsx)(t.code,{children:`Right Arrow`}),` scroll the table`]})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:(0,j.jsx)(t.code,{children:`Space`})}),(0,j.jsx)(t.td,{children:`Toggle a focused selection checkbox`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.code,{children:`Enter`}),` / `,(0,j.jsx)(t.code,{children:`Space`})]}),(0,j.jsx)(t.td,{children:`Activate a focused button, such as the expansion control`})]})]})]}),`
`,(0,j.jsx)(t.p,{children:`Preserve the visible focus indicator and let text inputs handle caret movement and IME composition. When an editor closes, return focus to its trigger or cell. If a record disappears, focus a visible cell in the same column or the named table.`}),`
`,(0,j.jsx)(t.h3,{id:`aria`,children:`ARIA`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[`Name the table with `,(0,j.jsx)(t.code,{children:`aria-label`}),` or `,(0,j.jsx)(t.code,{children:`aria-labelledby`}),` in the application's language. The horizontal scrollbar uses the same name. Mark the column that identifies each record with `,(0,j.jsx)(t.code,{children:`isRowHeader`}),` and label empty action and selection headers.`]}),`
`,(0,j.jsxs)(t.li,{children:[`Give rows stable IDs and use `,(0,j.jsx)(t.code,{children:`textValue`}),` when their content is composed. Give icon-only actions and editors accessible names that identify the action or field and, where needed, the record.`]}),`
`,(0,j.jsxs)(t.li,{children:[`For sortable columns, pass `,(0,j.jsx)(t.code,{children:`sortDescriptor`}),` and `,(0,j.jsx)(t.code,{children:`onSortChange`}),`. React Aria exposes the sort direction on the header. The application supplies the sorted records. See `,(0,j.jsx)(t.strong,{children:`Sorting`}),` for the `,(0,j.jsx)(t.code,{children:`sort`}),` icon slot.`]}),`
`]}),`
`,(0,j.jsx)(t.h3,{id:`selection-and-expandable-rows`,children:`Selection and expandable rows`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[`Use `,(0,j.jsx)(t.code,{children:`Checkbox slot="selection"`}),` in selectable rows. For multiple selection, add the same slot to the header to select or clear eligible rows. Use `,(0,j.jsx)(t.code,{children:`selectedKeys`}),` and `,(0,j.jsx)(t.code,{children:`onSelectionChange`}),` when selection must persist across pages or filters. Label custom bulk actions with their scope, such as `,(0,j.jsx)(t.strong,{children:`Select this page`}),`.`]}),`
`,(0,j.jsxs)(t.li,{children:[`Give each detail row a row header or an accessible name. For a full-width detail without a row-header cell, use `,(0,j.jsx)(t.code,{children:`TableRow`}),`'s `,(0,j.jsx)(t.code,{children:`render`}),` prop to set `,(0,j.jsx)(t.code,{children:`aria-label`}),` or point `,(0,j.jsx)(t.code,{children:`aria-labelledby`}),` at visible content. Forward the row's props and ref through `,(0,j.jsx)(t.code,{children:`render`}),`.`]}),`
`,(0,j.jsxs)(t.li,{children:[`Put detail row IDs in `,(0,j.jsx)(t.code,{children:`disabledKeys`}),` with `,(0,j.jsx)(t.code,{children:`disabledBehavior="selection"`}),` to keep the details keyboard-navigable and out of bulk selection.`]}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsx)(t.li,{children:`Keep column labels to one or two words where possible. Use the default vertical centering for consistent alignment across headers and cells.`}),`
`,(0,j.jsxs)(t.li,{children:[`Compose a status with `,(0,j.jsx)(t.code,{children:`Tag`}),` or text and an icon. Use the existing controls for actions, selection and overlays.`]}),`
`,(0,j.jsxs)(t.li,{children:[`For a short passive reference in a popover or bottom sheet, use a semantic HTML `,(0,j.jsx)(t.code,{children:`<table>`}),` with a name, `,(0,j.jsx)(t.code,{children:`<th scope="col">`}),` and `,(0,j.jsx)(t.code,{children:`<th scope="row">`}),`; it avoids adding grid keyboard navigation to read-only content. Use Antares `,(0,j.jsx)(t.code,{children:`Table`}),` when users need its navigable grid, selection, sorting or pinning. Keep passive references to roughly three to five rows, fit the columns to the width, and let the overlay's content region scroll as a unit. A popover opened `,(0,j.jsx)(t.strong,{children:`from`}),` an editable cell can contain labeled controls, help and Save/Cancel.`]}),`
`,(0,j.jsx)(t.li,{children:`A tooltip can supply a short passive description. Keep its trigger outside the tooltip. An actionable comparison belongs in a dialog or on the page.`}),`
`,(0,j.jsx)(t.li,{children:`Place a large comparison on a page or in a full-screen surface. In a modal, keep the close control, content and action footer accessible as the table scrolls with the content.`}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`troubleshooting`,children:`Troubleshooting`}),`
`,(0,j.jsx)(t.p,{children:`A missing row name usually means that the collection has no meaningful row-header column. A sort arrow without reordered data means the application updated the descriptor and still passed items in their previous order. If a cell grows wider while truncation is active, check its column width and the containing layout.`}),`
`,(0,j.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-tsx`,children:`<Table>
  <TableHeader>
    <TableColumn />
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>{/* composed content */}</TableCell>
    </TableRow>
  </TableBody>
</Table>
`})}),`
`,(0,j.jsx)(t.h3,{id:`table-1`,children:`Table`}),`
`,(0,j.jsx)(o,{of:E}),`
`,(0,j.jsx)(t.h3,{id:`tableheader`,children:`TableHeader`}),`
`,(0,j.jsx)(t.p,{children:`Defines the columns of the table.`}),`
`,(0,j.jsx)(o,{of:g}),`
`,(0,j.jsx)(t.h3,{id:`tablecolumn`,children:`TableColumn`}),`
`,(0,j.jsx)(o,{of:b}),`
`,(0,j.jsx)(t.h3,{id:`tablebody`,children:`TableBody`}),`
`,(0,j.jsxs)(t.p,{children:[`Contains the table rows. Pass static children or use `,(0,j.jsx)(t.code,{children:`items`}),` with a row-rendering function.`]}),`
`,(0,j.jsx)(o,{of:y}),`
`,(0,j.jsx)(t.h3,{id:`tablerow`,children:`TableRow`}),`
`,(0,j.jsx)(t.p,{children:`Identifies a record or detail in the table collection.`}),`
`,(0,j.jsx)(o,{of:h}),`
`,(0,j.jsx)(t.h3,{id:`tablecell`,children:`TableCell`}),`
`,(0,j.jsx)(o,{of:T})]})}function A(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,j.jsx)(t,{...e,children:(0,j.jsx)(k,{...e})}):k(e)}var j;function M(){return(M=e((()=>{j=t(),n(),c(),O()})))()}M();export{A as default};