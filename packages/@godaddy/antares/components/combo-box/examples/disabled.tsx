import { ComboBox, ComboBoxControl, ComboBoxItem, ComboBoxOptions, Group, Input, Label } from '@godaddy/antares';

/**
 * A disabled combo box. The field and its options are not interactive.
 * @order 4
 */
export function DisabledExample() {
  return (
    <ComboBox isDisabled defaultSelectedKey="us">
      <Label>Country</Label>
      <Group>
        <Input />
        <ComboBoxControl />
      </Group>
      <ComboBoxOptions>
        <ComboBoxItem id="us">United States of America</ComboBoxItem>
        <ComboBoxItem id="gb">United Kingdom</ComboBoxItem>
        <ComboBoxItem id="ca">Canada</ComboBoxItem>
      </ComboBoxOptions>
    </ComboBox>
  );
}
