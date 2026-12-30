import assert from 'node:assert/strict';
import test from 'node:test';
import { clampQuantity } from './quantity.mjs';

test('truncates fractional quantities toward zero', () => {
  assert.equal(clampQuantity(6.9), 6);
});

test('clamps low quantities to one', () => {
  assert.equal(clampQuantity(-3), 1);
  assert.equal(clampQuantity(0.9), 1);
});

test('clamps high quantities to ten', () => {
  assert.equal(clampQuantity(14), 10);
  assert.equal(clampQuantity(10.9), 10);
});

test('preserves integers within the range', () => {
  assert.equal(clampQuantity(1), 1);
  assert.equal(clampQuantity(5), 5);
  assert.equal(clampQuantity(10), 10);
});
