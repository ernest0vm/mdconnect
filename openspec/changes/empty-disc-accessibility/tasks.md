# Tasks

## 1. Demo discs

- [x] 1.1 Write the failing tests for a blank disc and for one that is blank once its tracks are erased (`packages/netmd/src/demo.test.ts`), and for `?demo=<disc>` (`apps/web/src/demo-platform.test.ts`), and make them pass.

## 2. Defects

- [x] 2.1 Write the failing test for "Selection changed during the deletion" (`packages/e2e/tests/empty-disc.spec.ts`), next to one for "Every track deleted", which passed already.
- [x] 2.2 Make it pass.
- [x] 2.3 Write the failing test for "Blank, write-protected disc" (same file).
- [x] 2.4 Make it pass.

## 3. By hand, with a deck and a disc whose content does not matter

- [ ] 3.1 Select every track and delete them; while it saves, clear one checkbox with the keyboard. Once the disc is blank, the focus is on the track area.
