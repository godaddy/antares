/**
 * Simplified accessible name computation following the W3C accname algorithm.
 * Checks aria-label, then resolves aria-labelledby (skipping self-references
 * and contained elements), then falls back to text content. Used for
 * self-labeling elements like Button.
 */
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

/**
 * Resolves the label for a field component. Checks aria-label on the root
 * element first, then finds the field's interactive child and computes its
 * accessible name. Each component passes the selector for its own interactive
 * element so the lookup doesn't match elements from composed children.
 */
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
