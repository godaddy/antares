import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react';
import {
  Button,
  Checkbox,
  Flex,
  Icon,
  Input,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Tag,
  Text,
  Virtualizer,
  type ScaleSize,
  type TableLayoutOptions,
  type TableProps
} from '@godaddy/antares';
import tableStyles from '../src/index.module.css';

type Renderer = 'standard' | 'virtualized';
type SelectionMode = 'none' | 'single' | 'multiple';
type SortColumn = 'name' | 'age' | 'plan' | 'fee';

interface Account {
  id: string;
  name: string;
  age: number;
  plan: string;
  fee: number;
  region: string;
  renewal: string;
  lastPayment: string;
  seats: number;
  owner: string;
  status: string;
  channel: string;
  accountId: string;
}

/** Select a renderer and compose the supported table layout and collection options. */
export interface TablePlaygroundExampleProps {
  /** Table renderer. */
  renderer?: Renderer;

  /** Reading direction for the table and its scrollports. */
  direction?: 'ltr' | 'rtl';

  /** Cell density and inherited size for Antares controls inside cells. */
  size?: ScaleSize;

  /** Row selection behavior. */
  selectionMode?: SelectionMode;

  /** Enable sorting on the name, age, plan and fee columns. */
  sortable?: boolean;

  /** Keep the table header visible while the rows scroll. */
  stickyHeader?: boolean;

  /** Number of leading columns to pin, including the selection column. */
  pinnedColumns?: number;

  /** Combine adjacent cells on alternating rows when the cells share a scroll region. */
  mergedCells?: boolean;

  /** Number of leading data rows to pin. */
  pinnedRows?: number;

  /** Scroll viewport height, in CSS pixels. */
  maxBlockSize?: number;

  /** Bound vertical scrolling. Sticky headers and pinned rows use this table's native scrollport. */
  boundedScroll?: boolean;

  /** Number of records to render. Defaults to 30 for Standard and 200 for Virtualized. */
  rowCount?: number;

  /** Show the Actions column with inline editing and deletion controls. */
  actions?: boolean;
}

const names = ['Andrea', 'Bryan', 'Kelly', 'Queen', 'Royce', 'Steven', 'Tran', 'Veronica', 'Zachary'];
const plans = ['Standard', 'Business', 'Team'];
const regions = ['North America', 'Europe', 'Latin America', 'Asia Pacific'];
const statuses = ['Active', 'Review', 'Past due'];
const channels = ['Self service', 'Partner', 'Sales assisted'];

function createAccounts(count: number): Account[] {
  return Array.from({ length: count }, function createAccount(_, index) {
    return {
      id: `account-${index + 1}`,
      name: `${names[index % names.length]} ${Math.floor(index / names.length) + 1}`,
      age: 18 + ((index * 7) % 72),
      plan: plans[index % plans.length],
      fee: [5, 8, 10, 18][index % 4],
      region: regions[index % regions.length],
      renewal: `${['Jan', 'Mar', 'Jun', 'Sep', 'Dec'][index % 5]} ${2026 + (index % 2)}`,
      lastPayment: `${String((index % 27) + 1).padStart(2, '0')} ${['Jan', 'Apr', 'Jul', 'Oct'][index % 4]} 2026`,
      seats: [12, 48, 120, 240][index % 4],
      owner: `${names[(index + 4) % names.length]} ${['Lee', 'Jordan', 'Diaz', 'Morgan'][index % 4]}`,
      status: statuses[index % statuses.length],
      channel: channels[index % channels.length],
      accountId: `AC-${String(1001 + index).padStart(4, '0')}`
    };
  });
}

const feeColumn = { id: 'fee', label: 'Monthly fee', width: 160, sortable: true, align: 'end' } as const;
const actionsColumnWidth = 180;

const accountColumns = [
  { id: 'name', label: 'Name', width: 180, sortable: true, isRowHeader: true },
  { id: 'age', label: 'Age', width: 100, sortable: true, align: 'end' },
  { id: 'plan', label: 'Plan', width: 180, sortable: true },
  feeColumn,
  { id: 'region', label: 'Region', width: 170 },
  { id: 'renewal', label: 'Renewal', width: 150 },
  { id: 'lastPayment', label: 'Last payment', width: 160 },
  { id: 'seats', label: 'Seats', width: 100, align: 'end' },
  { id: 'owner', label: 'Owner', width: 180 },
  { id: 'status', label: 'Status', width: 140 },
  { id: 'channel', label: 'Channel', width: 180 },
  { id: 'accountId', label: 'Account ID', width: 140 }
] as const;

function compareAccounts(a: Account, b: Account, column: SortColumn) {
  const left = a[column];
  const right = b[column];
  return typeof left === 'string' ? left.localeCompare(String(right)) : Number(left) - Number(right);
}

interface ActionFocus {
  action: 'edit' | 'delete';
  accountIds: string[];
}

/** Interactive reference for table density, collection behavior, scrolling and virtualized parity. */
export function TablePlaygroundExample({
  renderer = 'standard',
  direction = 'ltr',
  size = 'md',
  selectionMode = 'multiple',
  sortable = true,
  stickyHeader = true,
  pinnedColumns = 0,
  mergedCells = false,
  pinnedRows = 0,
  maxBlockSize = 320,
  boundedScroll = false,
  rowCount,
  actions = true
}: TablePlaygroundExampleProps) {
  const resolvedRowCount = rowCount ?? (renderer === 'virtualized' ? 200 : 30);
  const [accounts, setAccounts] = useState(() => createAccounts(resolvedRowCount));
  const [selectedKeys, setSelectedKeys] = useState<Parameters<NonNullable<TableProps['onSelectionChange']>>[0]>(
    new Set(['account-2'])
  );
  const [editor, setEditor] = useState<{ id: string; name: string } | null>(null);
  const tableRef = useRef<HTMLTableElement | HTMLDivElement>(null);
  const pendingFocus = useRef<ActionFocus | null>(null);
  const [sortDescriptor, setSortDescriptor] = useState<NonNullable<TableProps['sortDescriptor']>>({
    column: 'name',
    direction: 'ascending'
  });

  useEffect(
    function syncRecordCount() {
      setAccounts(createAccounts(resolvedRowCount));
      setSelectedKeys(new Set(['account-2']));
      setEditor(null);
    },
    [resolvedRowCount]
  );

  const editing = actions ? editor : null;
  useEffect(
    function closeEditorWhenActionsAreHidden() {
      if (!actions) setEditor(null);
    },
    [actions]
  );

  const editingKey = editing?.id;
  const canSelect = selectionMode !== 'none';
  const virtualized = renderer === 'virtualized';
  // The first four data columns are Name, Age, Plan, and Monthly fee.
  const pinnedDataColumns = Math.floor(pinnedColumns) - Number(canSelect);

  useEffect(
    function restoreActionFocus() {
      const request = pendingFocus.current;
      const grid = tableRef.current;
      if (!request || !grid) return;
      pendingFocus.current = null;

      // Wait for React Aria to mount the updated collection before looking for the action.
      const frame = requestAnimationFrame(function focusUpdatedAction() {
        const { activeElement, body, documentElement } = grid.ownerDocument;
        if (activeElement !== body && !grid.contains(activeElement)) return;

        const scrollport = virtualized ? grid : (grid.parentElement ?? grid);
        const viewport = scrollport.getBoundingClientRect();
        // React Aria temporarily disables pointer events during virtual scrolling. Use geometry for keyboard focus.
        function isInView(button: HTMLButtonElement) {
          const { left, top, width, height } = button.getBoundingClientRect();
          const x = left + width / 2;
          const y = top + height / 2;
          return (
            x >= Math.max(0, viewport.left) &&
            x < Math.min(documentElement.clientWidth, viewport.left + scrollport.clientWidth) &&
            y >= Math.max(0, viewport.top) &&
            y < Math.min(documentElement.clientHeight, viewport.top + scrollport.clientHeight)
          );
        }

        const attribute = `data-account-${request.action}`;
        const preferred = request.accountIds
          .map((id) => grid.querySelector<HTMLButtonElement>(`[${attribute}="${id}"]`))
          .find((button) => button && isInView(button));
        const target =
          preferred ?? Array.from(grid.querySelectorAll<HTMLButtonElement>(`[${attribute}]`)).find(isInView);
        (target ?? grid).focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    },
    [accounts, editingKey, virtualized]
  );

  function cancelEditing() {
    if (!editing) return;
    pendingFocus.current = { action: 'edit', accountIds: [editing.id] };
    setEditor(null);
  }

  function saveEditing(name: string) {
    if (!editing) return;
    setAccounts((current) => current.map((account) => (account.id === editing.id ? { ...account, name } : account)));
    cancelEditing();
  }

  function deleteAccount(id: string) {
    const index = sortedAccounts.findIndex((account) => account.id === id);
    const neighbors = [sortedAccounts[index + 1], sortedAccounts[index - 1]];
    pendingFocus.current = {
      action: 'delete',
      accountIds: neighbors.flatMap((account) => (account ? [account.id] : []))
    };
    setAccounts((current) => current.filter((account) => account.id !== id));
    setSelectedKeys(function removeSelection(current) {
      if (current === 'all' || !current.has(id)) return current;
      const next = new Set(current);
      next.delete(id);
      return next;
    });
  }

  const sortedAccounts = useMemo(
    () =>
      sortable
        ? [...accounts].sort(function sortRows(a, b) {
            const comparison = compareAccounts(a, b, sortDescriptor.column as SortColumn);
            return sortDescriptor.direction === 'ascending' ? comparison : -comparison;
          })
        : accounts,
    [accounts, sortDescriptor, sortable]
  );
  const mergedRowKeys = useMemo(
    function getMergedRowKeys() {
      const keys = new Set<string>();
      if (mergedCells) {
        for (let index = 0; index < sortedAccounts.length; index += 2) keys.add(sortedAccounts[index].id);
      }
      return keys;
    },
    [mergedCells, sortedAccounts]
  );
  const columnSize = (minimum: number) =>
    virtualized ? { minWidth: minimum } : { style: { minInlineSize: minimum, boxSizing: 'border-box' as const } };
  const table = (
    <Table
      ref={tableRef}
      aria-label={`Account renewals (${renderer})`}
      dir={direction}
      size={size}
      stickyHeader={stickyHeader}
      pinnedColumns={pinnedColumns}
      pinnedRows={pinnedRows}
      containerProps={boundedScroll ? { style: { maxBlockSize } } : undefined}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      onSelectionChange={setSelectedKeys}
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
    >
      <TableHeader>
        {canSelect ? (
          <TableColumn id="selection" aria-label="Selection" {...columnSize(64)}>
            {selectionMode === 'multiple' ? <Checkbox slot="selection" /> : null}
          </TableColumn>
        ) : null}
        {accountColumns.map(function renderColumn(column) {
          const allowsSorting = sortable && 'sortable' in column;
          const descending = sortDescriptor.column === column.id && sortDescriptor.direction === 'descending';
          return (
            <TableColumn
              key={column.id}
              id={column.id}
              isRowHeader={'isRowHeader' in column}
              align={'align' in column ? column.align : undefined}
              allowsSorting={allowsSorting}
              {...columnSize(column.width)}
            >
              {column.label}
              {allowsSorting && <Icon slot="sort" icon={descending ? 'arrow-up' : 'arrow-down'} />}
            </TableColumn>
          );
        })}
        {actions && (
          <TableColumn id="actions" {...columnSize(actionsColumnWidth)}>
            Actions
          </TableColumn>
        )}
      </TableHeader>
      <TableBody
        items={sortedAccounts}
        dependencies={[canSelect, actions, editingKey, size, sortedAccounts, mergedRowKeys, pinnedDataColumns]}
      >
        {function renderAccount(account) {
          const mergeRow = mergedRowKeys.has(account.id);
          const mergeNameAndAge = mergeRow && pinnedDataColumns !== 1;
          const mergePlanAndFee = mergeRow && pinnedDataColumns !== 3;

          return (
            <TableRow id={account.id} textValue={account.name}>
              {canSelect ? (
                <TableCell>
                  <Checkbox slot="selection" />
                </TableCell>
              ) : null}
              {/* Reset the collection span explicitly when splitting a merged cell. */}
              <TableCell colSpan={mergeNameAndAge ? 2 : 1} variant={editingKey === account.id ? 'editable' : undefined}>
                {editingKey === account.id ? <NameEditor name={account.name} /> : account.name}
                {mergeNameAndAge && editingKey !== account.id && ` · ${account.age}`}
              </TableCell>
              {!mergeNameAndAge && <TableCell align="end">{account.age}</TableCell>}
              <TableCell colSpan={mergePlanAndFee ? 2 : 1}>
                <Tag size={size}>{account.plan}</Tag>
                {mergePlanAndFee && ` · $${account.fee}`}
              </TableCell>
              {!mergePlanAndFee && <TableCell align="end">${account.fee}</TableCell>}
              <TableCell>{account.region}</TableCell>
              <TableCell>{account.renewal}</TableCell>
              <TableCell>{account.lastPayment}</TableCell>
              <TableCell align="end">{account.seats}</TableCell>
              <TableCell>{account.owner}</TableCell>
              <TableCell>
                <Tag size={size}>{account.status}</Tag>
              </TableCell>
              <TableCell>{account.channel}</TableCell>
              <TableCell>{account.accountId}</TableCell>
              {actions && (
                <TableCell>
                  {editingKey === account.id ? (
                    <Flex gap="sm">
                      <SaveNameButton name={account.name} />
                      <Button size="sm" aria-label={`Cancel editing ${account.name}`} onPress={cancelEditing}>
                        Cancel
                      </Button>
                    </Flex>
                  ) : (
                    <Flex gap="sm">
                      <Button
                        size="sm"
                        variant="minimal"
                        aria-label={`Edit ${account.name}`}
                        data-account-edit={account.id}
                        isDisabled={editingKey !== undefined}
                        onPress={() => setEditor({ id: account.id, name: account.name })}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        aria-label={`Delete ${account.name}`}
                        data-account-delete={account.id}
                        isDisabled={editingKey !== undefined}
                        onPress={() => deleteAccount(account.id)}
                      >
                        Delete
                      </Button>
                    </Flex>
                  )}
                </TableCell>
              )}
            </TableRow>
          );
        }}
      </TableBody>
    </Table>
  );

  return (
    <Flex dir={direction} direction="column" gap="md">
      <Flex as="section" direction="column" gap="sm" style={{ minBlockSize: '35vh' }}>
        <Text as="h2">Account renewals</Text>
        <Text as="p">
          Turn off bounded scroll and scroll down to see when the sticky header and pinned rows reach the top of the
          page.
        </Text>
        {mergedCells && (
          <Text as="p">
            Alternate rows have merged cells. With selection enabled, pin three columns to keep Name and Age fixed while
            Plan and Monthly fee scroll together. A pair renders as separate cells when the pinned boundary falls
            between its columns.
          </Text>
        )}
      </Flex>
      <TablePlaygroundDraft session={editing} onSave={saveEditing} onCancel={cancelEditing}>
        {virtualized ? (
          <PlaygroundVirtualizer size={size} sortable={sortable} actions={actions}>
            {table}
          </PlaygroundVirtualizer>
        ) : (
          table
        )}
      </TablePlaygroundDraft>
      <Flex as="section" direction="column" gap="sm" style={{ minBlockSize: '100vh' }}>
        <Text as="h2">Renewal notes</Text>
        <Text as="p">
          Scroll past the last account to see where the sticky header and pinned rows leave the viewport.
        </Text>
      </Flex>
    </Flex>
  );
}

/** Discards cached estimates when the sample changes, while keeping measured rows flexible. */
class PlaygroundTableLayout extends TableLayout {
  override shouldInvalidateEverything(context: Parameters<TableLayout['shouldInvalidateEverything']>[0]) {
    const { layoutOptions } = context;
    return (
      layoutOptions?.estimatedRowHeight !== this.estimatedRowHeight ||
      layoutOptions?.estimatedHeadingHeight !== this.estimatedHeadingHeight ||
      super.shouldInvalidateEverything(context)
    );
  }
}

interface PlaygroundVirtualizerProps {
  size: ScaleSize;
  sortable: boolean;
  actions: boolean;
  children: ReactNode;
}

/** Reads a single sample of the heading and body metrics when the Playground styles change. */
function PlaygroundVirtualizer({ size, sortable, actions, children }: PlaygroundVirtualizerProps) {
  const headingRef = useRef<HTMLTableRowElement>(null);
  const rowRef = useRef<HTMLTableRowElement>(null);
  const [layoutOptions, setLayoutOptions] = useState<TableLayoutOptions>();

  useLayoutEffect(function observeSampleHeights() {
    const heading = headingRef.current;
    const row = rowRef.current;
    if (!heading || !row) return;

    const updateHeights = function measureSample() {
      const estimatedHeadingHeight = heading.getBoundingClientRect().height;
      const estimatedRowHeight = row.getBoundingClientRect().height;
      if (!estimatedHeadingHeight || !estimatedRowHeight) return;
      setLayoutOptions((current) =>
        current?.estimatedHeadingHeight === estimatedHeadingHeight && current.estimatedRowHeight === estimatedRowHeight
          ? current
          : { estimatedHeadingHeight, estimatedRowHeight }
      );
    };

    updateHeights();
    const observer = new ResizeObserver(updateHeights);
    observer.observe(heading);
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* The native sample uses the same density and controls without mounting another interactive grid. */}
      <div
        inert
        style={{ position: 'absolute', visibility: 'hidden', overflow: 'hidden', inlineSize: 0, blockSize: 0 }}
      >
        <table
          className={tableStyles.table}
          data-size={size}
          style={{ tableLayout: 'fixed', inlineSize: feeColumn.width + actionsColumnWidth * 2 }}
        >
          <colgroup>
            <col style={{ width: feeColumn.width }} />
            <col style={{ width: actionsColumnWidth }} />
            <col style={{ width: actionsColumnWidth }} />
          </colgroup>
          <thead>
            <tr ref={headingRef}>
              <th>
                {sortable ? (
                  <span className={tableStyles.columnContent}>
                    {feeColumn.label}
                    <span className={tableStyles.sortIcon} />
                  </span>
                ) : (
                  feeColumn.label
                )}
              </th>
              <th colSpan={2} />
            </tr>
          </thead>
          <tbody>
            <tr ref={rowRef}>
              <td>Andrea</td>
              <td>
                <Tag size={size}>Standard</Tag>
              </td>
              <td>
                {actions && (
                  <Flex gap="sm">
                    <Button size="sm" variant="minimal">
                      Edit
                    </Button>
                    <Button size="sm" variant="secondary">
                      Delete
                    </Button>
                  </Flex>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <Virtualizer layout={PlaygroundTableLayout} layoutOptions={layoutOptions}>
        {children}
      </Virtualizer>
    </>
  );
}

interface DraftContextValue {
  name: string;
  setName: (name: string) => void;
  focusEditor: (input: HTMLInputElement) => void;
  save: () => void;
  cancel: () => void;
}

const DraftContext = createContext<DraftContextValue | null>(null);

/** Keep keystrokes in the editor so the table collection only changes on save. */
function TablePlaygroundDraft({
  session,
  onSave,
  onCancel,
  children
}: {
  session: { name: string } | null;
  onSave: (name: string) => void;
  onCancel: () => void;
  children: ReactNode;
}) {
  const [draft, setDraft] = useState<{ session: typeof session; name: string } | null>(null);
  const name = draft && draft.session === session ? draft.name : (session?.name ?? '');
  const focusedSession = useRef<typeof session>(null);
  const focusEditor = useCallback(
    function focusNewSession(input: HTMLInputElement) {
      if (!session || focusedSession.current === session) return;
      focusedSession.current = session;
      input.focus();
    },
    [session]
  );

  return (
    <DraftContext.Provider
      value={{
        name,
        focusEditor,
        setName: (value) => setDraft({ session, name: value }),
        save() {
          const trimmedName = name.trim();
          if (trimmedName) onSave(trimmedName);
        },
        cancel: onCancel
      }}
    >
      {children}
    </DraftContext.Provider>
  );
}

function NameEditor({ name }: { name: string }) {
  const draft = useContext(DraftContext);
  const inputRef = useRef<HTMLInputElement>(null);
  const focusEditor = draft?.focusEditor;
  useLayoutEffect(
    function focusNewEditor() {
      if (inputRef.current) focusEditor?.(inputRef.current);
    },
    [focusEditor]
  );
  if (!draft) return null;

  return (
    <Input
      slot="inline-editor"
      ref={inputRef}
      aria-label={`Name for ${name}`}
      value={draft.name}
      onChange={(event) => draft.setName(event.target.value)}
      onKeyDown={function handleEditorKeyDown(event) {
        // Keep the grid's typeahead from moving focus while the input receives text.
        event.stopPropagation();
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter') {
          event.preventDefault();
          draft.save();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          draft.cancel();
        }
      }}
    />
  );
}

function SaveNameButton({ name }: { name: string }) {
  const draft = useContext(DraftContext);
  if (!draft) return null;

  return (
    <Button
      size="sm"
      variant="primary"
      aria-label={`Save ${name}`}
      isDisabled={!draft.name.trim()}
      onPress={draft.save}
    >
      Save
    </Button>
  );
}
