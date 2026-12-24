# Tasks

This is a refactor, so its tests describe what the app already does: they pass before and after.

## 1. Tests first

- [x] 1.1 Cover the editor with browser tests (`packages/e2e/tests/editing.spec.ts`), and check that each fails when the code it covers is broken.

## 2. Split

- [x] 2.1 Move the disc editor to `DiscEditor.tsx` without other changes.
- [x] 2.2 Take the summary, the track toolbar and the edit dialogs out of it.
- [x] 2.3 Run `yarn check:affected` and `yarn e2e` with no existing test changed.

## 3. By hand, with a deck and a disc whose content does not matter

- [ ] 3.1 Move a track with the toolbar, then from its menu: it stays selected, and from the menu the focus follows it.
- [ ] 3.2 Select two consecutive tracks that are in no group and group them with a title: the group appears and nothing stays selected. Then ungroup it: the focus goes to its first track.
- [ ] 3.3 Delete one track from its menu, then every track: the focus stays in the track area.
