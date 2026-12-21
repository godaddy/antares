type TableRenderer = 'standard' | 'virtualized';

/** Returns the element that owns scrolling for the selected Table renderer. */
export function getTableScrollport(grid: Element, renderer: TableRenderer): HTMLElement {
  const scrollport = renderer === 'virtualized' ? grid : grid.parentElement;
  if (!(scrollport instanceof HTMLElement)) throw new Error('Table scrollport not found');
  return scrollport;
}
