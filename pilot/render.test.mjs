import assert from 'node:assert/strict';
import test from 'node:test';
import { renderLabel } from './render.mjs';

test('wraps a normalized multiword label in square brackets', () => {
  assert.equal(renderLabel('\tREADY  \n for Review '), '[ready for review]');
});

test('returns empty brackets for empty or whitespace-only input', () => {
  assert.equal(renderLabel(''), '[]');
  assert.equal(renderLabel(' \t\n '), '[]');
});
