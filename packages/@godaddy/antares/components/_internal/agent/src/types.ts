/**
 * Metadata an Antares component registers with the agent manager. Each field
 * component constructs this inside its RAC body, closing over React state so
 * the functions always return current values without DOM queries.
 *
 * Labels are the exception — they resolve from the DOM via ARIA attributes,
 * matching how UI SDK and screen readers discover labels.
 */
export interface AgentComponentMeta {
  /** ARIA role of the component (e.g., "button", "combobox", "spinbutton"). */
  kind: string;
  /** Accessible name, resolved from the DOM at snapshot time. */
  label: () => string | null;
  /** Named actions an agent can invoke. Keys are verbs; values call through React state. */
  actions: Record<string, (...args: unknown[]) => void>;
  /** Current component state, read from React state or RAC state contexts. */
  state: () => Record<string, unknown>;
  /** Lower-level elements inside this component (options, parts) an agent can operate directly. */
  controls?: () => AgentComponentMeta[];
}

/**
 * Serializable snapshot of one registered component, returned by `snapshot()`.
 * Action functions are reduced to their key names; label, state, and controls
 * are resolved to values.
 */
export interface AgentSnapshotEntry {
  /** Stable identifier for this component instance, persists while mounted. */
  ref: string;
  /** ARIA role. */
  kind: string;
  /** Resolved accessible name. */
  label: string | null;
  /** Available action verb names. */
  actions: string[];
  /** Current state values. */
  state: Record<string, unknown>;
  /** Serialized lower-level elements, if any. */
  controls?: AgentSnapshotEntry[];
}
