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
import { useState, type RefObject } from 'react';

const accounts = Array.from({ length: 1000 }, (_, index) => ({
  id: `ac-${index + 1}`,
  name: `Account ${index + 1}`,
  plan: index % 5 === 0 ? 'Business with priority support' : 'Standard',
  renewals: (index % 12) + 1
}));

const layoutOptions = { estimatedRowHeight: 49, estimatedHeadingHeight: 49 };
const pageLayoutOptions = { rowHeight: 56, headingHeight: 56 };

interface VirtualizedExampleProps {
  pageFlow?: boolean;
  footerRef?: RefObject<HTMLElement | null>;
  pinnedRows?: number;
}

/** Browse a windowed collection and retain edits and detail by record ID. */
export function VirtualizedExample({ pageFlow = false, footerRef, pinnedRows = 0 }: VirtualizedExampleProps = {}) {
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [values, setValues] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<Set<string | number>>(new Set());

  return (
    <Virtualizer
      layout={TableLayout}
      layoutOptions={pageFlow ? pageLayoutOptions : layoutOptions}
      shouldObserveItemSize={!pageFlow}
    >
      <Table
        aria-label="Account directory"
        selectionMode="multiple"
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
        <TableBody items={accounts}>
          {function accountRow(account) {
            const committed = values[account.id] ?? account.plan;
            return (
              <TableRow id={account.id} textValue={account.name}>
                <TableCell>
                  <Checkbox slot="selection" />
                </TableCell>
                <TableCell>{account.name}</TableCell>
                <TableCell variant="editable">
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
                </TableCell>
                <TableCell align="end">{account.renewals}</TableCell>
                <TableCell>
                  {({ isExpanded }) => (
                    <Button slot="chevron" variant="minimal" aria-label="Details">
                      <Icon icon={isExpanded ? 'chevron-up' : 'chevron-down'} aria-hidden="true" />
                    </Button>
                  )}
                </TableCell>
                <TableRow id={`${account.id}-details`} textValue={`Details for ${account.name}`}>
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
  );
}
