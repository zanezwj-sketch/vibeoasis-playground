import test from 'node:test';
import assert from 'node:assert/strict';
import parseCsv from './index.js';

test('splits plain rows and columns', () => {
  assert.deepEqual(parseCsv('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
});
test('respects quoted fields containing commas', () => {
  assert.deepEqual(parseCsv('a,"b,c"'), [['a', 'b,c']]);
});
test('a doubled quote inside a quoted field is one literal quote', () => {
  assert.deepEqual(parseCsv('"say ""hi"""'), [['say "hi"']]);
});
test('quoted fields may contain newlines', () => {
  assert.deepEqual(parseCsv('"one\ntwo",x'), [['one\ntwo', 'x']]);
});
test('handles CRLF line endings', () => {
  assert.deepEqual(parseCsv('a,b\r\n1,2'), [['a', 'b'], ['1', '2']]);
});
test('ignores a trailing newline rather than emitting an empty row', () => {
  assert.deepEqual(parseCsv('a,b\n'), [['a', 'b']]);
});
