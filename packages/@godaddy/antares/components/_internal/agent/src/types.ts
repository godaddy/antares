export interface AgentComponentMeta {
  kind: string;
  label: () => string | null;
  actions: Record<string, (...args: unknown[]) => void>;
  state: () => Record<string, unknown>;
  controls?: () => AgentComponentMeta[];
}

export interface AgentSnapshotEntry {
  ref: string;
  kind: string;
  label: string | null;
  actions: string[];
  state: Record<string, unknown>;
  controls?: AgentSnapshotEntry[];
}
