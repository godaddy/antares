import {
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
  id: `ac-${index + 1}`,
  name: `Account ${index + 1}`,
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
      aria-label={`Plan for ${account.name}`}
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

/** Browse a windowed collection and retain edits and detail by record ID. */
export function VirtualizedExample({
  pageFlow = false,
  footerRef,
  pinnedRows = 0,
  recordCount = accounts.length,
  defaultSelectedKeys,
  defaultExpandedKeys
}: VirtualizedExampleProps = {}) {
  const records = useMemo(() => accounts.slice(0, recordCount), [recordCount]);
  const disabledKeys = useMemo(() => records.map((account) => `${account.id}-details`), [records]);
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
                    id={`${account.id}-details`}
                    textValue={`Details for ${account.name}`}
                    render={(props) => (
                      <div {...props} aria-labelledby={undefined} aria-label={`Details for ${account.name}`} />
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
}
