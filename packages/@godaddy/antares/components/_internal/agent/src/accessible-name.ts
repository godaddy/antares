// @ts-expect-error dom-accessibility-api exports types but package.json "exports" resolution conflicts
import { computeAccessibleName } from 'dom-accessibility-api';

export function getAccessibleName(el: HTMLElement): string | null {
  return computeAccessibleName(el) || null;
}
