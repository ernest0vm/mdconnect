# Split the Add tracks dialog

## Why

`ConvertDialog.tsx` has 491 lines and does several jobs: it asks how to record the files, reads them, lists them with their titles, checks that they fit on the disc and asks before it sends them to the online encoder. Each change to one of them means reading all of them. This breaks G30 and G34 of the `typescript-clean-code` skill. It is the last of the three large screens, after `split-disc-panel` and `split-identify-dialog`.

## What Changes

- The list of files and what can be done to it become a hook, and the options, the list and each file become components.
- The app does and looks the same.
- The dialog gets browser tests of what it does today, written before the split.

## Out of scope

- Defects that were already there: a refactor leaves what the app does as it was, and a fix starts with its own failing test. The new tests found one. In the light theme, the "Already LP2" and "Will be skipped" badges have a contrast of 4.2:1 and 4.1:1, under the 4.5:1 that WCAG asks for. The tests that show those badges don't call `expectAccessible` there; the fix adds it.

## Accessibility

No screen changes. Every `aria-describedby` keeps pointing to the same element, and the focus goes to the same places.

## Browser tests

`packages/e2e/tests/upload-dialog.spec.ts`: where the titles come from, a file that is still being read, moving, adding more files, full-width titles, files that can't be uploaded, tracks and titles that don't fit, the encoder, the question before sending files, and which choices are remembered.

The existing tests stay as they are.

The demo device stores nothing, so the titles and the order on a real disc are checked by hand with a deck.

## Capabilities

None. This is a refactor: no requirement changes (`skip_specs`).

## Impact

- `packages/app/src/features/upload`: `ConvertDialog.tsx` and four new files.
- `packages/e2e`: a new test file and more audio files made in code.
