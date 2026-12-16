import type { AgentComponentMeta } from '#components/_internal/agent';
import { getAccessibleName } from '#components/_internal/agent';

export const selectAgentMeta: AgentComponentMeta = {
  kind: 'combobox',
  label: getAccessibleName,
  actions: {
    confirmSelection(el, optionLabel: unknown) {
      const trigger = el.querySelector('button[aria-haspopup]') as HTMLButtonElement | null;
      if (!trigger) return;
      if (trigger.getAttribute('aria-expanded') !== 'true') {
        trigger.click();
      }
      requestAnimationFrame(() => {
        const listboxId = trigger.getAttribute('aria-controls');
        const listbox = listboxId ? el.ownerDocument.getElementById(listboxId) : null;
        if (!listbox) return;
        const options = listbox.querySelectorAll('[role="option"]');
        for (const option of options) {
          if (option.textContent?.trim() === String(optionLabel)) {
            (option as HTMLElement).click();
            return;
          }
        }
      });
    },
    setOpen(el, open: unknown) {
      const trigger = el.querySelector('button[aria-haspopup]') as HTMLButtonElement | null;
      if (!trigger) return;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      if (Boolean(open) !== isOpen) {
        trigger.click();
      }
    },
    clear(_el) {
      // Placeholder — clearing a select depends on whether empty selection is allowed
    }
  },
  state(el) {
    const trigger = el.querySelector('button[aria-haspopup]') as HTMLButtonElement | null;
    const isOpen = trigger?.getAttribute('aria-expanded') === 'true';
    const valueEl = el.querySelector('[data-slot="value"]') ?? trigger;
    const value = valueEl?.textContent?.trim() ?? null;
    return {
      open: isOpen,
      value,
      disabled: el.getAttribute('data-disabled') === 'true' || trigger?.disabled === true
    };
  },
  controls(el) {
    const trigger = el.querySelector('button[aria-haspopup]') as HTMLButtonElement | null;
    if (!trigger || trigger.getAttribute('aria-expanded') !== 'true') {
      return [];
    }
    const listboxId = trigger.getAttribute('aria-controls');
    const listbox = listboxId ? el.ownerDocument.getElementById(listboxId) : null;
    if (!listbox) return [];

    return Array.from(listbox.querySelectorAll('[role="option"]')).map(
      (option): AgentComponentMeta => ({
        kind: 'option',
        label: () => option.textContent?.trim() ?? null,
        actions: {
          select() {
            (option as HTMLElement).click();
          }
        },
        state: () => ({
          disabled: option.getAttribute('aria-disabled') === 'true',
          selected: option.getAttribute('aria-selected') === 'true'
        })
      })
    );
  }
};
