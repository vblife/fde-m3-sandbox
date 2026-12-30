import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizeLabel } from './label.mjs';

test('trims and lowercases a mixed-case label', () => {
  assert.equal(normalizeLabel('  SaNdBoX LaBeL  '), 'sandbox label');
});

test('collapses runs of internal whitespace to one ASCII space', () => {
  assert.equal(normalizeLabel('\tFirst\t \nSecond   Third\n'), 'first second third');
});

test('returns an empty label for empty or whitespace-only input', () => {
  assert.equal(normalizeLabel(''), '');
  assert.equal(normalizeLabel(' \t\n '), '');
});
