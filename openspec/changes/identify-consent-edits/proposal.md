# Changes made while Identify asks for consent

## Why

CodeRabbit found this while reviewing the split of the Identify dialog. It was there before it. While Identify asks whether it may send data to a service, the titles and the search texts can still be changed, but the app goes on with what they were before the question:

- A title typed meanwhile is replaced by the song found, because its track is still listened to.
- A search sends the text from before the question, not the one on screen, even if it was cleared.
- The user can agree while the new titles are being saved, so a listen would play the deck during a write.

## What Changes

- When the user agrees, Identify listens to the tracks that still need a title and searches with the text on screen. If nothing is left to do, it sends nothing.
- "Agree and continue" is unavailable while titles are being saved.

## Out of scope

- The other consent question, of the online encoder: its dialog has its own change.

## Accessibility

No new screen. The rows stay available during the question, and the focus goes back to the control that asked, as today.

## Browser tests

Four new tests in `packages/e2e/tests/identify-dialog.spec.ts` and `identify-listening.spec.ts`. The demo device doesn't play, so a listen that starts after a change is checked by hand with a deck.

## Capabilities

### New Capabilities

- `song-recognition`: adds a requirement to the capability that the change `song-recognition` introduces. Archive that change first, or both together.

### Modified Capabilities

None.

## Impact

- `packages/app/src/features/recognition`: `IdentifyDialog.tsx` and `NewTitlesTable.tsx`.
- `packages/e2e`: the tests above.
