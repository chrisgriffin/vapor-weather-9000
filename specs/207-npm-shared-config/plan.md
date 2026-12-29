# Implementation Plan: Install the shared configs from npm as @chrisgriffinio/config

**Branch**: `207-npm-shared-config` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)

## Summary

Swap the git dependency `@chrisgriffin/config` for the registry package `@chrisgriffinio/config@^1.3.0`, point the three config entry points at it, refresh the lockfile, and update the three docs that name it. A lockfile test holds every entry off git.

## Technical Context

Node 22, npm, Vitest. No runtime code changes.

## Constitution Check

Spec-first (this folder), test red first (the lockfile test), Design and Edge cases below. Pass.

## Design

- `package.json`, `package-lock.json`: `npm uninstall @chrisgriffin/config && npm install -D @chrisgriffinio/config@^1.3.0`.
- `eslint.config.mjs`, `tsconfig.json`, the `prettier` line: rename the import specifier.
- `test-utils/lockfile-git.test.ts`: new, beside `lockfile-glob.test.ts`, the repo-wide lockfile checks' home (`docs/architecture.md` § Other folders: `test-utils/` holds repo-wide checks). Reuses that test's lockfile read; searched `test-utils/` for an existing git-resolution check and found none.
- Docs: `docs/architecture.md` § Tooling, ADR-003 § Consequences, the `prettier-config.test.ts` comment.

## Edge cases

| Input or state | Behavior | Test |
| --- | --- | --- |
| A lockfile entry resolved from `git+…` or `github:` | Fails, naming the entry | `test-utils/lockfile-git.test.ts` |
| The old name left in a tracked file | Runnable grep exits 1 | `Done means` 5 |
| The new package drops `proseWrap: "never"` | Fails | `test-utils/prettier-config.test.ts` |

## Complexity Tracking

None.
