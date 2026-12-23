# Agent-aware components

Status: **Proposed**

## Table of Contents

- [Summary](#summary)
- [Problem](#problem)
- [Prior art](#prior-art)
- [The model](#the-model)
- [Component metadata](#component-metadata)
- [Page-level discovery](#page-level-discovery)
- [What Antares already provides](#what-antares-already-provides)
- [What Antares would add](#what-antares-would-add)
- [Scenarios](#scenarios)
- [Scope boundary](#scope-boundary)
- [Tradeoffs](#tradeoffs)
- [Alternatives considered](#alternatives-considered)
- [Recommended execution](#recommended-execution)
- [Consumer adoption](#consumer-adoption)
- [Prototype scope](#prototype-scope)
- [Open questions](#open-questions)

---

## Summary

AI agents interact with web applications by reading the page and operating controls. Today they parse
screenshots or raw DOM trees, both of which are slow, costly, and lose the structured intent that the
component author already encoded. Antares components could expose structured metadata—what a component is,
what it can do, and what state it is in—so an agent reads semantics instead of pixels.

This PDR considers an approach inspired by [UI SDK](https://ui-sdk.dev) (Vercel Labs), adapted for
Antares's existing React Aria foundation and GoDaddy's application landscape.

## Problem

Agents that drive a UI today face three costs:

1. **Discovery.** An agent must figure out what interactive elements exist on the page, what they are
   called, and where they sit in the layout. Screenshot-based agents pay for a vision model call;
   DOM-based agents parse a tree that mixes structure, styling, and content.
2. **Capability.** Once an agent locates a Select, it needs to know that the control can be opened, that
   items can be searched, and that a value can be set. These capabilities are implicit in the component's
   code but not surfaced in a machine-readable form.
3. **Interaction.** Acting on a control means synthesizing pointer and keyboard events that mimic a human.
   The agent guesses the right sequence; a closed popup needs a click before an option is visible, a
   number field needs focus before arrow keys work. Each guess can fail or produce side effects.

React Aria's ARIA attributes already give agents more to work with than a plain `<div>` tree. But ARIA
describes the accessibility contract, not the full component API. `aria-expanded` says a popup is open;
it does not say the component exposes a `setOpen` action an agent can call. Bridging that gap is the
purpose of this proposal.

## Prior art

### UI SDK (Vercel Labs)

[UI SDK](https://github.com/vercel-labs/ui) builds components from composable behavior primitives
(`createPopup`, `createSelection`, `createTypeahead`, etc.) and annotates each with an `agent` property
declaring available actions:

```ts
definePrimitive({
  name: "select",
  agent: { actions: ["setOpen", "setValue", "clear", "setQuery"] },
  // ...
})
```

A page-level agent runtime provides three tools:

| Tool | Purpose |
| --- | --- |
| `snapshot()` | Returns every visible component's ref, type, label, state, items, and actions |
| `query(within)` | Searches items inside a list without rendering the full page |
| `act({steps})` | Executes actions on components by label and verifies the result |

The agent never touches the DOM directly. It reads the snapshot, plans steps, and calls `act()`. The
runtime locates the component by accessible name, invokes the action through the component API, waits
for rendering, and confirms the state changed.

Key design choices in UI SDK:

- **Framework-agnostic.** Behaviors are defined once in a core layer; adapters render them in React, Vue,
  Svelte, Solid, Web Components, and Angular.
- **Agent actions are a first-class primitive.** Each behavior declares what verbs it supports; the
  runtime filters them into a consistent vocabulary (`set*`, `open`, `close`, `toggle`, `clear`, etc.).
- **Closed content is navigable.** The runtime can reveal content behind collapsed accordions, inactive
  tabs, and closed popups, search it, and restore the previous state.
- **Labels come from accessibility.** The agent finds components by their accessible name, not by test
  IDs or CSS selectors.

### Browser automation and testing tools

Playwright, Cypress, and Testing Library locate elements by role and accessible name. They operate at the
DOM level: they dispatch events and assert on DOM state. An agent-aware component layer sits above this—
the agent calls a named action, and the component handles the DOM interaction internally.

## The model

An agent interacting with an Antares page follows three steps:

1. **Discover.** Ask the page what components are present. Receive a list of entries, each with a stable
   reference, a component kind, an accessible label, the current state, and the actions the component
   accepts.
2. **Plan.** Decide which components to interact with and in what order, using the labels and kinds to
   match the user's intent.
3. **Act.** Call named actions on components. The component handles focus, event dispatch, popup
   management, and state transitions. The runtime confirms the state changed before the agent proceeds.

This is the same discover → plan → act loop that UI SDK implements. The difference is in how Antares
provides it, given its existing architecture.

## Component metadata

Each Antares component would declare a metadata object describing its agent-facing surface:

```ts
interface AgentComponentMeta {
  kind: string;
  label: () => string | null;
  actions: Record<string, (...args: unknown[]) => void>;
  state: () => Record<string, unknown>;
  controls?: () => AgentComponentMeta[];
}
```

| Field | Purpose | Example for Select | Example for DatePicker |
| --- | --- | --- | --- |
| `kind` | ARIA role of the component | `"combobox"` | `"group"` |
| `label` | Accessible name — how the agent identifies this instance | `"Country"` | `"Start date"` |
| `actions` | What the agent does to this component (keys) and their handlers (values) | `{ confirmSelection, setOpen, clear }` | `{ setValue, clear }` |
| `state` | Reads current state | `{ open: false, value: "us" }` | `{ value: "2026-12-25" }` |
| `controls` | Lower-level elements the agent can operate inside this component | `[{ kind: "option", ... }, ...]` | `[{ kind: "textbox", ... }, ...]` |

An agent interacting with a component chooses between two levels:

- **Actions** are the primary interface — the recommended way to operate the component. Call
  `confirmSelection("us")` on a Select, or `setValue("2027-01-15")` on a DatePicker. The
  component handles all internal interaction.
- **Controls** are the lower level — the individual elements inside the component that the agent can
  operate directly for finer-grained interaction. Open the trigger button, navigate options, type into
  the date input. The agent drops into controls when the top-level actions don't cover what it needs.

This mirrors the `aria-controls` relationship in ARIA, where a primary element (a combobox's input)
controls a secondary element (its listbox). React Aria already sets `aria-controls` on these
relationships. The registry could follow those references automatically where they exist and fall back
to manual declaration for components where the relationship isn't expressed in ARIA.

The interface is recursive. Every control is the same `AgentComponentMeta` shape, with its own `kind`,
`label`, `actions`, `state`, and optional `controls`. The `kind` (ARIA role) distinguishes what each
entry is:

- `kind: "option"` — a selectable item in a list
- `kind: "textbox"` — an input inside a compound component
- `kind: "group"` — a section containing more controls, or a compound component
- `kind: "button"` — a pressable element

The `label` is the accessible name of the element, computed the same way a screen reader gets it — from
`aria-label`, `aria-labelledby`, or text content. It is the universal source of context throughout the
tree: `label` on a component tells the agent what it is ("Save" vs. "Delete"), `label` on an option
tells the agent what it says ("United States"), and `label` on a group tells the agent what a section
is called ("Recently used"). All three come from the accessible name of their respective elements.

A Select with sections:

```jsonc
{ kind: "combobox", label: "Country",
  actions: { confirmSelection, setOpen, clear },
  state: { open: false, value: "us" },
  controls: [
    { kind: "group", label: "Recently used", controls: [
      { kind: "option", label: "United States", state: { disabled: false } },
      { kind: "option", label: "Canada", state: { disabled: false } },
    ] },
    { kind: "option", label: "Afghanistan", state: { disabled: false } },
    { kind: "option", label: "Albania", state: { disabled: false } },
  ] }
```

A DatePicker:

```jsonc
{ kind: "group", label: "Start date",
  actions: { setValue, clear },
  state: { value: "2026-12-25" },
  controls: [
    { kind: "textbox", label: "Date input", actions: { setInputValue } },
    { kind: "button", label: "Open calendar", actions: { press } },
  ] }
```

### Vocabularies

Agent metadata has predictable value only if the same concept always uses the same string. This applies
to three fields in the metadata, not just actions.

A prior exploration of callback standardization in GoDaddy's component libraries
([UXCore2 RFC: Callback framework](https://github.com/gdcorp-uxp/uxcore2-rfcs/pull/55)) established
principles that are directly relevant here. That RFC standardized callbacks around the pattern
`on<Noun>Change` (e.g., `onOpenChange`, `onPageChange`), where the noun names the controlled prop and the
callback signature is `fn(valueUpdate, metaObject)`. It also established that callback existence implies
capability—if `onClose` is present, the component is dismissable.

This framework is a natural foundation for agent vocabularies because it already defines the relationship
between state, actions, and capabilities:

- The **noun** in `on<Noun>Change` names the **state key** (`open`, `value`, `page`).
- The **callback's existence** indicates a **supported action** (the state can be changed).
- The **action** is the imperative form of the callback: `onOpenChange` becomes `setOpen`,
  `onClose` becomes `close`, `onPress` becomes `press`.
- The **granularity** matches user intent, not DOM events—`onClose` fires regardless of whether the user
  clicked an X button, clicked outside, or pressed Escape. An agent calls "close" the same way, without
  needing to know which mechanism dismisses the component.

The RFC also distinguished interaction categories that map to different action shapes:

| RFC category | Callback | Implied state key | Implied action |
| --- | --- | --- | --- |
| Freeform typing | `onInputChange` | `inputValue` | Set the text value |
| Predetermined selection | `onSelectionConfirm` | `value` / `selectedKeys` | Confirm a selection |
| Boolean state | `on<Noun>Change` | The noun (`open`, `page`) | Set the boolean or value |
| Optional user action | Existence of callback (e.g., `onClose`, `onClear`) | — | Invoke the action |

#### Component kinds

The `kind` field names what a component is. If one component reports `"select"` and another reports
`"dropdown"`, an agent cannot tell they refer to the same interaction pattern.

The recommended source is **ARIA roles**. Most Antares components map to a single ARIA role that fully
describes them:

| Component | ARIA role | Sufficient as kind? |
| --- | --- | --- |
| Button | `button` | Yes |
| Checkbox | `checkbox` | Yes |
| Switch | `switch` | Yes |
| Select | `combobox` | Yes |
| NumberField | `spinbutton` | Yes |
| RadioGroup | `radiogroup` | Yes |
| TextField | `textbox` | Yes |
| Tabs | `tablist` | Yes |
| Dialog | `dialog` | Yes |
| DatePicker | `group` | See below |
| DateRangePicker | `group` | See below |
| SearchField | `search` | Yes |

Compound components like DatePicker are composed of several parts that each have their own ARIA role
(`textbox`, `button`, `dialog`, `grid`). Their root element's role is `group`, which is too generic on
its own to identify the component. But `group` becomes meaningful as an agent signal: it tells the agent
that this entry is a compound component and that its `controls` carry the specific kinds inside.

```jsonc
{ kind: "group", label: "Start date",
  actions: { setValue, clear },
  controls: [
    { kind: "textbox", label: "Date input", actions: { setInputValue } },
    { kind: "button", label: "Open calendar", actions: { press } },
  ] }
```

This aligns with how ARIA itself models compound components—a screen reader announces "Start date, group"
and the user navigates the owned elements inside. The agent follows the same pattern. It can use the
group's actions (calling `setValue` with a date) or drop into its controls (typing into the textbox,
pressing the calendar button) depending on what the task requires.

Simple components register with their specific ARIA role. Compound components register as `group` with
controls. The component decides which shape it uses based on its own ARIA structure. No library-specific
kind vocabulary is needed.

#### State keys

The `state` reader returns an object. If one component returns `{ open: true }` and another returns
`{ isExpanded: true }`, the agent must learn synonyms per component. A closed set of state keys would
ensure consistency. The callback framework RFC suggests the most natural source: the noun from the
controlled prop and its `on<Noun>Change` callback. A component with `[open, onOpenChange]` reports state
key `open`; one with `[value, onSelectionConfirm]` reports `value`.

Other possible sources:

- **ARIA state names, stripped of the prefix.** `aria-expanded` → `expanded`, `aria-checked` → `checked`,
  `aria-selected` → `selected`, `aria-disabled` → `disabled`. Principled and already standardized, but
  ARIA does not name every piece of state an agent needs (e.g., the current value of a Select).
- **React Aria render prop names.** `isOpen`, `isSelected`, `isDisabled`, `isFocused`, `isPressed`. These
  are what Antares components already use internally via RAC render props, but the `is` prefix is redundant
  in a state object where every key is already a descriptor.
- **Bento data attribute names.** The `useDataAttributes` hook already writes `data-focused`,
  `data-pressed`, `data-empty`, `data-selection-mode`. These are a de facto state vocabulary that Antares
  already maintains.

#### Action verbs

The callback framework gives a principled starting point: each `on<Noun>Change` callback implies an
action that sets that noun. The existence of a callback like `onClose` or `onClear` implies a triggerable
action. Mapping the RFC's categories to agent verbs:

| RFC callback | Agent action | Argument |
| --- | --- | --- |
| `onInputChange` | `setInputValue` | The new text |
| `onSelectionConfirm` | `confirmSelection` | The key (or keys) of the selected option |
| `onOpenChange` | `setOpen` | `true` or `false` |
| `onPageChange` | `setPage` | The new page value |
| `onClose` (existence) | `close` | — |
| `onClear` (existence) | `clear` | — |
| `onPress` | `press` | — |

This derivation is mechanical: strip `on`, convert to imperative form. It does not require inventing a
new vocabulary or adopting one from another library.

There is no established standard beyond this. For comparison:

- **UI SDK** derives its vocabulary from method names on behavior primitives, filtered by a regex
  (`/^(set[A-Z]|open|close|toggle|select|clear|...)/`). The verbs are conventions internal to UI SDK, not
  drawn from a spec.
- **ARIA roles and states** imply capabilities (`aria-expanded` implies something can be opened,
  `aria-checked` implies something can be toggled) but do not name the actions themselves.
- **WAI-ARIA Practices** describe interaction patterns per role (a `combobox` can be opened, typed into,
  and navigated) but as prose guidance, not a machine-readable verb list.

Whichever source is chosen, components would only declare the verbs that apply to them. A Button might
declare `press` and `focus`. A Select might declare `setOpen`, `confirmSelection`, `clear`, and `focus`.
A TextField might declare `setInputValue`, `clear`, and `focus`.

#### Controls and serialization

The agent refers to an option by its key when calling `confirmSelection`. The key matches what the
developer set as the item's `id` (React Aria's `Key` type, `string | number`). The agent discovers
available keys from the controls list in the snapshot, or via the `query()` function (future) for
closed lists whose options are not yet rendered.

ARIA already provides the display text (the accessible name of each option), disabled state
(`aria-disabled`), grouping (`role="group"` with a labeled section), and position in the list
(`aria-setsize` and `aria-posinset` for virtualized lists). The unified interface surfaces all of this
through the same fields every other component uses: `kind`, `label`, `state`, and `controls`.

For long lists, `snapshot()` returns a capped preview of controls plus a total count. The agent uses
`query()` to search the full list when it needs a specific item. This mirrors how `aria-setsize` tells
a screen reader the total count even when only a subset is rendered in the DOM.

## Page-level discovery

A thin runtime layer, shipped as a separate entry point (`@godaddy/antares/agent`), provides the
discovery and interaction API:

```ts
import { snapshot, act, query } from '@godaddy/antares/agent';
```

| Function | Signature | Purpose |
| --- | --- | --- |
| `snapshot` | `() => AgentComponentMeta[]` | Lists all visible agent-aware components with their kind, label, state, and actions |
| `act` | `(steps: { ref: string, action: string, args?: unknown[] }[]) => void` | Executes actions sequentially, confirming each before continuing |
| `query` | `(within: string, text?: string) => AgentComponentMeta[]` | Searches controls inside a list component by label |

The runtime is opt-in. Applications that do not import `@godaddy/antares/agent` pay nothing—no
registration code, no mutation observers, no data attributes beyond what React Aria already provides.

### Registration

Components register with the page-level registry when they mount and deregister when they unmount. The
registry follows the `LandmarkManager` pattern described in
[What Antares would add](#what-antares-would-add). The `snapshot()` function iterates the registry,
filters to visible entries, reads each component's state, and returns them ordered by document position.

## What Antares already provides

Antares has a two-layer architecture that is relevant to agent awareness:

**Layer 1: `@bento/*` packages** are unstyled behavioral primitives built on React Aria hooks (`useButton`,
`useListBox`, `usePress`, etc.). Every Bento component is wrapped with `withSlots(name, Component)`, which
gives it a string identity (e.g., `'BentoButton'`, `'BentoListBox'`) and tags it with a `.bento = true`
marker. The `useDataAttributes` hook writes runtime state to `data-*` attributes (`data-pressed`,
`data-focused`, `data-empty`, `data-selection-mode`, etc.).

**Layer 2: `@godaddy/antares`** is the styled design system built on React Aria Components (RAC). It
composes Bento primitives with CSS Modules and variant props (`variant`, `size`). Components export React
contexts (`ButtonContext`, `AccordionContext`) for RAC's slot and provider patterns.

Together, these layers already give agents several footholds:

| Existing signal | Source | What an agent gets |
| --- | --- | --- |
| ARIA roles and states | React Aria / RAC | `role="listbox"`, `aria-expanded`, `aria-selected`, `aria-checked`, `aria-disabled`, keyboard patterns |
| ARIA relationships | React Aria / RAC | `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-activedescendant` |
| Data attributes for state | `@bento/use-data-attributes` | `data-pressed`, `data-hovered`, `data-focused`, `data-focus-visible`, `data-empty`, `data-selection-mode` |
| Slot identity | `@bento/slots` `withSlots()` | A string name per component type and `data-slot` on each instance |
| Override tracking | `@bento/slots` `override()` | `data-override` listing what was customized |
| TypeScript interfaces | JSDoc with `@selector` annotations | Machine-readable mapping of render props to CSS selectors |

An agent that understands ARIA can already locate a `combobox`, read its `aria-expanded` state, and find
its associated `listbox`. What the existing layers do not provide:

- A single entry point to list every interactive component on the page.
- The set of programmatic actions a component supports beyond what its role implies.
- A way to invoke those actions without synthesizing events.
- Current value in a structured form (ARIA gives `aria-valuenow` for ranges but not for selects or text
  fields beyond the DOM `.value`).

The agent metadata layer adds those without duplicating the accessibility information React Aria already
manages.

## What Antares would add

### Runtime registry for discovery

UI SDK discovers components through a runtime registry, not through the DOM. Components register with a
module-scoped store when they mount and deregister when they unmount. The `snapshot()` function iterates
the registry to find live components, read their state, and list their actions. No DOM attribute is
involved in discovery.

Antares would follow the same pattern. React Aria already ships a registry with the same architecture:
`LandmarkManager` (from `useLandmark`). It tracks landmark regions (`nav`, `main`, `aside`) rather than
interactive components, but its design is directly applicable:

| `LandmarkManager` feature | Agent registry equivalent |
| --- | --- |
| Document-scoped singleton via `Symbol.for('react-aria-landmark-manager')` | Same approach; survives across React trees, portals, and multiple library copies |
| `manager.registerLandmark({ ref, label, role, focus, blur })` in `useLayoutEffect`, unregister on cleanup | `manager.registerAgent(ref, meta)` with the same lifecycle |
| Entries sorted by `compareDocumentPosition` | `snapshot()` returns entries in document order |
| Metadata per entry: ref, label, role, action functions | Metadata per entry: ref, kind, label, state reader, action map, controls |
| Controller API (`navigate`, `focusNext`, `focusPrevious`) | `act()` API dispatching named actions |
| Versioned with upgrade path and re-registration | Same; allows independent updates of the agent runtime |
| Change notifications via `CustomEvent` + `useSyncExternalStore` | Same; `snapshot()` can subscribe to changes |

The agent registry would not extend `LandmarkManager` itself—landmarks and interactive components are
different concerns—but it would follow the same pattern: a Symbol-keyed document singleton with
mount/unmount registration, document-position ordering, and event-based subscriptions.

```ts
// Inside a component (sketch, not final API)
useLayoutEffect(() => {
  const entry = agentManager.register(ref.current, selectMeta);
  return () => entry.unregister();
}, []);
```

The `snapshot()` function iterates the registry, filters to visible entries, reads each component's state
through its metadata, and returns them ordered by document position. Because the registry holds the full
metadata object—kind, label, actions, state reader, controls—discovery and interaction use the same binding.
A data attribute alone cannot provide the action map or state reader; the registry is what connects a DOM
element to its component's agent capabilities.

The existing `useDataAttributes` hook already writes state like `data-focused`, `data-empty`, and
`data-selection-mode`. Agent state readers can consume these directly rather than duplicating the
information in a separate channel.

#### Optional: `data-agent` as a fallback

A `data-agent` attribute on the component's root element could serve as a lightweight fallback for tools
that cannot load the runtime (e.g., a Playwright script or a browser extension scanning the page). It
would carry the component's kind but not its action map or state:

```html
<div role="combobox" data-agent="combobox" aria-label="Country">
  ...
</div>
```

This is a convenience, not the primary discovery mechanism. Tools using `data-agent` would still need to
synthesize events to interact with the component, losing the structured action path the registry provides.

### Action handlers, state readers, and labels

Action handlers and state readers are constructed **inside the component** as closures over React state,
refs, and callbacks. They do not synthesize native DOM events (`el.click()`, `new Event('input')`) or
reverse-engineer component state from ARIA attributes. Instead, they call the same React callbacks a
user interaction would and return the same React state the component already holds.

Labels follow a different path. The label text lives in the DOM — rendered by the `Label` component and
connected to the field via ARIA attributes (`aria-labelledby`, `aria-label`). A custom accessible name
utility reads the label from the DOM at snapshot time, following the same ARIA resolution that a screen
reader uses. This matches how [UI SDK](https://github.com/vercel-labs/ui) handles labels: its agent
snapshot reads labels from the rendered DOM through a custom accname implementation
(`foundation/text/accessible-name.ts`), not from the primitive definition or React state. No primitive
in UI SDK declares its own label — the agent layer discovers it from the DOM.

This split — closures for state and actions, DOM for labels — reflects where each piece of information
lives. State and callbacks exist in React. Labels exist in ARIA, which is a DOM concern.

Each component constructs its metadata at render time inside the RAC body, where state contexts are
available:

```tsx
function SelectBody({ rootRef, isDisabled, children }) {
  const selectState = useContext(SelectStateContext);

  useAgentRegistration(rootRef, {
    kind: 'combobox',
    label: () => rootRef.current ? getFieldLabel(rootRef.current, 'button[aria-haspopup]') : null,
    actions: {
      confirmSelection: (key) => selectState?.setSelectedKey(key),
      setOpen: (open) => open ? selectState?.open() : selectState?.close(),
    },
    state: () => ({
      value: selectState?.selectedKey ?? null,
      open: selectState?.isOpen ?? false,
      disabled: isDisabled === true,
    }),
  });
}
```

Actions call RAC state methods directly (`setSelectedKey`, `open`, `close`). State reads from RAC
state contexts (`selectedKey`, `isOpen`). Labels resolve from the DOM via `getFieldLabel`, which
finds the field's interactive element and follows its `aria-labelledby` to the label element — the
same resolution path a screen reader follows.

## Scenarios

### An agent fills a form

```txt
Agent calls snapshot().
  → [
      { ref: "r1", kind: "textbox", label: "Email",
        state: { value: "" },
        actions: { setInputValue, clear, focus } },
      { ref: "r2", kind: "combobox", label: "Country",
        state: { value: null, open: false },
        actions: { confirmSelection, setOpen, clear, focus },
        controls: [
          { kind: "option", label: "United States", state: { disabled: false } },
          { kind: "option", label: "Canada", state: { disabled: false } },
          ...
        ] },
      { ref: "r3", kind: "button", label: "Submit",
        state: { disabled: false },
        actions: { press, focus } },
    ]

Agent calls act([
  { ref: "r1", action: "setInputValue", args: ["user@example.com"] },
  { ref: "r2", action: "confirmSelection", args: ["us"] },
  { ref: "r3", action: "press" },
]).
  → Each step runs, waits for render, and confirms the state changed.
```

### An agent fills a date field

```txt
Agent calls snapshot().
  → [
      { ref: "d1", kind: "group", label: "Start date",
        state: { value: "2026-12-25" },
        actions: { setValue, clear },
        controls: [
          { kind: "textbox", label: "Date input", actions: { setInputValue } },
          { kind: "button", label: "Open calendar", actions: { press } },
        ] },
    ]

Agent calls act([{ ref: "d1", action: "setValue", args: ["2027-01-15"] }]).
  → The compound component handles the internal interaction. The agent does not
    need to open the calendar or navigate the grid.
```

### An agent reads a table and filters it

```txt
Agent calls snapshot().
  → Finds a textbox labeled "Filter" and a data table.

Agent calls act([{ ref: "filter", action: "setInputValue", args: ["overdue"] }]).
  → Table re-renders with filtered rows.

Agent calls snapshot() again.
  → Sees updated table contents.
```

### An agent navigates tabs

```txt
Agent calls snapshot().
  → [
      { ref: "t1", kind: "tablist", label: "Settings",
        state: { selectedKey: "general" },
        actions: { confirmSelection, focus },
        controls: [
          { kind: "tab", label: "General" },
          { kind: "tab", label: "Billing" },
        ] },
    ]

Agent calls act([{ ref: "t1", action: "confirmSelection", args: ["Billing"] }]).
  → Tab switches; next snapshot shows the Billing panel's components.
```

## Scope boundary

This PDR proposes the metadata contract and runtime API shape. It does not cover:

- **Custom MCP server.** A standalone MCP server that wraps `snapshot`, `query`, and `act` over a
  network protocol. WebMCP (see [Phase 4](#phase-4-webmcp-registration)) replaces this for browsers
  that support it.
- **Testing integration.** Using the agent API to write tests or replace Playwright selectors. The API is
  compatible with this but not designed for it.
- **Visual grounding.** Mapping component refs to bounding boxes for agents that combine vision and
  structured interaction.
- **Write path.** Agent-driven component generation (the other half of UI SDK's value proposition). Antares
  components are authored by humans; this proposal addresses the read-and-drive path only.
- **Framework-agnostic behaviors.** Antares is React-only. The behavior-primitive model is interesting but
  would be a separate, larger effort.
- **Closed-content navigation.** UI SDK's `reveal()` system that opens collapsed sections to find hidden
  components. This would be valuable but adds complexity; it can be added to the runtime later.

## Tradeoffs

- **Opt-in runtime.** The registry and `snapshot`/`act` API are a separate import
  (`@godaddy/antares/agent`) so applications without agents pay nothing—no registration hooks, no mutation
  observers, no extra attributes. Components only register when the agent runtime has been imported and
  initialized. The optional `data-agent` fallback attribute is cheaper (a few bytes per instance) but only
  useful for tools that cannot load the runtime; it could be gated behind a provider if even that cost is
  unwanted.

- **Action vocabulary breadth.** A small, closed set of verbs is easy for agents to learn but may not cover
  every component interaction. For example, a Carousel might need `next` and `previous`, or a DatePicker
  might need `setMonth`. The vocabulary should start small and grow by adding verbs to the closed list, not
  by allowing arbitrary strings. The source of the vocabulary itself is an open question—see the
  [Vocabularies](#vocabularies) section.

- **Closures for state/actions, DOM for labels.** Actions and state use closures over React state and
  RAC state contexts — no DOM queries, no synthetic events. Labels use the DOM because that is where
  ARIA lives: the label text is rendered by the `Label` component and connected to the field through
  `aria-labelledby` with generated IDs. Reading the label requires following those ARIA references in
  the DOM, which is the same resolution a screen reader performs. UI SDK follows the same approach —
  its agent snapshot reads labels from the DOM through a custom accname implementation, not from the
  primitive definition. The DOM query for labels is contained in one utility (`getFieldLabel`) and
  runs only at snapshot time, not on every render.

- **Registry overhead.** A `useLayoutEffect` per component to register and unregister adds a small mount
  cost. The registry itself is a `Map` keyed by DOM element. For pages with hundreds of components this is
  negligible, but it is not zero—comparable to what `LandmarkManager` already pays for landmarks.

  An alternative model—per-type metadata with DOM discovery via `querySelectorAll('[data-agent]')`—would
  eliminate the mount cost entirely. However, it cannot see dynamic state that React holds but has not
  rendered: items in a closed Select, options in a virtualized list, or content in an inactive tab. Since
  these are the highest-value agent scenarios (an agent filling a form needs to know what a Select offers
  before opening it), the per-instance registry is the better tradeoff. It pays a small mount cost in
  exchange for complete information.

- **Micro frontends.** When multiple independently deployed applications on the same page each import
  `@godaddy/antares/agent`, the `Symbol.for()` singleton pattern (inherited from `LandmarkManager`)
  ensures they all share one registry. This is the correct behavior for an agent operating the full page—
  it should see every component regardless of which micro frontend rendered it. However, it raises
  questions:

  - **Version skew.** If two micro frontends ship different Antares versions with different metadata
    formats, the registry must handle both. `LandmarkManager` solves this with a version number and an
    upgrade path: a newer version replaces the older registry instance and fires a `CustomEvent` so
    existing components re-register with the new manager. The agent registry would follow the same
    protocol.
  - **Cross-app visibility.** App A's call to `snapshot()` returns App B's components. For a page-level
    agent this is desirable—the agent sees the whole page. But if isolation is needed (e.g., an agent
    scoped to one micro frontend), `snapshot()` could accept a root element and filter to descendants.
  - **Cross-app actions.** App A could call `act()` on App B's components. The action still goes through
    the target component's own callbacks and controlled-state contract, so App B's application logic
    gates what happens. No action bypasses the owning application.
  - **Stale references.** If a micro frontend is removed by clearing its DOM container without React
    unmounting cleanly, registered entries become stale. The registry should validate that a registered
    element is still connected to the document (`el.isConnected`) when iterating, and evict entries that
    are not—the same defensive check `LandmarkManager` performs.

- **Controlled components.** When an application controls a component's value, `act("setValue", ...)` must
  go through the application's state management, not set the DOM directly. The action handler fires the
  same `onChange` callback that a user interaction would, so the application's controlled flow applies. If
  the application ignores the change, the action reports failure. This is correct behavior, but it means an
  agent cannot force a value that the application rejects.

- **Bundle size.** The metadata objects, action handlers, and state readers add code to each component
  package. This cost is proportional to the number of agent-aware components and can be measured against
  existing [bundle budgets](./bundle-size.md). The page-level runtime (`@godaddy/antares/agent`) is a
  separate entry point and tree-shakes to zero when unused.

## Alternatives considered

- **ARIA-only, no additional layer.** Agents that understand ARIA can already interact with Antares
  components through Playwright-style DOM automation. This works today but requires the agent to synthesize
  events, manage focus, and handle timing. The agent metadata layer trades a small addition to the
  component for a large simplification on the agent side.

- **Full UI SDK adoption.** Rewriting Antares on top of UI SDK's behavior primitives would give agents
  first-class support and framework portability. But Antares is a React library built on React Aria, and
  migrating to a different foundation would be a multi-quarter effort that affects every consumer. The
  metadata layer proposed here adds agent support to the existing architecture.

- **Web Component wrappers.** Wrapping each React component in a Custom Element with properties and methods
  that agents can call. This gives a standard platform API but adds a wrapper layer, complicates SSR, and
  doesn't match how GoDaddy applications use Antares (as React imports, not custom elements).

- **MCP-only, no runtime API.** Building the agent interface entirely as an MCP server that uses Playwright
  to interact with the page. This avoids any change to the component library but loses the structured
  metadata advantage—the MCP server would need to reverse-engineer component capabilities from the DOM the
  same way a screenshot agent does.

- **Build-time manifest instead of runtime registry.** Generating a JSON manifest at build time that
  describes every component's agent surface. Agents load the manifest and know what a Select can do before
  the page renders. This is useful for planning but doesn't help with runtime state; the agent still needs
  a way to read current values and invoke actions. A manifest could complement the runtime API but not
  replace it.

## Recommended execution

### Phase 1: Registry and runtime API

Build the agent registry following the `LandmarkManager` pattern (Symbol-keyed document singleton,
mount/unmount registration, document-position ordering, event-based subscriptions) and the three runtime
functions (`snapshot`, `act`, `query`). Ship as a new entry point, `@godaddy/antares/agent`.

This phase delivers the infrastructure without touching any component. The registry exists but is empty
until components register with it. It can be validated with a manual registration in a test harness.

Resolve the open questions about provider gating and versioning here, since they affect the registry's
API surface before any component depends on it.

### Phase 2: Form controls

Add agent metadata to the components with the highest agent value: **TextField**, **NumberField**,
**Select**, **Checkbox**, **Switch**, **RadioGroup**, and **DatePicker**. These cover form-filling, the
most common agent task.

Each component gains a metadata object (kind, actions, state reader) and a `useLayoutEffect` that
registers with the agent manager when it mounts. The registration is internal to the component—no prop
changes, no new exports.

This phase also finalizes the vocabulary decisions (action verbs, state keys, component kinds) since the
form controls exercise most of the verb space (`setInputValue`, `confirmSelection`, `setOpen`, `toggle`,
`clear`, `press`).

### Phase 3: Navigation and disclosure

Add agent metadata to **Tabs**, **Accordion**, **Menu**, **Dialog**, **Drawer**, and **Popover**. These
let agents navigate multi-panel layouts and interact with overlays.

This phase likely surfaces the closed-content question—whether an agent should be able to discover
components inside a collapsed Accordion or inactive Tab. The initial implementation can list these as
`offPage` in the snapshot (as UI SDK does) and defer the `reveal()` mechanism.

### Phase 4: WebMCP registration

[WebMCP](https://developer.chrome.com/docs/ai/webmcp) is a browser-native API (origin trial in
Chrome 149) that lets pages register structured tools for AI agents. The page calls
`window.toolManager.registerTool()` to expose a tool; agents discover it via
`document.modelContext.getTools()` and call it via `document.modelContext.executeTool()`. No separate
MCP server is needed — the browser is the MCP server.

This is the natural bridge between the agent runtime and external agents. The registration wraps
`snapshot` (and eventually `act` and `query`) as WebMCP tools with JSON Schema descriptions:

```ts
await window.toolManager.registerTool({
  name: 'antares_snapshot',
  execute: async () => snapshot(),
  naturalLanguageProperties: {
    description: 'Returns all visible agent-aware Antares components with their kind, label, state, and actions.',
    inputSchema: { type: 'object', properties: {} },
    outputSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          ref: { type: 'string' },
          kind: { type: 'string' },
          label: { type: ['string', 'null'] },
          actions: { type: 'array', items: { type: 'string' } },
          state: { type: 'object' }
        }
      }
    }
  }
});
```

An agent browsing the page calls `getTools()`, sees `antares_snapshot`, and receives a structured
component inventory — no screenshots, no DOM parsing. The `toolchange` event fires when components
mount or unmount, so agents know when the tool surface changes.

The WebMCP registration is opt-in. Applications import and call `registerAgentTools()` from
`@godaddy/antares/agent` to expose the tools. Applications that do not call it are invisible to
agents, the same as today.

For browsers without WebMCP support, a standalone MCP server wrapping the same runtime functions
remains a fallback option.

## Consumer adoption

### No changes for existing applications

The agent metadata and registry are internal to each component. No new props are added, no existing props
change behavior, no rendered DOM changes (beyond the optional `data-agent` fallback attribute, if that is
adopted). Applications that do not import `@godaddy/antares/agent` are unaffected:

- **No new dependencies.** The agent runtime is part of `@godaddy/antares`, not a separate package.
- **No bundle impact.** The runtime entry point (`@godaddy/antares/agent`) tree-shakes to zero when
  unused. The per-component metadata and registration hook are behind a conditional that checks whether the
  agent manager has been initialized; if it has not, the code path is dead and removed by the bundler.
- **No behavioral changes.** Components render the same DOM, fire the same callbacks, and accept the same
  props. The agent layer is read-only from the component's perspective—it observes state, it does not
  alter it.
- **No breaking changes.** Upgrading `@godaddy/antares` to a version with agent support requires no
  migration. Existing tests, snapshots, and integration suites are unaffected.

### Opting in to agent support

An application that wants to make its UI agent-drivable imports the runtime:

```ts
import { snapshot, act, query } from '@godaddy/antares/agent';
```

This initializes the agent manager. From that point, Antares components on the page register
automatically as they mount. The application does not need to wrap components in a provider, add props,
or change how it renders. The `snapshot`, `act`, and `query` functions are available immediately.

If provider gating is adopted (see [Open questions](#open-questions)), the application would also wrap the
relevant subtree:

```tsx
import { AgentProvider } from '@godaddy/antares/agent';

<AgentProvider>
  <App />
</AgentProvider>
```

### Custom components built on Antares

Applications that compose Antares primitives into custom controls (e.g., a custom address form component)
can register those controls with the agent manager using a public hook:

```ts
import { useAgentRegistration } from '@godaddy/antares/agent';

function AddressForm(props) {
  const ref = useRef(null);
  useAgentRegistration(ref, addressFormMeta);
  return <div ref={ref}>...</div>;
}
```

This is optional. Unregistered custom components are invisible to the agent, but the Antares components
inside them still register individually.

## Prototype scope

A minimal prototype demonstrates the value of the agent layer without committing to vocabulary or API
decisions. The goal is to show the team the contrast between what an agent sees today (raw DOM and ARIA
attributes) and what it would see with structured metadata (a clean JSON snapshot).

### What to build

1. **The registry.** A Symbol-keyed document singleton following the `LandmarkManager` pattern, with
   `register` and `unregister` methods. No provider gating, no versioning, no event subscriptions—just
   a `Map<HTMLElement, AgentComponentMeta>`.

2. **`snapshot()`.** A single function that iterates the registry, filters to visible entries, sorts by
   document position, and returns a JSON array. No `act()`, no `query()`.

3. **Metadata for three components.** Button, TextField, and Select cover a press action, a text input
   action, and a selection action with controls. Each gets a metadata object with a `kind`, an `actions`
   record, and a `state` reader. The action verbs and state keys used here are provisional—they exist to
   make the demo concrete, not to finalize the vocabulary.

### What to skip

- `act()` and `query()` — the prototype only reads, it does not drive.
- Vocabulary decisions — use placeholder verbs; the team decides the real ones.
- Bundle size, tree-shaking, entry point — it can live in a scratch file or example app.
- The optional `data-agent` fallback attribute.
- Custom component registration (`useAgentRegistration`).

### What to show

Open a browser console on a page with a form built from the three prototype components. Run
`snapshot()` and display the output. Compare it to what `document.querySelectorAll('[role]')` returns
for the same page. The structured output—component kinds, accessible labels, current values, available
actions—demonstrates why an agent metadata layer is worth building, without requiring the team to
evaluate a full implementation.

## Open questions

- **Which layer.** Antares has two layers: `@bento/*` primitives and `@godaddy/antares` composed
  components. Agent metadata could live in the Bento layer (closer to the behavioral core, available to
  anyone building on Bento) or in the Antares layer (closer to what applications actually render, can
  reference styled variants). If it lives in Bento, the Antares layer inherits it automatically through
  composition. If it lives in Antares, Bento stays unaware of agents. The Bento layer already has the
  `withSlots` identity and `useDataAttributes`—extending those is natural.

- **Adoption order.** Which components benefit most from agent metadata first? Form controls (TextField,
  Select, Checkbox, NumberField) are the highest-value targets because form-filling is the most common agent
  task. Navigation (Tabs, Accordion, Menu) is next. Layout and typography components may not need agent
  actions at all.

- **Provider gating.** Should the registry require an ancestor provider to activate, or should importing
  `@godaddy/antares/agent` be enough? A provider gives applications explicit control over which subtrees
  are agent-aware. A bare import keeps the simplest path working without configuration. The optional
  `data-agent` fallback attribute has the same question—render by default, or require opt-in?

- **Versioning.** The agent metadata contract (action names, state shape) is a public API. If `setValue`
  changes its argument format, agents break. Should the metadata carry a version, or should the vocabulary
  be stable enough that versioning is unnecessary?

- **Confirm semantics.** UI SDK marks some components as needing human confirmation before an agent action
  takes effect (a "confirm" flag in the snapshot). Should Antares support this, and if so, should it be
  a component prop or an application-level policy?
