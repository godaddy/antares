/**
 * Registers a component with the agent manager. Registers once on mount with
 * a stable wrapper that delegates to the latest meta via a ref, so snapshot()
 * always reads current state without re-registration on every render.
 * Subsequent renders call notify() to signal that state may have changed.
 *
 * The Proxy on actions ensures Object.keys() returns the current action names
 * and property access returns the current handler, even though the wrapper
 * object reference is stable.
 */
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import type { AgentComponentMeta } from './types.ts';
import { getAgentManager } from './registry.ts';

const canUseDOM = typeof window !== 'undefined' && typeof window.document !== 'undefined';
const useIsomorphicLayoutEffect = canUseDOM ? useLayoutEffect : useEffect;

export function useAgentRegistration(
  ref: RefObject<HTMLElement | null>,
  meta: AgentComponentMeta,
  enabled = true
): void {
  const metaRef = useRef(meta);
  const registeredRef = useRef(false);

  metaRef.current = meta;

  useIsomorphicLayoutEffect(function registerAgent() {
    const el = ref.current;
    if (!el || !enabled) return;

    const manager = getAgentManager();

    if (!registeredRef.current) {
      const stable: AgentComponentMeta = {
        kind: meta.kind,
        label() {
          return metaRef.current.label();
        },
        actions: new Proxy({} as AgentComponentMeta['actions'], {
          get(_, key: string) {
            return metaRef.current.actions[key];
          },
          ownKeys() {
            return Object.keys(metaRef.current.actions);
          },
          getOwnPropertyDescriptor(_, key: string) {
            if (key in metaRef.current.actions) {
              return { configurable: true, enumerable: true, value: metaRef.current.actions[key] };
            }
            return undefined;
          }
        }),
        state() {
          return metaRef.current.state();
        },
        controls: meta.controls
          ? function readControls() {
              return metaRef.current.controls!();
            }
          : undefined
      };

      manager.register(el, stable);
      registeredRef.current = true;
    } else {
      manager.notify();
    }

    return function unregisterAgent() {
      manager.unregister(el);
      registeredRef.current = false;
    };
  });
}
