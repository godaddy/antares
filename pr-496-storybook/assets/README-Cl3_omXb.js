import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-BS7OE-Qg.js";import{_ as l,a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E,v as D,y as O}from"./table.stories-DewLdiUv.js";function k(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(s,{of:d,name:`Overview`}),`
`,(0,j.jsx)(t.h1,{id:`table`,children:`Table`}),`
`,(0,j.jsx)(t.p,{children:`Compare records, sort values, select rows and compose controls in cells.`}),`
`,(0,j.jsx)(t.p,{children:`A table helps people find a record, compare values in the same column and take action on a row. Choose a short label for each column and identify the column that names the row.`}),`
`,(0,j.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsx)(t.li,{children:`Static JSX or keyed collections of records and columns.`}),`
`,(0,j.jsx)(t.li,{children:`Sortable column labels, selection checkboxes and composed cell content.`}),`
`,(0,j.jsx)(t.li,{children:`Three sizes. Document scrolling, bounded scrolling, pinned headers and leading columns.`}),`
`,(0,j.jsx)(t.li,{children:`Alpha examples for editable values and details that span a row.`}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,j.jsxs)(t.p,{children:[`The public entry point is `,(0,j.jsx)(t.code,{children:`@godaddy/antares/Table`}),`. The examples below use the package root.`]}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-tsx`,children:`import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@godaddy/antares';

<Table aria-label="Subscriptions">
  <TableHeader>
    <TableColumn id="customer" isRowHeader>Customer</TableColumn>
    <TableColumn id="price" align="end">Monthly fee</TableColumn>
  </TableHeader>
  <TableBody>
    <TableRow id="account-27">
      <TableCell>Queen</TableCell>
      <TableCell align="end">$8</TableCell>
    </TableRow>
  </TableBody>
</Table>
`})}),`
`,(0,j.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,j.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,j.jsx)(t.p,{children:`Compare renewal amounts across two subscriptions.`}),`
`,(0,j.jsx)(a,{of:u,inline:!0}),`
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
`,(0,j.jsx)(t.h3,{id:`selection-and-sorting`,children:`Selection And Sorting`}),`
`,(0,j.jsx)(t.p,{children:`Select individual accounts or the entire collection. Sort names alphabetically and fees numerically.`}),`
`,(0,j.jsx)(a,{of:g,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { PlaygroundExample } from './table-playground';

export function SelectionAndSortingExample() {
  return <PlaygroundExample />;
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`pinned`,children:`Pinned`}),`
`,(0,j.jsx)(t.p,{children:`Scroll on both axes. The header and the first record stay above the moving rows.
The selection and identity columns stay in view when the container is wide enough.`}),`
`,(0,j.jsx)(a,{of:p,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { PlaygroundExample } from './table-playground';

export function PinnedExample() {
  return (
    <div style={{ maxWidth: '28rem' }}>
      <PlaygroundExample maxBlockSize="13rem" pinnedColumns={2} pinnedRows={1} />
    </div>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`expandable`,children:`Expandable`}),`
`,(0,j.jsx)(t.p,{children:`Alpha. Expand the account to see its lifetime value and last contact.`}),`
`,(0,j.jsx)(a,{of:f,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Icon,
  ModalTrigger,
  Modal,
  Heading,
  CloseButton,
  Content,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell
} from '@godaddy/antares';

export function ExpandableExample({ expanded = false }: { expanded?: boolean }) {
  return (
    <Table aria-label="Account details" treeColumn="details" defaultExpandedKeys={expanded ? ['queen'] : []}>
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
        <TableColumn id="details" align="end">
          Details
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="queen" textValue="Queen">
          <TableCell>Queen</TableCell>
          <TableCell align="end">$8</TableCell>
          <TableCell align="end">
            {({ isExpanded }) => (
              <Button variant="minimal" slot="chevron" aria-label="Details">
                <Icon
                  icon="chevron-down"
                  aria-hidden="true"
                  width={20}
                  height={20}
                  style={{ transform: isExpanded ? 'rotate(180deg)' : undefined }}
                />
              </Button>
            )}
          </TableCell>
          <TableRow id="queen-details" textValue="Details for Queen">
            <TableCell colSpan={3} data-detail>
              Lifetime value <strong>$12,958</strong> · Last contact 12 days ago{' '}
              <ModalTrigger>
                <Button variant="secondary" size="sm">
                  Manage account
                </Button>
                <Modal>
                  <Heading slot="title">Queen’s account</Heading>
                  <CloseButton />
                  <Content>Monthly fee $8. Last contact 12 days ago.</Content>
                </Modal>
              </ModalTrigger>
            </TableCell>
          </TableRow>
        </TableRow>
        <TableRow id="zachary">
          <TableCell>Zachary</TableCell>
          <TableCell align="end">$10</TableCell>
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`editable`,children:`Editable`}),`
`,(0,j.jsx)(t.p,{children:`Alpha. Edit a name in place, select a billing cycle or update a fee in an anchored form.
Enter commits the name, Escape restores it. The popover commits only on Save.
Enter 0 and select Save to simulate a failed request. Select Save again to retry with the same draft.`}),`
`,(0,j.jsx)(a,{of:w,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Checkbox,
  Content,
  Input,
  Label,
  Popover,
  PopoverTrigger,
  Select,
  SelectItem,
  SelectOptions,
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
                if (event.nativeEvent.isComposing) return;
                if (event.key === 'Enter') {
                  event.preventDefault();
                  event.stopPropagation();
                  commitName();
                  event.currentTarget.closest<HTMLElement>('[role="gridcell"], [role="rowheader"]')?.focus();
                }
                if (event.key === 'Escape') {
                  event.preventDefault();
                  event.stopPropagation();
                  cancelNameEdit(event.currentTarget);
                }
              }}
            />
          </TableCell>
          <TableCell variant="editable">
            <Select aria-label="Billing cycle" selectedKey={cycle} onSelectionChange={(key) => setCycle(String(key))}>
              <Button slot="trigger" data-table-editor="trigger" />
              <SelectOptions popoverProps={{ 'aria-label': 'Billing cycle options' }}>
                <SelectItem id="monthly">Monthly</SelectItem>
                <SelectItem id="annual">Annual</SelectItem>
              </SelectOptions>
            </Select>
          </TableCell>
          <TableCell variant="editable">
            <PopoverTrigger
              isOpen={open}
              onOpenChange={function toggleEditor(next) {
                if (next) {
                  setFeeDraft(fee);
                  setSaveError(false);
                }
                setOpen(next);
              }}
            >
              <Button variant="minimal" data-table-editor="trigger" aria-label={'Edit fee, ' + fee + ' dollars'}>
                \${fee}
              </Button>
              <Popover aria-label="Edit monthly fee">
                <Content>
                  <form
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
                    <TextField value={feeDraft} onChange={setFeeDraft}>
                      <Label>Fee in dollars</Label>
                      <Input required pattern="[0-9]+([.][0-9]{1,2})?" />
                    </TextField>
                    {saveError && <p role="alert">The fee could not be saved. Try again.</p>}
                    <Button type="button" onPress={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" type="submit">
                      Save
                    </Button>
                  </form>
                </Content>
              </Popover>
            </PopoverTrigger>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`scroll-with-the-page`,children:`Scroll with the page`}),`
`,(0,j.jsx)(t.p,{children:`Scroll the page to a middle account and compare its fee in the last column.
The account name stays visible on a narrow screen. Continue past the last row to release the header.`}),`
`,(0,j.jsx)(a,{of:x,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Button, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Text } from '@godaddy/antares';
import type { RefObject } from 'react';

const accounts = Array.from({ length: 36 }, (_, index) => ({
  id: 'account-' + (index + 1),
  name: 'Account ' + (index + 1),
  plan: index % 3 === 0 ? 'Business' : 'Standard',
  contact: 'Billing team ' + ((index % 6) + 1),
  fee: index % 3 === 0 ? '$18' : '$8'
}));

export function DocumentScrollExample({
  footerRef,
  actions = false,
  showReportEnd = true
}: {
  footerRef?: RefObject<HTMLElement | null>;
  actions?: boolean;
  showReportEnd?: boolean;
} = {}) {
  const table = (
    <Table aria-label="Renewals by account" pinnedColumns={1} footerRef={footerRef} style={{ minInlineSize: '40rem' }}>
      <TableHeader>
        <TableColumn id="account" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="plan">Plan</TableColumn>
        <TableColumn id="contact">Billing contact</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
        {actions && <TableColumn id="action">Action</TableColumn>}
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id}>
            <TableCell>{account.name}</TableCell>
            <TableCell>{account.plan}</TableCell>
            <TableCell>{account.contact}</TableCell>
            <TableCell align="end">{account.fee}</TableCell>
            {actions && (
              <TableCell>
                <Button aria-label={\`Open \${account.name}\`} variant="minimal">
                  Open
                </Button>
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  if (!showReportEnd) return table;

  return (
    <>
      {table}
      <Text as="p" style={{ minBlockSize: '100vh' }}>
        End of the {accounts.length}-account renewals report. Monthly fees are shown in USD.
      </Text>
    </>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`cell-content`,children:`Cell Content`}),`
`,(0,j.jsx)(t.p,{children:`Compose a lockup, a status tag and actions with contextual help. Long plan names truncate; Plan details opens the
full value in a dialog from the keyboard- and touch-accessible action. The loading row retains the column order.`}),`
`,(0,j.jsx)(a,{of:b,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Avatar,
  Button,
  CloseButton,
  Content,
  Flex,
  Icon,
  Heading,
  LinkButton,
  Modal,
  ModalTrigger,
  Skeleton,
  Tag,
  Text,
  TextLockup,
  Tooltip,
  TooltipTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow
} from '@godaddy/antares';

export function CellContentExample() {
  return (
    <Table aria-label="Accounts" style={{ inlineSize: '36rem', tableLayout: 'fixed' }}>
      <TableHeader>
        <TableColumn id="name" isRowHeader width={112}>
          Account
        </TableColumn>
        <TableColumn id="plan" width={144}>
          Plan
        </TableColumn>
        <TableColumn id="state">Status</TableColumn>
        <TableColumn id="action" align="end" width={192}>
          Action
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="queen" textValue="Queen">
          <TableCell>
            <Avatar size="sm" aria-hidden="true">
              <Text>Q</Text>
            </Avatar>
            <TextLockup size="sm">
              <Heading slot="title" level={3}>
                Queen
              </Heading>
              <Text slot="body">Monthly subscription</Text>
            </TextLockup>
          </TableCell>
          <TableCell overflow="truncate">Managed WordPress Hosting with Priority Support</TableCell>
          <TableCell>
            <Tag emphasis="success">
              <Icon icon="ok" aria-hidden="true" /> Good
            </Tag>
          </TableCell>
          <TableCell align="end">
            <Flex gap="sm" justifyContent="end" wrap="wrap">
              <ModalTrigger>
                <Button variant="inline" aria-label="View full plan for Queen">
                  Plan details
                </Button>
                <Modal>
                  <Heading slot="title">Queen’s plan</Heading>
                  <CloseButton />
                  <Content>Managed WordPress Hosting with Priority Support</Content>
                </Modal>
              </ModalTrigger>
              <TooltipTrigger>
                <LinkButton
                  href="https://www.godaddy.com/legal/agreements/universal-terms-of-service-agreement"
                  variant="inline"
                >
                  Terms
                </LinkButton>
                <Tooltip>Read the renewal conditions</Tooltip>
              </TooltipTrigger>
            </Flex>
          </TableCell>
        </TableRow>
        <TableRow id="pending" textValue="Loading account">
          <TableCell>
            <Skeleton aria-label="Loading account" />
          </TableCell>
          <TableCell />
          <TableCell />
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`tanstack-table`,children:`TanStack Table`}),`
`,(0,j.jsx)(t.p,{children:`Sort the full collection and page through the result with TanStack Table v8 and Antares Pagination.`}),`
`,(0,j.jsx)(a,{of:h,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Checkbox,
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

export function TanStackTableExample() {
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
`,(0,j.jsx)(t.h3,{id:`table-in-a-custom-modal`,children:`Table in a custom modal`}),`
`,(0,j.jsx)(t.p,{children:`Keep the final row and horizontal scrollbar reachable under an overlaid action footer.`}),`
`,(0,j.jsx)(a,{of:E,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { useCallback, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Button, ButtonGroup, CloseButton, Content, Heading, Modal, ModalTrigger } from '@godaddy/antares';
import { DocumentScrollExample } from './document-scroll.tsx';

export function OverlaidFooterExample({
  children
}: {
  children?: (footerRef: RefObject<HTMLElement | null>) => ReactNode;
} = {}) {
  const footer = useRef<HTMLDivElement | null>(null);
  const [footerElement, setFooterElement] = useState<HTMLDivElement | null>(null);
  const [footerHeight, setFooterHeight] = useState(0);
  const [tall, setTall] = useState(false);
  const connectFooter = useCallback(function connectFooter(element: HTMLDivElement | null) {
    footer.current = element;
    setFooterElement(element);
  }, []);

  useLayoutEffect(
    function observeFooterHeight() {
      if (!footerElement) return;
      function updateFooterHeight() {
        if (footerElement) setFooterHeight(footerElement.offsetHeight);
      }
      const observer = new ResizeObserver(updateFooterHeight);
      observer.observe(footerElement);
      updateFooterHeight();
      return () => observer.disconnect();
    },
    [footerElement]
  );

  return (
    <ModalTrigger>
      <Button>Review with overlaid actions</Button>
      <Modal style={{ inlineSize: 'min(90vw, 26rem)' }}>
        <Heading slot="title">Review accounts</Heading>
        <CloseButton />
        <Content>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                blockSize: '16rem',
                overflowY: 'auto',
                paddingBlockEnd: footerHeight,
                scrollPaddingBlockEnd: footerHeight
              }}
            >
              {children ? children(footer) : <DocumentScrollExample footerRef={footer} actions showReportEnd={false} />}
            </div>
            <div
              ref={connectFooter}
              style={{
                position: 'absolute',
                insetInline: 0,
                insetBlockEnd: 0,
                zIndex: 1,
                background: 'var(--color-surface-background-base, Canvas)',
                minBlockSize: tall ? '6rem' : '3rem'
              }}
            >
              <ButtonGroup>
                <Button onPress={() => setTall((value) => !value)}>Resize footer</Button>
                <Button slot="close">Finish review</Button>
              </ButtonGroup>
              {tall && <p>Review access and billing changes before continuing.</p>}
            </div>
          </div>
        </Content>
      </Modal>
    </ModalTrigger>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`search-results`,children:`Search Results`}),`
`,(0,j.jsx)(t.p,{children:`Show empty, pending and failed application results with the same collection.`}),`
`,(0,j.jsx)(a,{of:y,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Input,
  Label,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Text,
  TextField
} from '@godaddy/antares';
import { useState } from 'react';

const accounts = [
  { id: 'andrea', name: 'Andrea', monthly: '$5' },
  { id: 'queen', name: 'Queen', monthly: '$8' }
];

export function SearchResultsExample() {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'ready' | 'loading' | 'error'>('ready');
  const records = accounts.filter((account) => account.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <form
        onSubmit={function searchAccounts(event) {
          event.preventDefault();
          setSearch(query);
          setStatus('ready');
        }}
      >
        <TextField value={query} onChange={setQuery}>
          <Label>Find an account</Label>
          <Input />
        </TextField>
        <Button type="submit">Search</Button>
      </form>
      <Button onPress={() => setStatus('loading')}>Show loading</Button>
      <Button onPress={() => setStatus('error')}>Show error</Button>
      <Table aria-label="Search results" aria-busy={status === 'loading'}>
        <TableHeader>
          <TableColumn id="account" isRowHeader>
            Account
          </TableColumn>
          <TableColumn id="fee" align="end">
            Monthly fee
          </TableColumn>
        </TableHeader>
        <TableBody
          items={status === 'ready' ? records : []}
          renderEmptyState={function resultStatus() {
            if (status === 'loading') return <Text role="status">Loading accounts…</Text>;
            if (status === 'error')
              return (
                <>
                  <Text role="alert">Accounts could not load.</Text>
                  <Button onPress={() => setStatus('ready')}>Retry</Button>
                </>
              );
            return <Text>No matching accounts.</Text>;
          }}
        >
          {(account) => (
            <TableRow id={account.id}>
              <TableCell>{account.name}</TableCell>
              <TableCell align="end">{account.monthly}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`virtualized`,children:`Virtualized`}),`
`,(0,j.jsx)(t.p,{children:`Browse a windowed collection and retain edits and detail by record ID.`}),`
`,(0,j.jsx)(a,{of:l,inline:!0}),`
`,(0,j.jsx)(i,{code:`import {
  Button,
  Checkbox,
  Icon,
  Input,
  Virtualizer,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  TableLayout
} from '@godaddy/antares';
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction
} from 'react';

const accounts = Array.from({ length: 1000 }, (_, index) => ({
  id: \`ac-\${index + 1}\`,
  name: \`Account \${index + 1}\`,
  plan: index % 5 === 0 ? 'Business with priority support' : 'Standard',
  renewals: (index % 12) + 1
}));

const layoutOptions = { estimatedRowHeight: 49, estimatedHeadingHeight: 49 };
const pageLayoutOptions = { rowHeight: 56, headingHeight: 56 };

type PlanValues = Record<string, string>;
interface PlanState {
  drafts: PlanValues;
  values: PlanValues;
  setDrafts: Dispatch<SetStateAction<PlanValues>>;
  setValues: Dispatch<SetStateAction<PlanValues>>;
}
const PlanContext = createContext<PlanState | null>(null);

function PlanInput({ account }: { account: (typeof accounts)[number] }) {
  const state = useContext(PlanContext);
  if (!state) throw new Error('PlanInput requires PlanContext');
  const { drafts, values, setDrafts, setValues } = state;
  const committed = values[account.id] ?? account.plan;
  return (
    <Input
      slot="inline-editor"
      aria-label={\`Plan for \${account.name}\`}
      value={drafts[account.id] ?? committed}
      onChange={function changeDraft(event) {
        const value = event.currentTarget.value;
        setDrafts((previous) => ({ ...previous, [account.id]: value }));
      }}
      onKeyDown={function handleEditorKey(event) {
        if (event.nativeEvent.isComposing || (event.key !== 'Enter' && event.key !== 'Escape')) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.key === 'Enter') {
          const value = event.currentTarget.value;
          setValues((previous) => ({ ...previous, [account.id]: value }));
        }
        setDrafts(function removeDraft(previous) {
          const next = { ...previous };
          delete next[account.id];
          return next;
        });
        event.currentTarget.closest<HTMLElement>('[role="gridcell"]')?.focus();
      }}
    />
  );
}

interface VirtualizedExampleProps {
  pageFlow?: boolean;
  footerRef?: RefObject<HTMLElement | null>;
  pinnedRows?: number;
  recordCount?: number;
  defaultSelectedKeys?: Iterable<string | number>;
  defaultExpandedKeys?: Iterable<string | number>;
}

export function VirtualizedExample({
  pageFlow = false,
  footerRef,
  pinnedRows = 0,
  recordCount = accounts.length,
  defaultSelectedKeys,
  defaultExpandedKeys
}: VirtualizedExampleProps = {}) {
  const records = useMemo(() => accounts.slice(0, recordCount), [recordCount]);
  const disabledKeys = useMemo(() => records.map((account) => \`\${account.id}-details\`), [records]);
  const [drafts, setDrafts] = useState<PlanValues>({});
  const [values, setValues] = useState<PlanValues>({});
  const [expanded, setExpanded] = useState(() => new Set(defaultExpandedKeys));

  return (
    <PlanContext.Provider value={{ drafts, values, setDrafts, setValues }}>
      <Virtualizer
        layout={TableLayout}
        layoutOptions={pageFlow ? pageLayoutOptions : layoutOptions}
        shouldObserveItemSize={!pageFlow}
      >
        <Table
          aria-label="Account directory"
          selectionMode="multiple"
          disabledKeys={disabledKeys}
          disabledBehavior="selection"
          defaultSelectedKeys={defaultSelectedKeys}
          pinnedColumns={2}
          pinnedRows={pinnedRows}
          footerRef={footerRef}
          treeColumn="detail"
          expandedKeys={expanded}
          onExpandedChange={setExpanded}
          style={pageFlow ? undefined : { blockSize: '16rem' }}
        >
          <TableHeader>
            <TableColumn id="select" width={64} minWidth={64} aria-label="Selection">
              <Checkbox slot="selection" />
            </TableColumn>
            <TableColumn id="name" isRowHeader minWidth={160}>
              Account
            </TableColumn>
            <TableColumn id="plan" minWidth={180}>
              Plan
            </TableColumn>
            <TableColumn id="renewals" align="end" minWidth={128}>
              Renewals
            </TableColumn>
            <TableColumn id="detail" minWidth={96}>
              Details
            </TableColumn>
          </TableHeader>
          <TableBody items={records}>
            {function accountRow(account) {
              return (
                <TableRow id={account.id} textValue={account.name}>
                  <TableCell>
                    <Checkbox slot="selection" />
                  </TableCell>
                  <TableCell>{account.name}</TableCell>
                  <TableCell variant="editable">
                    <PlanInput account={account} />
                  </TableCell>
                  <TableCell align="end">{account.renewals}</TableCell>
                  <TableCell>
                    {({ isExpanded }) => (
                      <Button slot="chevron" variant="minimal" aria-label="Details">
                        <Icon icon={isExpanded ? 'chevron-up' : 'chevron-down'} aria-hidden="true" />
                      </Button>
                    )}
                  </TableCell>
                  <TableRow
                    id={\`\${account.id}-details\`}
                    textValue={\`Details for \${account.name}\`}
                    render={(props) => (
                      <div {...props} aria-labelledby={undefined} aria-label={\`Details for \${account.name}\`} />
                    )}
                  >
                    <TableCell colSpan={5} data-detail>
                      Billing preferences and renewal history for {account.name}.
                    </TableCell>
                  </TableRow>
                </TableRow>
              );
            }}
          </TableBody>
        </Table>
      </Virtualizer>
    </PlanContext.Provider>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`virtualized-document`,children:`Virtualized Document`}),`
`,(0,j.jsx)(t.p,{children:`Keep document scrolling while mounting a window of the table’s records.`}),`
`,(0,j.jsx)(a,{of:D,inline:!0}),`
`,(0,j.jsx)(i,{code:`import { Text } from '@godaddy/antares';
import { VirtualizedExample } from './virtualized.tsx';

export function VirtualizedDocumentExample() {
  return (
    <>
      <Text as="p">Account billing report</Text>
      <VirtualizedExample pageFlow />
      <Text as="p" style={{ minBlockSize: '100vh' }}>
        End of account billing report
      </Text>
    </>
  );
}`,language:`tsx`}),`
`,(0,j.jsx)(t.h3,{id:`using-tanstack-table-v8`,children:`Using TanStack Table v8`}),`
`,(0,j.jsxs)(t.p,{children:[`If your application already uses TanStack, keep its column definitions and row model. The `,(0,j.jsx)(t.strong,{children:`TanStack Table`}),` example above renders a flat collection with one active sort column and two accounts per page. Applications using this recipe can install its dependency with `,(0,j.jsx)(t.code,{children:`pnpm add @tanstack/react-table@8`}),`.`]}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[`Pass a business key to `,(0,j.jsx)(t.code,{children:`getRowId`}),`, then use `,(0,j.jsx)(t.code,{children:`row.id`}),` on `,(0,j.jsx)(t.code,{children:`TableRow`}),`. Render `,(0,j.jsx)(t.code,{children:`model.getRowModel().rows`}),` so the visible rows follow the current sort and page.`]}),`
`,(0,j.jsxs)(t.li,{children:[`Let the Antares column handle pointer and keyboard activation. Translate its `,(0,j.jsx)(t.code,{children:`onSortChange`}),` to `,(0,j.jsx)(t.code,{children:`model.setSorting`}),` and derive `,(0,j.jsx)(t.code,{children:`sortDescriptor`}),` from that same state. Attach the sort action once.`]}),`
`,(0,j.jsxs)(t.li,{children:[`Give Antares `,(0,j.jsx)(t.code,{children:`Pagination`}),` the value `,(0,j.jsx)(t.code,{children:`pageIndex + 1`}),` and translate its `,(0,j.jsx)(t.code,{children:`onChange`}),` back to `,(0,j.jsx)(t.code,{children:`page - 1`}),`. Sorting applies to the full collection before the page is sliced.`]}),`
`]}),`
`,(0,j.jsxs)(t.p,{children:[`For a remote collection, send sorting and pagination together with the request, and configure TanStack for manual sorting and pagination. `,(0,j.jsx)(t.a,{href:`https://tanstack.com/table/v8/docs/guide/sorting`,rel:`nofollow`,children:`TanStack sorting`}),` · `,(0,j.jsx)(t.a,{href:`https://tanstack.com/table/v8/docs/guide/pagination`,rel:`nofollow`,children:`TanStack pagination`})]}),`
`,(0,j.jsx)(t.h3,{id:`virtualizing-a-large-table`,children:`Virtualizing a large table`}),`
`,(0,j.jsxs)(t.p,{children:[`The `,(0,j.jsx)(t.strong,{children:`Virtualized table`}),` example uses the existing Antares `,(0,j.jsx)(t.code,{children:`Virtualizer`}),` and `,(0,j.jsx)(t.code,{children:`TableLayout`}),` from the Table entry point. Give the Table a definite block size for a grid that scrolls inside the page. The grid owns both axes. Use stable record IDs so row selection survives when a row leaves the DOM.`]}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-tsx`,children:`<Virtualizer layout={TableLayout} layoutOptions={{ estimatedRowHeight: 49, estimatedHeadingHeight: 49 }} shouldObserveItemSize>
  <Table aria-label="Account directory" style={{ blockSize: '16rem' }}>
    {/* Compose TableHeader and TableBody as in the full example above. */}
  </Table>
</Virtualizer>
`})}),`
`,(0,j.jsxs)(t.p,{children:[`Use estimated heights for wrapping text. The layout remeasures rendered items. For uniform rows with known heights, `,(0,j.jsx)(t.code,{children:`rowHeight`}),` and `,(0,j.jsx)(t.code,{children:`headingHeight`}),` take pixel values. The base table layout keeps its header visible in a bounded grid. Custom pinned columns and body rows belong to the layout in this mode. Table supplies its sticky options to the Antares `,(0,j.jsx)(t.code,{children:`TableLayout`}),`.`]}),`
`,(0,j.jsxs)(t.p,{children:[`For page-flow virtualization, omit the grid height. The document owns vertical scroll and the grid owns horizontal position. See `,(0,j.jsx)(t.strong,{children:`Virtualized document`}),` for the page boundary and sticky header release.`]}),`
`,(0,j.jsxs)(t.p,{children:[`For uniform rows, the document example passes fixed `,(0,j.jsx)(t.code,{children:`rowHeight`}),` and `,(0,j.jsx)(t.code,{children:`headingHeight`}),` through `,(0,j.jsx)(t.code,{children:`layoutOptions`}),`. The bounded example uses `,(0,j.jsx)(t.code,{children:`estimatedRowHeight`}),` and `,(0,j.jsx)(t.code,{children:`estimatedHeadingHeight`}),` with `,(0,j.jsx)(t.code,{children:`shouldObserveItemSize`}),` to measure its visible rows. Set `,(0,j.jsx)(t.code,{children:`stickyHeader`}),`, `,(0,j.jsx)(t.code,{children:`pinnedColumns`}),` and `,(0,j.jsx)(t.code,{children:`pinnedRows`}),` on Table. Table supplies those settings to `,(0,j.jsx)(t.code,{children:`TableLayout`}),`.`]}),`
`,(0,j.jsx)(t.p,{children:`Virtualization limits mounted cells. Loading, filtering, sorting and pagination remain decisions about the data. Server rendering still builds the collection, and the browser measures the viewport before it can display a window of rows. For expensive initial data, page or progressively load the records.`}),`
`,(0,j.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,j.jsxs)(t.p,{children:[(0,j.jsx)(t.code,{children:`size`}),` sets the cell padding, base type and size context. Choose `,(0,j.jsx)(t.code,{children:`sm`}),`, `,(0,j.jsx)(t.code,{children:`md`}),` or `,(0,j.jsx)(t.code,{children:`lg`}),`. An explicit size wins over a surrounding `,(0,j.jsx)(t.code,{children:`SizeProvider`}),`. Medium is the default. Set the size of nested tags and text lockups to the intended tier when composing them.`]}),`
`,(0,j.jsxs)(t.table,{children:[(0,j.jsx)(t.thead,{children:(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.th,{children:`Table size`}),(0,j.jsx)(t.th,{children:`Block / inline padding`}),(0,j.jsx)(t.th,{children:`Space between items`}),(0,j.jsx)(t.th,{children:`Icon`}),(0,j.jsx)(t.th,{children:`Text lockup / tag`})]})}),(0,j.jsxs)(t.tbody,{children:[(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Small`}),(0,j.jsx)(t.td,{children:`0.5 / 1 GU`}),(0,j.jsx)(t.td,{children:`0.5 GU`}),(0,j.jsx)(t.td,{children:`20 px`}),(0,j.jsx)(t.td,{children:`xs / sm`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Medium`}),(0,j.jsx)(t.td,{children:`1.5 / 2 GU`}),(0,j.jsx)(t.td,{children:`1 GU`}),(0,j.jsx)(t.td,{children:`24 px`}),(0,j.jsx)(t.td,{children:`sm / md`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Large`}),(0,j.jsx)(t.td,{children:`2.5 / 3 GU`}),(0,j.jsx)(t.td,{children:`1.5 GU`}),(0,j.jsx)(t.td,{children:`28 px`}),(0,j.jsx)(t.td,{children:`md / lg`})]})]})]}),`
`,(0,j.jsxs)(t.p,{children:[`Use `,(0,j.jsx)(t.code,{children:`align="end"`}),` for comparable numbers and trailing actions. Match column and cell alignment. Editable numbers align to the start. Cell text wraps by default. For `,(0,j.jsx)(t.code,{children:`overflow="truncate"`}),`, give the column a bounded width and provide a way to read the whole value with keyboard, touch and assistive technology.`]}),`
`,(0,j.jsxs)(t.p,{children:[`In a native table the header sticks by default. Set `,(0,j.jsx)(t.code,{children:`stickyHeader={false}`}),` for a short table in an overlay. `,(0,j.jsx)(t.code,{children:`pinnedColumns={2}`}),` requests the first two columns in reading order. A selection column counts toward that number. `,(0,j.jsx)(t.code,{children:`pinnedRows`}),` counts additional leading body rows. Give the table a `,(0,j.jsx)(t.code,{children:`maxBlockSize`}),` only when it needs its own vertical scroll area. By default, scrolling belongs to the page or enclosing dialog.`]}),`
`,(0,j.jsxs)(t.p,{children:[`When the table overflows, it reserves space for a scrollable column. As the available width shrinks, it releases pins and keeps the first requested `,(0,j.jsx)(t.code,{children:`isRowHeader`}),` column pinned while it fits alongside the reserved space. The requested pins return as space becomes available. Set a minimum on the first data `,(0,j.jsx)(t.code,{children:`TableColumn`}),` after the requested pins to control that reserve. In a native table use `,(0,j.jsx)(t.code,{children:`style={{ minInlineSize: 120 }}`}),`. In a virtualized table use `,(0,j.jsx)(t.code,{children:`minWidth={120}`}),`. Without an explicit minimum, the native table uses the rendered width and the virtualized table uses React Aria's default minimum.`]}),`
`,(0,j.jsxs)(t.p,{children:[`For RTL, set `,(0,j.jsx)(t.code,{children:`dir="rtl"`}),` on the table or an ancestor and pass your application's RTL locale to React Aria's `,(0,j.jsx)(t.code,{children:`I18nProvider`}),`. This keeps logical positioning and keyboard navigation in the same direction in both table modes.`]}),`
`,(0,j.jsx)(t.p,{children:`When the browser hides its scrollbar, the table reserves space for the horizontal control so the final row can scroll clear of it.`}),`
`,(0,j.jsx)(t.h3,{id:`who-should-scroll`,children:`Who should scroll?`}),`
`,(0,j.jsxs)(t.p,{children:[`A table inside a custom modal follows the modal content's vertical scroll. If the footer overlays the lower rows, the modal shares the footer's position and leaves space at the end of its scroll region. Pass a ref to the covering footer through `,(0,j.jsx)(t.code,{children:`footerRef`}),` and give the modal content trailing padding at least as tall as the overlapping footer. That padding lets the final row and its actions move above the footer. If the modal reserves space for its footer outside the scrollable content, omit the ref. Open `,(0,j.jsx)(t.strong,{children:`Table in a custom modal`}),` to try the overlaid footer and its resize action.`]}),`
`,(0,j.jsxs)(t.table,{children:[(0,j.jsx)(t.thead,{children:(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.th,{children:`Layout`}),(0,j.jsx)(t.th,{children:`Example to open`}),(0,j.jsx)(t.th,{children:`What to check`})]})}),(0,j.jsxs)(t.tbody,{children:[(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Report with content above and below the table`}),(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.strong,{children:`Scroll with the page`}),`. Leave the height unset.`]}),(0,j.jsx)(t.td,{children:`At a narrow width, scroll to Account 18. Reach its fee horizontally, then continue down past Account 36. The header should leave with the table.`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Work area with filters and actions that stay in view`}),(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.strong,{children:`Pinned`}),`. Reserve the available height for the table. In a full-height grid, `,(0,j.jsx)(t.code,{children:`auto minmax(0, 1fr) auto`}),` lets the filters and footer take their natural heights.`]}),(0,j.jsx)(t.td,{children:`With tall filters, zoom, or wrapped rows, the horizontal bar at the bottom of the panel must still be reachable. A fixed maximum caps the panel's height but cannot tell how far down the page the panel starts.`})]}),(0,j.jsxs)(t.tr,{children:[(0,j.jsx)(t.td,{children:`Large data set in a bounded region`}),(0,j.jsxs)(t.td,{children:[(0,j.jsx)(t.strong,{children:`Virtualized table`}),`. Set the available height on the grid inside the virtualizer.`]}),(0,j.jsx)(t.td,{children:`Move focus beyond the mounted rows, scroll to the last column, then return to the selected account.`})]})]})]}),`
`,(0,j.jsx)(t.h3,{id:`editing-in-a-cell`,children:`Editing in a cell`}),`
`,(0,j.jsxs)(t.p,{children:[`Use Antares `,(0,j.jsx)(t.code,{children:`Input`}),` with `,(0,j.jsx)(t.code,{children:`slot="inline-editor"`}),` inside `,(0,j.jsx)(t.code,{children:`TableCell variant="editable"`}),`. The cell supplies spacing, typography and focus treatment. A Select trigger or a button that opens a form can opt into the editable trigger treatment with `,(0,j.jsx)(t.code,{children:`data-table-editor="trigger"`}),`.`]}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-tsx`,children:`<TableCell variant="editable">
  <Input slot="inline-editor" aria-label="Account name" />
</TableCell>
`})}),`
`,(0,j.jsxs)(t.p,{children:[`A conventional field fits in a form opened from the cell. The `,(0,j.jsx)(t.strong,{children:`Editable`}),` example uses `,(0,j.jsx)(t.code,{children:`TextField`}),`, `,(0,j.jsx)(t.code,{children:`Label`}),` and `,(0,j.jsx)(t.code,{children:`Input`}),` for the amount in that popover. Editable numbers align to the start in English.`]}),`
`,(0,j.jsxs)(t.p,{children:[`The application chooses when to commit an edit and how to validate or save it. The `,(0,j.jsx)(t.strong,{children:`Editable`}),` and `,(0,j.jsx)(t.strong,{children:`Expandable`}),` examples are Alpha patterns for tables. The application supplies the content of expanded rows and decides when to load it.`]}),`
`,(0,j.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,j.jsxs)(t.p,{children:[`Name the table with `,(0,j.jsx)(t.code,{children:`aria-label`}),` or `,(0,j.jsx)(t.code,{children:`aria-labelledby`}),`. Mark at least one meaningful column `,(0,j.jsx)(t.code,{children:`isRowHeader`}),`. Give blank headers for an action or checkbox an accessible name. A row id stays the same through sorting and editing. Set `,(0,j.jsx)(t.code,{children:`textValue`}),` on rows with composed content.`]}),`
`,(0,j.jsxs)(t.p,{children:[`Set `,(0,j.jsx)(t.code,{children:`scrollbarLabel`}),` to localize the name of the auxiliary horizontal scrollbar. The default is “Horizontal table scroll.”`]}),`
`,(0,j.jsxs)(t.p,{children:[`Use `,(0,j.jsx)(t.code,{children:`Checkbox slot="selection"`}),` in the header and each selectable row. RAC manages the mixed state and the association with the row. Keep the row's text and background stable during selection and hover. Preserve a visible keyboard focus indicator.`]}),`
`,(0,j.jsxs)(t.p,{children:[`The application decides which records its bulk action selects and whether selection persists after paging or filtering. Use `,(0,j.jsx)(t.code,{children:`selectedKeys`}),` and `,(0,j.jsx)(t.code,{children:`onSelectionChange`}),` to control selection. In an application that selects one page at a time, label the action `,(0,j.jsx)(t.strong,{children:`Select this page`}),`. An application that selects across pages can provide a bulk action with a label such as `,(0,j.jsx)(t.strong,{children:`Select all 1,000 results`}),` and manage those records in its data model.`]}),`
`,(0,j.jsxs)(t.p,{children:[`Give each expanded detail row an identifying cell or a label. For a full-width detail without a row-header cell, use the row's `,(0,j.jsx)(t.code,{children:`render`}),` prop to replace the generated `,(0,j.jsx)(t.code,{children:`aria-labelledby`}),` with an `,(0,j.jsx)(t.code,{children:`aria-label`}),`, or point it to a unique label inside the detail. Forward the row's props and ref through `,(0,j.jsx)(t.code,{children:`render`}),`. Include detail row IDs in `,(0,j.jsx)(t.code,{children:`disabledKeys`}),` with `,(0,j.jsx)(t.code,{children:`disabledBehavior="selection"`}),` to keep keyboard navigation available and limit selection to the records.`]}),`
`,(0,j.jsxs)(t.p,{children:[`Sorting uses `,(0,j.jsx)(t.code,{children:`allowsSorting`}),`, `,(0,j.jsx)(t.code,{children:`sortDescriptor`}),` and `,(0,j.jsx)(t.code,{children:`onSortChange`}),`. The application returns records in the requested order. Use a numeric comparison for amounts and a locale-aware comparison for names.`]}),`
`,(0,j.jsx)(t.p,{children:`For a text editor, preserve caret navigation and IME composition. Label the control with its row and column when several rows can be edited. Restore focus when an anchored editor closes. Give every disclosure and icon-only action an accessible name.`}),`
`,(0,j.jsx)(t.p,{children:`If filtering removes the row behind an open editor, keep its draft by record key and move focus to a visible cell in the same column. Focus the named grid when that column has no visible focus target.`}),`
`,(0,j.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsx)(t.li,{children:`Keep column labels to one or two words where possible. Align headers to the bottom and data cells to the top.`}),`
`,(0,j.jsxs)(t.li,{children:[`Compose a status with `,(0,j.jsx)(t.code,{children:`Tag`}),` or text and an icon. Use the existing controls for actions, selection and overlays.`]}),`
`,(0,j.jsxs)(t.li,{children:[`A popover containing a table works best as a short, passive reading aid. Design suggests roughly three to five rows as an upper guide for small surfaces, including bottom sheets. Fit the columns to the available width. The entire popover scrolls together. A popover opened `,(0,j.jsx)(t.strong,{children:`from`}),` an editable cell can contain labeled controls, help and Save/Cancel.`]}),`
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
`,(0,j.jsx)(o,{of:m}),`
`,(0,j.jsx)(t.h3,{id:`tableheader`,children:`TableHeader`}),`
`,(0,j.jsx)(o,{of:v}),`
`,(0,j.jsx)(t.h3,{id:`tablecolumn`,children:`TableColumn`}),`
`,(0,j.jsx)(o,{of:_}),`
`,(0,j.jsx)(t.h3,{id:`tablebody`,children:`TableBody`}),`
`,(0,j.jsx)(o,{of:T}),`
`,(0,j.jsx)(t.h3,{id:`tablerow`,children:`TableRow`}),`
`,(0,j.jsx)(o,{of:S}),`
`,(0,j.jsx)(t.h3,{id:`tablecell`,children:`TableCell`}),`
`,(0,j.jsx)(o,{of:C})]})}function A(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,j.jsx)(t,{...e,children:(0,j.jsx)(k,{...e})}):k(e)}var j;function M(){return(M=e((()=>{j=t(),n(),c(),O()})))()}M();export{A as default};