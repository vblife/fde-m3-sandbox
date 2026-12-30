import assert from 'node:assert/strict';
import test from 'node:test';

test('supports ECMAScript modules and structured cloning in the sandbox', () => {
  const fixture = { label: 'sandbox' };
  assert.deepEqual(structuredClone(fixture), fixture);
});
