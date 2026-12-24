import { ComboBox, ComboBoxControl, ComboBoxItem, ComboBoxOptions, Group, Input, Label, Text } from '@godaddy/antares';

const schools = [
  { id: 'harvard', name: 'Harvard University' },
  { id: 'mit', name: 'Massachusetts Institute of Technology' },
  { id: 'oxford', name: 'University of Oxford' },
  { id: 'cambridge', name: 'University of Cambridge' },
  { id: 'stanford', name: 'Stanford University' },
  { id: 'toronto', name: 'University of Toronto' }
];

/**
 * A combo box with help text below the field. The list opens once the user types.
 * @order 2
 */
export function WithDescriptionExample() {
  return (
    <ComboBox defaultItems={schools} isRequired>
      <Label>School</Label>
      <Group>
        <Input />
        <ComboBoxControl />
      </Group>
      <Text slot="description">Type at least 2 letters of your school’s name.</Text>
      <ComboBoxOptions<(typeof schools)[number]>>{(item) => <ComboBoxItem>{item.name}</ComboBoxItem>}</ComboBoxOptions>
    </ComboBox>
  );
}
