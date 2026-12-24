import { useState } from 'react';
import {
  ComboBox,
  ComboBoxControl,
  ComboBoxItem,
  ComboBoxOptions,
  Group,
  Input,
  Label,
  type ComboBoxKey
} from '@godaddy/antares';

const fruits = [
  { id: 'apple', name: 'Apple' },
  { id: 'banana', name: 'Banana' },
  { id: 'cherry', name: 'Cherry' },
  { id: 'grape', name: 'Grape' },
  { id: 'mango', name: 'Mango' },
  { id: 'orange', name: 'Orange' },
  { id: 'peach', name: 'Peach' },
  { id: 'strawberry', name: 'Strawberry' }
];

/**
 * Controlled combo box with external state for the selected key and input value.
 * @order 3
 */
export function ControlledExample() {
  const [selectedKey, setSelectedKey] = useState<ComboBoxKey | null>(null);
  const [inputValue, setInputValue] = useState('');

  function onSelectionChange(key: ComboBoxKey | null) {
    setSelectedKey(key);
    setInputValue(fruits.find((fruit) => fruit.id === key)?.name ?? '');
  }

  return (
    <ComboBox
      defaultItems={fruits}
      selectedKey={selectedKey}
      inputValue={inputValue}
      onSelectionChange={onSelectionChange}
      onInputChange={setInputValue}
    >
      <Label>Fruit</Label>
      <Group>
        <Input />
        <ComboBoxControl />
      </Group>
      <ComboBoxOptions<(typeof fruits)[number]>>{(item) => <ComboBoxItem>{item.name}</ComboBoxItem>}</ComboBoxOptions>
    </ComboBox>
  );
}
