# Tasks: Build the app's tokens with @chrisgriffinio/token-forge

- [x] T001 Rewrite `tokens/scripts/tokens.test.mjs` on the package, with the px, font-size and contrast cases, and see it fail.
- [x] T002 Point `test-utils/package-scripts.test.ts` at `token-forge` and see it fail.
- [x] T003 Add `tokens.config.mjs`, the dependency and the `build:tokens` script; drop the Terrazzo packages.
- [x] T004 Build the tokens with the package in `vitest.global-setup.ts`.
- [x] T005 Read `buildManifest()` in `.storybook/main.ts`, `.storybook/globals.d.ts` and `.storybook/pages/tokens.stories.tsx`.
- [x] T006 Delete `terrazzo.config.mjs` and the old files in `tokens/scripts/`.
- [x] T007 Compare the built CSS with `develop`, declaration by declaration, per theme.

## Surfaces

- [x] T008 `CLAUDE.md`: the typecheck line, the contrast line and the couplings table.
- [x] T009 `docs/architecture.md`, `docs/testing.md`, ADR-001: what builds the tokens.
- [x] T010 `knip.json` and `tsconfig.json`.
