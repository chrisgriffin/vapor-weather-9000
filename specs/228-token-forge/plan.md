# Plan: Build the app's tokens with @chrisgriffinio/token-forge

## Approach

One config, `tokens.config.mjs`, replaces `terrazzo.config.mjs` and the build scripts. `rem: []` and `internal: []` keep the CSS as it is: sizes in px, because the app draws on a 640 by 480 screen that it scales itself, and every font size shipped. There is no breakpoint and no Figma file in this repo, so neither option is set.

## Design

- `tokens.config.mjs` — what this app asks of the token build. Placed by: `docs/architecture.md` § Tokens, beside the other root configs. Reuses: `defineConfig` from `@chrisgriffinio/token-forge`.

## Edge cases

- a primitive reaches the CSS — it never does. Test: `tokens/scripts/tokens.test.mjs` › only semantic tokens ship
- a size is turned into rem, or a font size stops shipping — the test fails. Test: `tokens/scripts/tokens.test.mjs` › #228 every size ships in the unit it is written in
- a bare `vitest run` on a fresh checkout — the tokens are built first. Test: `test-utils/package-scripts.test.ts` › a bare vitest run builds the tokens first
- a listed color pair under AA — the build stops, naming the pair and theme. Test: `tokens/scripts/tokens.test.mjs` › #228 a listed pair that drops under AA stops the build

## Surfaces touched

- `CLAUDE.md` — the typecheck line, the contrast line and the couplings table.
- `docs/architecture.md`, `docs/testing.md`, `docs/adr/ADR-001-semantic-tokens-ship.md` — what builds the tokens.
- `knip.json` — `tokens.config.mjs` is an entry.
- `tsconfig.json` — `tokens/scripts` has no TypeScript left.
