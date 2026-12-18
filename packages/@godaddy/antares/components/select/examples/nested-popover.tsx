import {
  Button,
  Group,
  Icon,
  Label,
  Popover,
  PopoverTrigger,
  Select,
  SelectItem,
  SelectOptions
} from '@godaddy/antares';

/**
 * A help button with its own popover, composed in the field's `Group` beside the trigger.
 * @ignore
 */
export function NestedPopoverExample() {
  return (
    <Select placeholder="Pick a roast">
      <Label>Roast</Label>
      <Group>
        <Button slot="trigger" />
        <PopoverTrigger>
          <Button slot="control" aria-label="About roasts">
            <Icon icon="information" />
          </Button>
          <Popover aria-label="About roasts">Darker is bolder.</Popover>
        </PopoverTrigger>
      </Group>
      <SelectOptions>
        <SelectItem id="light">Light</SelectItem>
        <SelectItem id="dark">Dark</SelectItem>
      </SelectOptions>
    </Select>
  );
}
