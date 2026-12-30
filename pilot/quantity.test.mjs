import assert from 'node:assert/strict';
import test from 'node:test';
import { clampQuantity } from './quantity.mjs';

test('truncates a fractional quantity', () => {
  assert.equal(clampQuantity(4.9), 4);
});

test('clamps quantities below the minimum to 1', () => {
  assert.equal(clampQuantity(-2.5), 1);
});

test('clamps quantities above the maximum to 10', () => {
  assert.equal(clampQuantity(18), 10);
});
