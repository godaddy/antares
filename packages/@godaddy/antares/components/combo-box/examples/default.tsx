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
import { useMemo, useRef, useState } from 'react';

const countries = [
  { id: 'ar', name: 'Argentina' },
  { id: 'au', name: 'Australia' },
  { id: 'br', name: 'Brazil' },
  { id: 'ca', name: 'Canada' },
  { id: 'fr', name: 'France' },
  { id: 'de', name: 'Germany' },
  { id: 'in', name: 'India' },
  { id: 'jp', name: 'Japan' },
  { id: 'mx', name: 'Mexico' },
  { id: 're', name: 'Réunion' },
  { id: 'tn', name: 'Tunisia' },
  { id: 'ua', name: 'Ukraine' },
  { id: 'ae', name: 'United Arab Emirates' },
  { id: 'gb', name: 'United Kingdom' },
  { id: 'us', name: 'United States of America' },
  { id: 'uy', name: 'Uruguay' },
  { id: 'uz', name: 'Uzbekistan' },
  { id: 'vu', name: 'Vanuatu' }
];

function filterAndSort(text: string) {
  if (!text) return countries;
  const lower = text.toLowerCase();
  const startsWith: typeof countries = [];
  const contains: typeof countries = [];
  for (const c of countries) {
    const n = c.name.toLowerCase();
    if (n.startsWith(lower)) startsWith.push(c);
    else if (n.includes(lower)) contains.push(c);
  }
  return [...startsWith, ...contains];
}

/**
 * A required country picker that opens with every value on focus. Names that start with the typed
 * letters appear first, and the top match auto-completes in the field with the untyped part
 * selected so the next keystroke carries on.
 * @order 1
 */
export function DefaultExample() {
  const [typedText, setTypedText] = useState('');
  const [selectedKey, setSelectedKey] = useState<ComboBoxKey | null>('us');
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(() => filterAndSort(typedText), [typedText]);

  const inputValue = typedText || (countries.find((c) => c.id === selectedKey)?.name ?? '');

  function handleInputChange(value: string) {
    setSelectedKey(null);
    setTypedText(value);
  }

  function handleSelectionChange(key: ComboBoxKey | null) {
    setSelectedKey(key);
    setTypedText('');
  }

  function handleFocus() {
    if (selectedKey && inputRef.current) {
      inputRef.current.select();
    }
  }

  return (
    <ComboBox
      items={items}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      selectedKey={selectedKey}
      onSelectionChange={handleSelectionChange}
      menuTrigger="focus"
      isRequired
      allowsEmptyCollection
    >
      <Label>Country</Label>
      <Group>
        <Input ref={inputRef} onFocus={handleFocus} />
        <ComboBoxControl />
      </Group>
      <ComboBoxOptions<(typeof countries)[number]>
        renderEmptyState={() => `No countries match \u201c${typedText}\u201d.`}
      >
        {(item) => <ComboBoxItem>{item.name}</ComboBoxItem>}
      </ComboBoxOptions>
    </ComboBox>
  );
}
