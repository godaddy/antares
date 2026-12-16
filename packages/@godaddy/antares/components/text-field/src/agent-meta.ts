import type { AgentComponentMeta } from '#components/_internal/agent';
import { getAccessibleName } from '#components/_internal/agent';

export const textFieldAgentMeta: AgentComponentMeta = {
  kind: 'textbox',
  label: getAccessibleName,
  actions: {
    setInputValue(el, value: unknown) {
      const input = el.querySelector('input, textarea') as HTMLInputElement | HTMLTextAreaElement | null;
      if (!input) return;
      const setter =
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set ??
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
      setter?.call(input, String(value));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    clear(el) {
      const input = el.querySelector('input, textarea') as HTMLInputElement | HTMLTextAreaElement | null;
      if (!input) return;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, '');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  },
  state(el) {
    const input = el.querySelector('input, textarea') as HTMLInputElement | HTMLTextAreaElement | null;
    return {
      value: input?.value ?? '',
      disabled: el.getAttribute('data-disabled') === 'true' || input?.disabled === true
    };
  }
};
