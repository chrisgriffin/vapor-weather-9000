# Tasks: Rename the package to vapor-weather-9000 and the token prefix to vw

## Phase 1: Saved values (scenario 1)

- [x] T001 Write `app/saved.test.ts` (old name moves, new name wins, a refused write keeps the old copy, blocked storage), and an old-name case in `app/settings.test.ts` and `app/weather/location.test.ts`; see them fail
- [x] T002 Add `app/saved.ts` and read and write through it in `app/settings.ts` and `app/weather/location.ts`

## Phase 2: The prefix (scenario 2)

- [x] T003 Expect `--vw-*` in the token tests; see them fail
- [x] T004 Set `PREFIX` and `cssVarPrefix`, rebuild, and change every reference

## Phase 3: The name (scenario 3)

- [x] T005 Turn round the identifier test in `test-utils/app-name.test.ts` and add the tracked-files test; see them fail
- [x] T006 Change the package, lockfile, workflow stub, links, docs and identifiers

## Phase 4: Proof

- [x] T007 Compare the built CSS, app and Storybook with `develop`'s in both themes
- [x] T008 Run the gate, Knip and the runnable line
