import type { AgentComponentMeta, AgentSnapshotEntry } from './types.ts';
import { getAgentManager } from './registry.ts';

function serializeEntry(el: HTMLElement, meta: AgentComponentMeta, ref: string): AgentSnapshotEntry {
  const entry: AgentSnapshotEntry = {
    ref,
    kind: meta.kind,
    label: meta.label(el),
    actions: Object.keys(meta.actions),
    state: meta.state(el)
  };

  if (meta.controls) {
    const controls = meta.controls(el);
    if (controls.length > 0) {
      entry.controls = controls.map((controlMeta, i) => {
        const controlEl = (controlMeta as AgentComponentMeta & { _el?: HTMLElement })._el;
        return serializeEntry(
          controlEl ?? el,
          controlMeta,
          `${ref}.${i}`
        );
      });
    }
  }

  return entry;
}

export function snapshot(): AgentSnapshotEntry[] {
  const manager = getAgentManager();
  const entries = manager.getEntries();
  const visible: { el: HTMLElement; meta: AgentComponentMeta; ref: string }[] = [];

  for (const [el, meta] of entries) {
    if (!el.isConnected) {
      manager.unregister(el);
      continue;
    }
    const ref = manager.getRef(el);
    if (ref) {
      visible.push({ el, meta, ref });
    }
  }

  visible.sort((a, b) => {
    const pos = a.el.compareDocumentPosition(b.el);
    return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });

  return visible.map(({ el, meta, ref }) => serializeEntry(el, meta, ref));
}
