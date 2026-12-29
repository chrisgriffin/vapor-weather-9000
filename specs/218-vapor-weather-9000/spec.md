# Spec: Rename the package to vapor-weather-9000 and the token prefix to vw

**Issue**: [#218](https://github.com/chrisgriffin/weather-star/issues/218) | **Branch**: `218-vapor-weather-9000` | **Created**: 2026-12-29

## Overview

The app is VaporWeather 9000, but the repo, the package and the identifiers built from them still say `weather-star`, and the tokens carry `--ws-*`. Both change. Nothing on screen does.

## User scenarios

1. **Given** a visitor who saved settings and a place before the rename, **when** they open the app after it, **then** both load, and are kept under the new names.
2. **Given** a developer building the tokens, **when** `npm run build:tokens` runs, **then** every property is `--vw-*` with the value its `--ws-*` had.
3. **Given** a change that brings back the old name or prefix, **when** the tests run, **then** one fails and names the file.

## Functional requirements

- **FR-001**: The prefix MUST be changed at its setting (`PREFIX`, `cssVarPrefix`), and `tokens/css/` rebuilt, never edited.
- **FR-002**: Only `--ws-` at a custom property's start, the two settings and one test's bare `ws-` name MUST change. `100vw` and the unit list in `.stylelintrc.json` MUST NOT.
- **FR-003**: A saved value MUST be read under its new name first, then its old one. A value found under the old name MUST be written to the new one and removed from the old. If the write fails, the old copy MUST stay and its value still load.
- **FR-004**: The name on screen, the live address, the Netlify site name and past changelog entries MUST NOT change.

## Success criteria

- [ ] The package, its lockfile, the workflow stub's target, the repo links, the docs and the code identifiers say `vapor-weather-9000`.
- [ ] The token prefix is `vw`, set in `tokens/scripts/source.mjs` and `design-delta.json`, and every `--ws-*` reference is `--vw-*`. The built app and Storybook look the same as `develop` in both themes.
- [ ] Settings and a place saved under the old `localStorage` names load on the next visit and are kept under the new ones.
- [ ] A test fails when the old name or the old prefix comes back into a tracked file.
- [ ] **Runnable:** `! git grep -q -e '--ws-' -e 'weather-star' -- ':!CHANGELOG.md' ':!app/saved.ts' ':!app/saved.test.ts'` exits 0. It exits 1 on `develop` today. The work adds the two `app/saved` files, which hold the old storage names so they can be read.
