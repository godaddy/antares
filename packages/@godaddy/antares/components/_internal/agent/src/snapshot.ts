/**
 * Reads the agent registry and returns a serializable snapshot of all visible
 * components in document order. Stale entries (unmounted elements) are evicted.
 * Labels, state, and controls are resolved at call time from the closures each
 * component registered.
 */
import type { AgentComponentMeta, AgentSnapshotEntry } from './types.ts';
import { getAgentManager } from './registry.ts';

function serializeEntry(meta: AgentComponentMeta, ref: string): AgentSnapshotEntry {
  const entry: AgentSnapshotEntry = {
    ref,
    kind: meta.kind,
    label: meta.label(),
    actions: Object.keys(meta.actions),
    state: meta.state()
  };

  if (meta.controls) {
    const controls = meta.controls();
    if (controls.length > 0) {
      entry.controls = controls.map((controlMeta, i) => serializeEntry(controlMeta, `${ref}.${i}`));
    }
  }

  return entry;
}

export function snapshot(): AgentSnapshotEntry[] {
  const manager = getAgentManager();
  const entries = manager.getEntries();
  const visible: { el: HTMLElement; meta: AgentComponentMeta; ref: string }[] = [];

  for (const [el, meta] of entries) {
    if (!el.isConnected || !el.checkVisibility()) {
      if (!el.isConnected) manager.unregister(el);
      continue;
    }
    const ref = manager.getRef(el);
    if (ref) {
      visible.push({ el, meta, ref });
    }
  }

  visible.sort(function byDocumentPosition(a, b) {
    const pos = a.el.compareDocumentPosition(b.el);
    return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });

  return visible.map(function toEntry({ meta, ref }) {
    return serializeEntry(meta, ref);
  });
}
