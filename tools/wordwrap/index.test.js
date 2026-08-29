import test from 'node:test';
import assert from 'node:assert/strict';
import wordwrap from './index.js';

test('wraps at the given width without breaking words', () => {
  assert.equal(wordwrap('the quick brown fox jumps', 10), 'the quick\nbrown fox\njumps');
});
test('leaves text shorter than the width alone', () => {
  assert.equal(wordwrap('short', 40), 'short');
});
test('a word longer than the width gets its own line, uncut', () => {
  assert.equal(wordwrap('a supercalifragilistic b', 8), 'a\nsupercalifragilistic\nb');
});
test('collapses runs of whitespace', () => {
  assert.equal(wordwrap('a   b    c', 5), 'a b c');
});
test('preserves deliberate paragraph breaks', () => {
  assert.equal(wordwrap('one two\n\nthree four', 8), 'one two\n\nthree\nfour');
});
