import assert from 'node:assert/strict';
import test from 'node:test';

import { renderLabel } from './render.mjs';

test('wraps a normalized multiword label in square brackets', () => {
  assert.equal(renderLabel('  First\t\nSECOND  '), '[first second]');
});

test('renders an empty normalized label as a pair of brackets', () => {
  assert.equal(renderLabel(''), '[]');
  assert.equal(renderLabel(' \t\n '), '[]');
});
