import type { AgentComponentMeta } from './types.ts';

const MANAGER_KEY = Symbol.for('antares-agent-manager');

let refCounter = 0;

class AgentManager {
  private entries = new Map<HTMLElement, AgentComponentMeta>();
  private refs = new WeakMap<HTMLElement, string>();

  register(el: HTMLElement, meta: AgentComponentMeta): void {
    this.entries.set(el, meta);
    if (!this.refs.has(el)) {
      this.refs.set(el, `r${++refCounter}`);
    }
  }

  unregister(el: HTMLElement): void {
    this.entries.delete(el);
  }

  getEntries(): Map<HTMLElement, AgentComponentMeta> {
    return this.entries;
  }

  getRef(el: HTMLElement): string | undefined {
    return this.refs.get(el);
  }
}

export function getAgentManager(): AgentManager {
  const g = globalThis as unknown as Record<symbol, AgentManager>;
  if (!g[MANAGER_KEY]) {
    g[MANAGER_KEY] = new AgentManager();
  }
  return g[MANAGER_KEY];
}
