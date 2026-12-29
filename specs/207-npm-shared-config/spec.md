# Feature Specification: Install the shared configs from npm as @chrisgriffinio/config

**Feature Branch**: `207-npm-shared-config`

**Created**: 2026-12-28

**Status**: Draft

**Input**: Issue [#207](https://github.com/chrisgriffin/weather-star/issues/207)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Install with no git access (Priority: P1)

Whoever clones this repo runs `npm ci` and gets the shared Prettier, ESLint and TypeScript configs from the npm registry, with no git fetch and no `allow-git` setting on npm 12.

**Why this priority**: npm 12 refuses a git dependency unless the project allows it, so the install breaks today.

**Independent Test**: `npm ci` on npm 12 passes, and no lockfile entry resolves from git.

**Acceptance Scenarios**:

1. **Given** the committed lockfile, **When** `npm ci` runs on npm 12, **Then** it installs `@chrisgriffinio/config` 1.3.0 or later from `https://registry.npmjs.org/`.
2. **Given** the new package, **When** Prettier, ESLint and `tsc` run, **Then** they read their base from `@chrisgriffinio/config` and the gate stays green with no rule change.

### Edge Cases

- A lockfile entry that resolves from git again (any package): the lockfile test fails, naming it.
- `@chrisgriffin/config` left anywhere outside `CHANGELOG.md`: the runnable grep fails.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: `package.json` MUST take `@chrisgriffinio/config` from the npm registry at 1.3.0 or later; `@chrisgriffin/config` MUST be gone from it and from `package-lock.json`.
- **FR-002**: The `prettier` line in `package.json`, `eslint.config.mjs` and `tsconfig.json` MUST read their base from `@chrisgriffinio/config`.
- **FR-003**: `docs/architecture.md`, `docs/adr/ADR-003-engine-from-the-registry.md` and the comment in `test-utils/prettier-config.test.ts` MUST name `@chrisgriffinio/config`, and ADR-003 MUST no longer say the shared configs come from git.
- **FR-004**: No formatting, lint or type rule changes.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: `package.json` takes `@chrisgriffinio/config` from the npm registry at 1.3.0 or later, and `@chrisgriffin/config` is gone from it and from `package-lock.json`.
- **SC-002**: Prettier, ESLint and TypeScript read their base from `@chrisgriffinio/config`: the `prettier` line in `package.json`, `eslint.config.mjs` and `tsconfig.json`.
- **SC-003**: `docs/architecture.md`, `docs/adr/ADR-003-engine-from-the-registry.md` and the comment in `test-utils/prettier-config.test.ts` name `@chrisgriffinio/config`, and ADR-003 no longer says the shared configs come from git.
- **SC-004**: `npm ci` passes on npm 12 with no `allow-git` setting.
- **SC-005**: **Runnable:** `grep -q '"@chrisgriffinio/config"' package.json && ! git grep -q '@chrisgriffin/config' -- ':!CHANGELOG.md'` exits 0. It exits 1 on `develop` today.

## Assumptions

- `@chrisgriffinio/config` 1.3.0 exports the same `./prettier`, `./eslint` and `./tsconfig.json` entry points as the git package.
