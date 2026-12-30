import {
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

/**
 * Set `variant="editable"` on `TableCell` to edit values with an inline `Input`, a `Select`, or a form in a
 * `Popover`. Save a fee of `0` to simulate a failed save, then retry.
 * @order 10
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
                ${fee}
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
}
