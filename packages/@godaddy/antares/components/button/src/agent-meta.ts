import type { AgentComponentMeta } from '#components/_internal/agent';
import { getAccessibleName } from '#components/_internal/agent';

export const buttonAgentMeta: AgentComponentMeta = {
  kind: 'button',
  label: getAccessibleName,
  actions: {
    press(el) {
      el.click();
    }
  },
  state(el) {
    return {
      disabled:
        el.hasAttribute('disabled') ||
        el.getAttribute('aria-disabled') === 'true'
    };
  }
};
