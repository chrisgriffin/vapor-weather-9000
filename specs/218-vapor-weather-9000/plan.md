# Implementation Plan: Rename the package to vapor-weather-9000 and the token prefix to vw

**Branch**: `218-vapor-weather-9000` | **Date**: 2026-12-29 | **Spec**: [spec.md](spec.md)

## Summary

Change the two prefix settings and rebuild the tokens, replace `--ws-` by its boundary, replace the repo name, and read saved values through one helper that moves them to their new names.

## Constitution Check

Spec first (this folder), tests red first, Surfaces, Design and Edge cases below. Pass.

## Surfaces touched

- `PREFIX` in `tokens/scripts/source.mjs`: `conventions.cssVarPrefix` in `design-delta.json`, and every reference in `components/**`, `.storybook/**` and `app/**` (`CLAUDE.md` § Architecture).
- `components/badge/*`: the templates in `scripts/scaffold-component.mjs`.
- The mention stub's `target`: it names the repo on GitHub, so this merges after the repo is renamed there.
- Docs: `CLAUDE.md`, `docs/architecture.md`, `docs/testing.md`, ADR-001, ADR-003, `public/llms.txt`, `index.html`.

## Design

- `app/saved.ts`: new, in `app/` beside `settings.ts`, which `docs/architecture.md` § Controls places there. `settings.ts` and `weather/location.ts` each hold their own key today; a search of `app/` for `getItem` finds those two readers and no shared one. Both read and write through it.
- `test-utils/app-name.test.ts`: the name checks' home already. Its test that the identifiers keep the old name turns round, and one new test lists tracked files that name the old repo or prefix.
- Everything else is an edit in place.

## Edge cases

| Input or state | Behavior | Test |
| --- | --- | --- |
| Only the old name is saved | Its value loads, moves to the new name, and the old one is gone | `app/saved.test.ts` |
| Both names are saved | The new one wins | `app/saved.test.ts` |
| Storage refuses the write | The old copy stays and its value loads | `app/saved.test.ts` |
| Storage is blocked or missing | Same as nothing saved | `app/saved.test.ts`, existing tests |
| The old copy is junk | The default, as for new junk | `app/settings.test.ts`, existing junk path |
| `100vw` in a stylesheet | Unchanged | the built CSS compared with `develop`'s |

## Complexity Tracking

None.
