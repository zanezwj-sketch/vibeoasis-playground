import test from 'node:test';
import assert from 'node:assert/strict';
import humanbytes from './index.js';

test('bytes below a kilobyte are shown plainly', () => {
  assert.equal(humanbytes(512), '512 B');
});
test('scales to the largest unit that leaves a number under 1024', () => {
  assert.equal(humanbytes(2048), '2 KB');
  assert.equal(humanbytes(1024 * 1024 * 3), '3 MB');
});
test('keeps one decimal place when it carries information', () => {
  assert.equal(humanbytes(1536), '1.5 KB');
});
test('drops a trailing .0', () => {
  assert.equal(humanbytes(1024), '1 KB');
});
test('handles zero', () => {
  assert.equal(humanbytes(0), '0 B');
});
