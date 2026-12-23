# Agent awareness

Infrastructure for making Antares components discoverable and drivable by AI agents.

## Quick start

Import from `@godaddy/antares/agent` and call `snapshot()` to get a structured inventory of every
agent-aware component on the page:

```ts
import { snapshot } from '@godaddy/antares/agent';

console.log(snapshot());
// [
//   { ref: "r1", kind: "textbox", label: "Email", actions: ["setInputValue", "clear"], state: { value: "", disabled: false } },
//   { ref: "r2", kind: "combobox", label: "Country", actions: ["confirmSelection", "setOpen"], state: { value: null, open: false, disabled: false } },
//   { ref: "r3", kind: "button", label: "Submit", actions: ["press"], state: { disabled: false } },
// ]
```

No configuration needed. Antares components register automatically when they mount.

## WebMCP

To expose the snapshot as a tool that AI agents can discover in the browser, call
`registerAgentTools()`:

```ts
import { registerAgentTools } from '@godaddy/antares/agent';

registerAgentTools();
```

This registers `antares_snapshot` with the browser's
[WebMCP API](https://developer.chrome.com/docs/ai/webmcp). Agents discover it via
`document.modelContext.getTools()` and call it via `document.modelContext.executeTool()`.
Does nothing in browsers without WebMCP support.

## Custom components

Applications that compose Antares primitives into custom controls can register them with the
agent manager:

```tsx
import { useRef } from 'react';
import { useAgentRegistration, getAccessibleName } from '@godaddy/antares/agent';

function AddressForm(props) {
  const ref = useRef(null);

  useAgentRegistration(ref, {
    kind: 'group',
    label: () => (ref.current ? getAccessibleName(ref.current) : null),
    actions: {
      submit: () => props.onSubmit?.()
    },
    state: () => ({
      disabled: props.isDisabled === true
    })
  });

  return <div ref={ref}>...</div>;
}
```

## Supported components

| Component   | Kind         | Actions                              |
| ----------- | ------------ | ------------------------------------ |
| Button      | `button`     | `press`                              |
| TextField   | `textbox`    | `setInputValue`, `clear`             |
| Select      | `combobox`   | `confirmSelection`, `setOpen`        |
| NumberField | `spinbutton` | `setValue`, `increment`, `decrement` |

## API

| Export                                      | Purpose                                                         |
| ------------------------------------------- | --------------------------------------------------------------- |
| `snapshot()`                                | Returns all visible agent-aware components as serializable JSON |
| `registerAgentTools()`                      | Registers `antares_snapshot` as a WebMCP tool                   |
| `useAgentRegistration(ref, meta, enabled?)` | Registers a component with the agent manager                    |
| `getAgentManager()`                         | Access the registry singleton (for subscribing to changes)      |
| `getAccessibleName(el)`                     | Computes the accessible name of an element                      |
| `getFieldLabel(root, selector?)`            | Resolves the label for a field component                        |
| `AgentComponentMeta`                        | Type for the metadata a component registers                     |
| `AgentSnapshotEntry`                        | Type for one entry in the snapshot output                       |
