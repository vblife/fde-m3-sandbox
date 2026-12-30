import assert from 'node:assert/strict';
import test from 'node:test';
import { statusKey } from './status.mjs';

test('joins normalized words with hyphens', () => {
  assert.equal(statusKey('\tREADY  \n for\u00a0Review '), 'ready-for-review');
});

test('returns an empty key for empty or whitespace-only input', () => {
  assert.equal(statusKey(''), '');
  assert.equal(statusKey(' \t\n '), '');
});
