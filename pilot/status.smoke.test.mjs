import assert from 'node:assert/strict';
import test from 'node:test';

import { statusKey } from './status.mjs';

test('normalizes a single-word status label', () => {
  assert.equal(statusKey('  ReAdY  '), 'ready');
});
