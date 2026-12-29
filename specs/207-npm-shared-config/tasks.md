# Tasks: Install the shared configs from npm as @chrisgriffinio/config

## Phase 1: Tests first

- [x] T001 [US1] Write `test-utils/lockfile-git.test.ts`: no `package-lock.json` entry resolves from git; see it fail on the current lockfile

## Phase 2: User Story 1 - Install with no git access (P1)

- [x] T002 [US1] Replace `@chrisgriffin/config` with `@chrisgriffinio/config@^1.3.0` in `package.json` and `package-lock.json`
- [x] T003 [US1] Point the `prettier` line, `eslint.config.mjs` and `tsconfig.json` at `@chrisgriffinio/config`
- [x] T004 [US1] Update `docs/architecture.md`, ADR-003 and the `test-utils/prettier-config.test.ts` comment
- [x] T005 [US1] Run `npm ci` on npm 12, the gate and the runnable line
