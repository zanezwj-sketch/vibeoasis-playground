import test from 'node:test';
import assert from 'node:assert/strict';
import dedupe from './index.js';

test('keeps the first occurrence and drops later ones', () => {
  assert.deepEqual(dedupe([3, 1, 3, 2, 1]), [3, 1, 2]);
});
test('treats NaN as equal to itself', () => {
  assert.deepEqual(dedupe([NaN, NaN]), [NaN]);
});
test('does not conflate 0 and -0', () => {
  assert.deepEqual(dedupe([0, -0]), [0]);
});
test('accepts a key function for objects', () => {
  const rows = [{ id: 1, n: 'a' }, { id: 1, n: 'b' }, { id: 2, n: 'c' }];
  assert.deepEqual(dedupe(rows, (r) => r.id), [{ id: 1, n: 'a' }, { id: 2, n: 'c' }]);
});
test('leaves an empty array empty', () => {
  assert.deepEqual(dedupe([]), []);
});
