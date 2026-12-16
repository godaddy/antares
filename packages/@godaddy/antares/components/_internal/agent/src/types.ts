export interface AgentComponentMeta {
  kind: string;
  label: (el: HTMLElement) => string | null;
  actions: Record<string, (el: HTMLElement, ...args: unknown[]) => void>;
  state: (el: HTMLElement) => Record<string, unknown>;
  controls?: (el: HTMLElement) => AgentComponentMeta[];
}

export interface AgentSnapshotEntry {
  ref: string;
  kind: string;
  label: string | null;
  actions: string[];
  state: Record<string, unknown>;
  controls?: AgentSnapshotEntry[];
}
