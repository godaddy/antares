/**
 * Document-scoped singleton that tracks registered agent-aware components.
 * Follows the LandmarkManager pattern from React Aria: a Symbol.for key on
 * globalThis ensures one registry across multiple bundles and micro frontends.
 * Change notifications use CustomEvent so subscribers (like the Storybook
 * agent panel) update without polling.
 */
import type { AgentComponentMeta } from './types.ts';

const MANAGER_KEY = Symbol.for('antares-agent-manager');
const CHANGE_EVENT = 'antares-agent-change';

let refCounter = 0;

class AgentManager {
  private entries = new Map<HTMLElement, AgentComponentMeta>();
  private refs = new WeakMap<HTMLElement, string>();

  register(el: HTMLElement, meta: AgentComponentMeta): void {
    this.entries.set(el, meta);
    if (!this.refs.has(el)) {
      this.refs.set(el, `r${++refCounter}`);
    }
    this.notify();
  }

  unregister(el: HTMLElement): void {
    this.entries.delete(el);
    this.notify();
  }

  notify(): void {
    if (typeof document !== 'undefined') {
      document.dispatchEvent(new CustomEvent(CHANGE_EVENT));
    }
  }

  subscribe(callback: () => void): () => void {
    document.addEventListener(CHANGE_EVENT, callback);
    return () => document.removeEventListener(CHANGE_EVENT, callback);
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

export function hasAgentManager(): boolean {
  const g = globalThis as unknown as Record<symbol, AgentManager>;
  return g[MANAGER_KEY] != null;
}
