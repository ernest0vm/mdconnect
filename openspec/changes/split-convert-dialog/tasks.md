# Tasks

This is a refactor, so its tests describe what the app already does: they pass before and after.

## 1. Tests first

- [x] 1.1 Cover the dialog with browser tests (`upload-dialog.spec.ts`), and check that each fails when the code it covers is broken.

## 2. Split

- [x] 2.1 Take the files, the options, the list and each row out of `ConvertDialog.tsx`.
- [x] 2.2 Run `yarn check:affected` and `yarn e2e` with no existing test changed.

## 3. By hand, with a deck and a disc whose content does not matter

- [ ] 3.1 Add three files, change their order, type a title for one, remove another and upload: the disc has the two that are left, in that order and with those titles.
