import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-SFMJ2ibE.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./combo-box.stories-DD_DFfg7.js";function b(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(s,{of:y,name:`Overview`}),`
`,(0,S.jsx)(t.h1,{id:`combobox`,children:`ComboBox`}),`
`,(0,S.jsx)(t.p,{children:`ComboBox combines a text input with a filterable list of options. Users type to narrow down options and pick one from the list. Built on React Aria ComboBox for accessibility, keyboard navigation, and typeahead.`}),`
`,(0,S.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Floating label`}),`: The label sits inside the field, centered while it is empty and moving to the top once the field is focused or filled`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Type to filter`}),`: The input narrows the option list as the user types, and the first match is highlighted so Enter accepts it. Moving through the list with the arrow keys puts the highlighted option in the input, while the list stays filtered by what was typed`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Clear button`}),`: `,(0,S.jsx)(t.code,{children:`ComboBoxControl`}),` shows a clear button while the user is typing. The field has no chevron`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Options in a popover`}),`: `,(0,S.jsx)(t.code,{children:`ComboBoxOptions`}),` renders the list in a popover the width of the field. Pass `,(0,S.jsx)(t.code,{children:`items`}),` with a render function for dynamic collections, or write static `,(0,S.jsx)(t.code,{children:`ComboBoxItem`}),`s`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Empty state`}),`: Set `,(0,S.jsx)(t.code,{children:`allowsEmptyCollection`}),` on the ComboBox and `,(0,S.jsx)(t.code,{children:`renderEmptyState`}),` on `,(0,S.jsx)(t.code,{children:`ComboBoxOptions`}),` to show a disabled row when nothing matches`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Controlled or uncontrolled`}),`: Use `,(0,S.jsx)(t.code,{children:`selectedKey`}),` / `,(0,S.jsx)(t.code,{children:`onSelectionChange`}),` and `,(0,S.jsx)(t.code,{children:`inputValue`}),` / `,(0,S.jsx)(t.code,{children:`onInputChange`}),` for controlled state. When you control both, set the input value when the selection changes`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Validation states`}),`: Use `,(0,S.jsx)(t.code,{children:`isRequired`}),`, `,(0,S.jsx)(t.code,{children:`isInvalid`}),` with a `,(0,S.jsx)(t.code,{children:`FieldError`}),`, and `,(0,S.jsx)(t.code,{children:`isDisabled`})]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`React Aria integration`}),`: Built on React Aria ComboBox for accessibility, keyboard navigation, focus management, and ARIA roles`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-bash`,children:`npm install --save @godaddy/antares
`})}),`
`,(0,S.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,S.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,S.jsx)(t.p,{children:`A required country picker that opens with every value on focus. Names that start with the typed
letters appear first, and the top match auto-completes in the field with the untyped part
selected so the next keystroke carries on.`}),`
`,(0,S.jsx)(a,{of:h,inline:!0}),`
`,(0,S.jsx)(i,{code:`import {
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
        renderEmptyState={() => \`No countries match \\u201c\${typedText}\\u201d.\`}
      >
        {(item) => <ComboBoxItem>{item.name}</ComboBoxItem>}
      </ComboBoxOptions>
    </ComboBox>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`with-description`,children:`With Description`}),`
`,(0,S.jsx)(t.p,{children:`A combo box with help text below the field. The list opens once the user types.`}),`
`,(0,S.jsx)(a,{of:p,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ComboBox, ComboBoxControl, ComboBoxItem, ComboBoxOptions, Group, Input, Label, Text } from '@godaddy/antares';

const schools = [
  { id: 'harvard', name: 'Harvard University' },
  { id: 'mit', name: 'Massachusetts Institute of Technology' },
  { id: 'oxford', name: 'University of Oxford' },
  { id: 'cambridge', name: 'University of Cambridge' },
  { id: 'stanford', name: 'Stanford University' },
  { id: 'toronto', name: 'University of Toronto' }
];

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
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`controlled`,children:`Controlled`}),`
`,(0,S.jsx)(t.p,{children:`Controlled combo box with external state for the selected key and input value.`}),`
`,(0,S.jsx)(a,{of:l,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { useState } from 'react';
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
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,S.jsx)(t.p,{children:`A disabled combo box. The field and its options are not interactive.`}),`
`,(0,S.jsx)(a,{of:_,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ComboBox, ComboBoxControl, ComboBoxItem, ComboBoxOptions, Group, Input, Label } from '@godaddy/antares';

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
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`async-search`,children:`Async search`}),`
`,(0,S.jsxs)(t.p,{children:[`A server-backed combo box with debounced search. The consumer controls fetching and passes
results to the component. A `,(0,S.jsx)(t.code,{children:`CircularProgress`}),` spinner shows in the empty state while
results load. Type to trigger a 300 ms debounced search with a simulated 600 ms round-trip.`]}),`
`,(0,S.jsx)(a,{of:v,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { useCallback, useRef, useState } from 'react';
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
    if (isLoading) return 'Searching\\u2026';
    return inputValue ? \`No countries match \\u201c\${inputValue}\\u201d.\` : 'Type to search.';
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
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-tsx`,children:`<ComboBox>
  <Label />
  <Group>
    <Input />
    <ComboBoxControl />
  </Group>
  <Text slot="description" />
  <ComboBoxOptions>
    <ComboBoxItem />
  </ComboBoxOptions>
  <FieldError />
</ComboBox>
`})}),`
`,(0,S.jsx)(t.h3,{id:`combobox-1`,children:`ComboBox`}),`
`,(0,S.jsx)(o,{of:u}),`
`,(0,S.jsx)(t.h3,{id:`comboboxcontrol`,children:`ComboBoxControl`}),`
`,(0,S.jsx)(o,{of:m}),`
`,(0,S.jsx)(t.h3,{id:`comboboxoptions`,children:`ComboBoxOptions`}),`
`,(0,S.jsx)(o,{of:f}),`
`,(0,S.jsx)(t.h3,{id:`comboboxitem`,children:`ComboBoxItem`}),`
`,(0,S.jsx)(o,{of:g})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),n(),c(),d()})))()}C();export{x as default};