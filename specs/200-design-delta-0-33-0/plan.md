# Plan: Move the drift gate to design-delta 0.33.0

## Design

- `package.json`, `package-lock.json`: `npm install -D design-delta@^0.33.0`.
- `.claude/hooks/design-delta-verify.mjs`: written by `design-delta dock`, never by hand.
- `.design-delta/hook-baseline.json`: unchanged. 0.33.0's `hook.missingBaseline` setting could replace it; that is not this change.
- Tests: `test-utils/dock-check.test.ts` already fails when the engine moves and `dock` is not run, and holds the hook's behavior on an empty baseline.
- Design snapshot: none is committed, because there is no design file yet, so there is nothing to refresh.

## Surfaces touched

- `docs/adr/ADR-003-engine-from-the-registry.md`: the range
