import { normalizeLabel } from './label.mjs';

export function statusKey(text) {
  return normalizeLabel(text).replaceAll(' ', '-');
}
