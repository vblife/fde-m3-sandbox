import assert from 'node:assert/strict';
import test from 'node:test';

import { statusKey } from './status.mjs';

test('joins the words of a normalized status label with hyphens', () => {
  assert.equal(statusKey('  In\t \nActive REVIEW  '), 'in-active-review');
});

test('returns an empty key for a whitespace-only status label', () => {
  assert.equal(statusKey(' \t\n '), '');
});
