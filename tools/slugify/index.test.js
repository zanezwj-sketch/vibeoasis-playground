import test from 'node:test';
import assert from 'node:assert/strict';
import slugify from './index.js';

test('lowercases and joins words with a dash', () => {
  assert.equal(slugify('Hello There World'), 'hello-there-world');
});
test('strips accents rather than dropping the letter', () => {
  assert.equal(slugify('Crème Brûlée'), 'creme-brulee');
});
test('collapses runs of punctuation into one dash', () => {
  assert.equal(slugify('a  --  b!!!c'), 'a-b-c');
});
test('never starts or ends with a dash', () => {
  assert.equal(slugify('  ...hello...  '), 'hello');
});
test('respects maxLength without leaving a trailing dash', () => {
  assert.equal(slugify('one two three four', { maxLength: 8 }), 'one-two');
});
