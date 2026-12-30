import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('lowercases mixed-case labels', () => {
  assert.equal(normalizeLabel('MiXeD CaSe'), 'mixed case');
});

test('trims surrounding whitespace and collapses internal whitespace', () => {
  assert.equal(normalizeLabel('\tAlpha  \n\tBeta\u00a0Gamma\r\n'), 'alpha beta gamma');
});

test('returns an empty label for empty or whitespace-only input', () => {
  assert.equal(normalizeLabel(''), '');
  assert.equal(normalizeLabel(' \t\n '), '');
});
