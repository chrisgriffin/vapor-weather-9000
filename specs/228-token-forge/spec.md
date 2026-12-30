# Spec: Build the app's tokens with @chrisgriffinio/token-forge

Issue: #228.

## Overview

vapor-weather-9000 builds its tokens with its own scripts under `tokens/scripts/`, a copy of what [token-forge](https://github.com/chrisgriffin/token-forge) now does for every system, so a fix there never reaches this app. It moves to `@chrisgriffinio/token-forge` 0.2.0 from npm with one `tokens.config.mjs`, the way [agentic-ds#273](https://github.com/chrisgriffin/agentic-ds/pull/273) did, and the scripts are removed. Nothing on screen changes.

## Scenarios

- Someone runs the app, Storybook or the tests on a fresh checkout: the tokens build first, from the package, and nothing looks different.
- Someone changes a token so that a listed color pair drops under WCAG AA: the build stops and names the pair and the theme.

## Requirements

- FR1: `npm run build:tokens` runs `token-forge build`; the bare Vitest run builds the tokens the same way.
- FR2: Storybook's Tokens page reads `buildManifest()`.
- FR3: sizes stay in px and the font sizes still ship on their own.

## Success criteria

- [ ] **Runnable:** `test -f tokens.config.mjs && npm run build:tokens && ! test -e terrazzo.config.mjs && ! test -e tokens/scripts/build-css.mjs` exits 0. It exits 1 on `develop`: the work adds `tokens.config.mjs`.
- [ ] The CSS and the token values that the app, the components, Storybook and the tests read all come from the package. The old build scripts, every reference to them and the dependencies only they used are gone.
- [ ] Every custom property the `develop` build declares, in `:root` and in the dark theme, is still declared there with the same value. The pull request names every other difference in the file.
- [ ] `tokens.config.mjs` holds what is this app's own: the `vw` prefix, the two themes, the broadcast colors that are the same in both, and the color pairs the build holds to WCAG AA.
- [ ] A color pair is listed only when it passes in both themes today.

## Constraints

- No token value changes. The Button and Badge colors that fail contrast are #195 and stay as they are.
- What token-forge cannot do is filed on token-forge. No second script or stylesheet here fills it in.
