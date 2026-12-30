import { normalizeLabel } from './label.mjs';

export function renderLabel(text) {
  return `[${normalizeLabel(text)}]`;
}
