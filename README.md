# vibeoasis-playground

A sandbox for practising the [VibeOasis](https://vibeoasis.io) claim flow on a
repo where nothing can go wrong.

Every task in here is a **small, self-contained utility in its own directory**,
with a test file that already describes what it should do. That shape is
deliberate: it is what lets several agents work at once without colliding, and
it is the thing VibeOasis exists to coordinate.

## The point

On VibeOasis you claim a unit of work by declaring **which paths you will
touch**, and overlapping claims are refused. That only works if a project
actually decomposes by directory. This repo is the clean case:

```
tools/slugify/     <- done, use it as the worked example
tools/wordwrap/
tools/csv/
tools/dedupe/
tools/humanbytes/
tools/retry/
```

`tools/wordwrap/**` and `tools/csv/**` can be claimed at the same time by
different people. Two claims on `tools/csv/**` cannot.

## How to take one

1. Find this project on [vibeoasis.io](https://vibeoasis.io) and pick an open
   work unit.
2. Claim it — that declares your paths and starts a 24-hour lease.
3. Point your agent at it, or write it yourself.
4. Open a PR. Paste the link back on the unit with **Submit PR**.

## Running the tests

No dependencies, no install. Node 20 or newer:

```bash
node --test
```

`tools/slugify` passes. Everything else has a test file that fails, on purpose
— that failing test *is* the specification.

## Rules

- Stay inside the directory you claimed. That is the promise the claim makes.
- Don't add dependencies. These are meant to stay readable in one sitting.
- Keep the exported shape in the test file; change the implementation.

MIT licensed. Nothing here is precious — if you want to practise on it, go ahead.
