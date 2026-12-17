// @ts-expect-error dom-accessibility-api exports types but package.json "exports" resolution conflicts
import { computeAccessibleName } from 'dom-accessibility-api';

export function getAccessibleName(el: HTMLElement): string | null {
  return computeAccessibleName(el) || null;
}

export function getFieldLabel(root: HTMLElement): string | null {
  const ariaLabel = root.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  const interactive = root.querySelector('input, textarea, button[aria-haspopup]');
  if (!interactive) return getAccessibleName(root);

  const labelledBy = interactive.getAttribute('aria-labelledby');
  if (!labelledBy) return getAccessibleName(interactive as HTMLElement);

  const ids = labelledBy.split(/\s+/);
  for (const id of ids) {
    if (id === interactive.id) continue;
    const el = root.ownerDocument.getElementById(id);
    if (!el) continue;
    if (interactive.contains(el)) continue;
    const text = el.textContent?.trim();
    if (text) return text;
  }

  return null;
}
