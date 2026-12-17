export function getAccessibleName(el: HTMLElement): string | null {
  const ariaLabel = el.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  const labelledBy = el.getAttribute('aria-labelledby');
  if (labelledBy) {
    const doc = el.ownerDocument;
    const ids = labelledBy.split(/\s+/);
    for (const id of ids) {
      if (id === el.id) continue;
      const ref = doc.getElementById(id);
      if (!ref) continue;
      if (el.contains(ref)) continue;
      const text = ref.textContent?.trim();
      if (text) return text;
    }
  }

  const text = el.textContent?.trim();
  return text || null;
}

export function getFieldLabel(
  root: HTMLElement,
  interactiveSelector = 'input, textarea, button[aria-haspopup]'
): string | null {
  const ariaLabel = root.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  const interactive = root.querySelector(interactiveSelector);
  if (!interactive) return null;

  return getAccessibleName(interactive as HTMLElement);
}
