import {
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

/**
 * Alpha. Edit a name in place, select a billing cycle or update a fee in an anchored form.
 * Enter commits the name, Escape restores it. The popover commits only on Save.
 * Enter 0 and select Save to simulate a failed request. Select Save again to retry with the same draft.
 * @order 5
 */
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
                ${fee}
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
}
