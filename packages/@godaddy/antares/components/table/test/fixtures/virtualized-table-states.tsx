import { useEffect, useRef, useState } from 'react';
import {
  Button,
  Content,
  Input,
  Label,
  Popover,
  PopoverTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  TextField,
  Virtualizer
} from '@godaddy/antares';

const accounts = Array.from({ length: 80 }, (_, index) => ({
  id: String(index + 1),
  name: `Account ${index + 1}`
}));

/** Retain an editor draft and recover focus when filtering removes the edited record. */
export function VirtualizedPopoverFixture({ showEditedAccount }: { showEditedAccount: boolean }) {
  const table = useRef<HTMLDivElement | HTMLTableElement>(null);
  const [isOpen, setOpen] = useState(false);
  const [draft, setDraft] = useState('Standard');
  const needsRecovery = !showEditedAccount && isOpen;

  useEffect(
    function recoverAfterFiltering() {
      const grid = table.current;
      if (!grid || !needsRecovery) return;

      const frame = requestAnimationFrame(function focusVisibleEditorColumn() {
        setOpen(false);
        const focused = document.activeElement;
        if (focused !== document.body && !grid.contains(focused) && !focused?.closest('[data-plan-editor]')) return;

        const bounds = grid.getBoundingClientRect();
        const heading = grid.querySelector('[role="columnheader"]')?.getBoundingClientRect();
        const planCells = grid.querySelectorAll<HTMLElement>('[data-plan-cell]');
        const visibleCell = Array.from(planCells).find(function fits(cell) {
          const box = cell.getBoundingClientRect();
          return (
            box.top >= (heading?.bottom ?? bounds.top) &&
            box.bottom <= bounds.bottom &&
            box.left >= bounds.left &&
            box.right <= bounds.right
          );
        });
        (visibleCell ?? grid).focus({ preventScroll: true });
      });

      return () => cancelAnimationFrame(frame);
    },
    [needsRecovery]
  );

  return (
    <Virtualizer layout={TableLayout} layoutOptions={{ rowHeight: 40, headingHeight: 40 }}>
      <Table ref={table} aria-label="Filtered billing accounts" style={{ blockSize: '14rem' }}>
        <TableHeader>
          <TableColumn id="account" isRowHeader>
            Account
          </TableColumn>
          <TableColumn id="plan">Plan</TableColumn>
        </TableHeader>
        <TableBody>
          {(showEditedAccount ? accounts : accounts.slice(1)).map((account) => (
            <TableRow id={account.id} key={account.id}>
              <TableCell>{account.name}</TableCell>
              <TableCell variant="editable" data-plan-cell>
                {account.id === '1' ? (
                  <PopoverTrigger isOpen={isOpen} onOpenChange={setOpen}>
                    <Button variant="minimal" aria-label="Edit Account 1 plan">
                      Standard
                    </Button>
                    <Popover aria-label="Edit plan" data-plan-editor>
                      <Content>
                        <TextField value={draft} onChange={setDraft}>
                          <Label>Plan draft</Label>
                          <Input />
                        </TextField>
                      </Content>
                    </Popover>
                  </PopoverTrigger>
                ) : (
                  'Standard'
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Virtualizer>
  );
}
