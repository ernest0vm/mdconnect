# Tasks

This is a refactor, so its tests describe what the app already does: they pass before and after.

## 1. Tests first

- [x] 1.1 Cover the dialog with browser tests (`identify-dialog.spec.ts` and `identify-listening.spec.ts`), and check that each fails when the code it covers is broken.

## 2. Split

- [x] 2.1 Take listening, searching, the options, the table and the search of a track out of `IdentifyDialog.tsx`.
- [x] 2.2 Run `yarn check:affected` and `yarn e2e` with no existing test changed.

## 3. By hand, with a deck and a disc whose content does not matter

- [ ] 3.1 Identify two tracks by listening with AcoustID: each song appears in its own row, the end is announced, and applying saves the titles and closes the dialog.
- [ ] 3.2 In the desktop app, identify a track with Shazam.
- [ ] 3.3 Unplug the deck while it listens: the Connect screen says that identification stopped.
