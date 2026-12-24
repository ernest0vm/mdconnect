# Split the disc panel

## Why

`DiscPanel.tsx` has 985 lines and does several jobs: it reads the disc and follows the player, and it also holds the editor with its selection, toolbar, summary and dialogs. Each change to one of them means reading all of them, and the last ones (recording, identification, the focus fixes) all landed there. This breaks G30 and G34 of the `typescript-clean-code` skill.

## What Changes

- The disc editor moves out of `DiscPanel.tsx`, and its summary, track toolbar and dialogs become components of their own.
- The app does and looks the same.
- The editor gets browser tests of what it does today, written before the move.

## Out of scope

- The part that reads the disc, follows the player and runs the More menu stays in `DiscPanel.tsx`: the demo device exercises little of it.
- `IdentifyDialog.tsx` and `ConvertDialog.tsx` each get their own change.

## Accessibility

No screen changes. Every `aria-describedby` keeps pointing to the same element, and the focus goes to the same places.

## Browser tests

A new `packages/e2e/tests/editing.spec.ts` covers the reason each action is unavailable, how the actions follow the selection, the title dialogs of the disc and of a group, the menu of a track, and what a refused change leaves behind. The existing tests stay as they are.

The demo device refuses edits and all its tracks are in groups, so the tests can't reach these. They moved without changes to their logic, and are checked by hand with a deck:

- The selection and the focus after a saved move, group, ungroup or deletion.
- The dialog that names a new group.

## Capabilities

None. This is a refactor: no requirement changes (`skip_specs`).

## Impact

- `packages/app/src/features/disc`: `DiscPanel.tsx` and four new files.
- `packages/e2e`: one new test file.
