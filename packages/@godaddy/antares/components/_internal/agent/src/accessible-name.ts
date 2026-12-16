export function getAccessibleName(el: HTMLElement): string | null {
  const ariaLabel = el.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  const labelledBy = el.getAttribute('aria-labelledby');
  if (labelledBy) {
    const doc = el.ownerDocument;
    const names = labelledBy
      .split(/\s+/)
      .map((id) => doc.getElementById(id)?.textContent ?? '');
    const joined = names.join(' ').trim();
    if (joined) return joined;
  }

  const text = el.textContent?.trim();
  return text || null;
}
