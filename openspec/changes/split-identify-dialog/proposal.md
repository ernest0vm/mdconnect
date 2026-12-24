# Split the Identify dialog

## Why

`IdentifyDialog.tsx` has 679 lines and does several jobs: it asks how to find the songs, listens to the deck, searches MusicBrainz, shows the new titles and writes them to the disc. Each change to one of them means reading all of them. This breaks G30 and G34 of the `typescript-clean-code` skill.

## What Changes

- Listening and searching become hooks of their own, and the options, the table of titles and the search of a track become components.
- The app does and looks the same.
- The dialog gets browser tests of what it does today, written before the split.

## Out of scope

- Defects that were already there: a refactor leaves what the app does as it was, and a fix starts with its own failing test.
- `ConvertDialog.tsx` gets its own change.

## Accessibility

No screen changes. Every `aria-describedby` keeps pointing to the same element, the same texts are announced, and the focus goes to the same places.

## Browser tests

- `packages/e2e/tests/identify-dialog.spec.ts`: the reason Shazam is unavailable on the web, typing in a row, the results of each track, the title format, how the disc stores a title, the reasons an action is unavailable, two searches at once and a search that fails.
- `packages/e2e/tests/identify-listening.spec.ts`: the question before listening, a title that was typed, and what the dialog allows while it listens and is cancelled.

The existing tests stay as they are.

The demo device doesn't play, refuses new titles and can't be unplugged, and Shazam works only in the desktop app. So a song found by listening, titles that are saved, a disconnection while it listens, and Shazam are checked by hand with a deck.

## Capabilities

None. This is a refactor: no requirement changes (`skip_specs`).

## Impact

- `packages/app/src/features/recognition`: `IdentifyDialog.tsx` and six new files.
- `packages/e2e`: two new test files and a helper that answers MusicBrainz searches.
