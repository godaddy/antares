/**
 * Registers a component with the agent manager. Does nothing if the agent
 * entry point has not been imported (hasAgentManager() is false), so apps
 * that never import '@godaddy/antares/agent' pay zero cost.
 *
 * Registers once on mount with a stable getter that always returns the
 * latest meta via a ref. Unregisters on unmount or when enabled flips.
 */
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import type { AgentComponentMeta } from './types.ts';
import { getAgentManager, hasAgentManager } from './registry.ts';

const canUseDOM = typeof window !== 'undefined' && typeof window.document !== 'undefined';
const useIsomorphicLayoutEffect = canUseDOM ? useLayoutEffect : useEffect;

export function useAgentRegistration(
  ref: RefObject<HTMLElement | null>,
  meta: AgentComponentMeta,
  enabled = true
): void {
  const metaRef = useRef(meta);
  metaRef.current = meta;

  useIsomorphicLayoutEffect(
    function registerAgent() {
      if (!hasAgentManager()) return;
      const el = ref.current;
      if (!el || !enabled) return;

      const manager = getAgentManager();
      const stable: AgentComponentMeta = {
        kind: meta.kind,
        label() {
          return metaRef.current.label();
        },
        actions: metaRef.current.actions,
        state() {
          return metaRef.current.state();
        },
        controls: meta.controls
          ? function readControls() {
              return metaRef.current.controls!();
            }
          : undefined
      };

      Object.defineProperty(stable, 'actions', {
        get() {
          const current = metaRef.current;
          const disabled = current.state().disabled;
          if (disabled) {
            return Object.fromEntries(
              Object.keys(current.actions).map(function guardAction(key) {
                return [
                  key,
                  function noop() {
                    /* disabled */
                  }
                ];
              })
            );
          }
          return current.actions;
        },
        enumerable: true
      });

      manager.register(el, stable);

      return function unregisterAgent() {
        manager.unregister(el);
      };
    },
    [enabled]
  );
}
