import { useEffect, useLayoutEffect, type RefObject } from 'react';
import type { AgentComponentMeta } from './types.ts';
import { getAgentManager } from './registry.ts';

const canUseDOM = typeof window !== 'undefined' && typeof window.document !== 'undefined';
const useIsomorphicLayoutEffect = canUseDOM ? useLayoutEffect : useEffect;

export function useAgentRegistration(
  ref: RefObject<HTMLElement | null>,
  meta: AgentComponentMeta,
  enabled = true
): void {
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const manager = getAgentManager();
    manager.register(el, meta);
    return () => manager.unregister(el);
  }, [ref, meta, enabled]);
}
