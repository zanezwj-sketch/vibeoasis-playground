import test from 'node:test';
import assert from 'node:assert/strict';
import retry from './index.js';

test('returns the value when the function succeeds first time', async () => {
  assert.equal(await retry(async () => 'ok'), 'ok');
});
test('retries until it succeeds', async () => {
  let calls = 0;
  const flaky = async () => { calls++; if (calls < 3) throw new Error('nope'); return calls; };
  assert.equal(await retry(flaky, { attempts: 5, baseMs: 1 }), 3);
});
test('gives up after the attempt limit and rethrows the last error', async () => {
  const always = async () => { throw new Error('still broken'); };
  await assert.rejects(retry(always, { attempts: 2, baseMs: 1 }), /still broken/);
});
test('waits longer between each attempt', async () => {
  const gaps = [];
  let last = Date.now();
  const failing = async () => { gaps.push(Date.now() - last); last = Date.now(); throw new Error('x'); };
  await retry(failing, { attempts: 3, baseMs: 20 }).catch(() => {});
  assert.ok(gaps[2] > gaps[1], `expected growing backoff, got ${gaps}`);
});
