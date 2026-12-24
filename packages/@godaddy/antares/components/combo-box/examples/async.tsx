import { useCallback, useRef, useState } from 'react';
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

interface Country {
  id: string;
  name: string;
}

const ALL_COUNTRIES: Country[] = [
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

/** Simulates a server search with a 600 ms delay. */
function fakeSearch(query: string, signal: AbortSignal): Promise<Country[]> {
  return new Promise(function executor(resolve, reject) {
    const timeout = setTimeout(function filter() {
      const lower = query.toLowerCase();
      resolve(
        query
          ? ALL_COUNTRIES.filter(function match(c) {
              return c.name.toLowerCase().includes(lower);
            })
          : ALL_COUNTRIES.slice(0, 8)
      );
    }, 600);
    signal.addEventListener('abort', function onAbort() {
      clearTimeout(timeout);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

/**
 * A server-backed combo box with debounced search. The consumer controls fetching and passes
 * results to the component. A `CircularProgress` spinner shows in the empty state while
 * results load. Type to trigger a 300 ms debounced search with a simulated 600 ms round-trip.
 * @title Async search
 * @order 5
 */
export function AsyncExample() {
  const [inputValue, setInputValue] = useState('');
  const [selectedKey, setSelectedKey] = useState<ComboBoxKey | null>(null);
  const [items, setItems] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const search = useCallback(function search(text: string) {
    clearTimeout(debounceRef.current);
    abortRef.current?.abort();

    if (!text) {
      setItems([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    debounceRef.current = setTimeout(function fetchResults() {
      const controller = new AbortController();
      abortRef.current = controller;

      fakeSearch(text, controller.signal)
        .then(function onResults(results) {
          if (!controller.signal.aborted) {
            setItems(results);
            setIsLoading(false);
          }
        })
        .catch(function onError(err: unknown) {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setIsLoading(false);
        });
    }, 300);
  }, []);

  function handleInputChange(value: string) {
    setSelectedKey(null);
    setInputValue(value);
    search(value);
  }

  function handleSelectionChange(key: ComboBoxKey | null) {
    setSelectedKey(key);
    const name =
      items.find(function byKey(c) {
        return c.id === key;
      })?.name ?? '';
    setInputValue(name);
    setIsLoading(false);
    clearTimeout(debounceRef.current);
  }

  function renderEmpty() {
    if (isLoading) return 'Searching\u2026';
    return inputValue ? `No countries match \u201c${inputValue}\u201d.` : 'Type to search.';
  }

  return (
    <ComboBox
      items={items}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      selectedKey={selectedKey}
      onSelectionChange={handleSelectionChange}
      allowsEmptyCollection
    >
      <Label>Country</Label>
      <Group>
        <Input placeholder="Search countries…" />
        <ComboBoxControl />
      </Group>
      <ComboBoxOptions<Country> renderEmptyState={renderEmpty}>
        {function renderItem(item) {
          return <ComboBoxItem>{item.name}</ComboBoxItem>;
        }}
      </ComboBoxOptions>
    </ComboBox>
  );
}
