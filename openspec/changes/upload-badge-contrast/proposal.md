# Readable badges in Add tracks

## Why

In the light theme, the "Already LP2" and "Will be skipped" badges of the Add tracks dialog have a contrast of 4.2:1 and 4.1:1. The "Readable contrast" requirement of `ui-theme` asks for 4.5:1. The browser tests written for `split-convert-dialog` found it.

## What Changes

- The line that holds them is no longer faded as a whole. Only the file name, its length and "Reading…" are, as they look today.

## Out of scope

- The badge's own colors, which have enough contrast on their own.

## Accessibility

This fixes a contrast defect. Nothing else on the screen changes.

## Browser tests

The two tests of `packages/e2e/tests/upload-dialog.spec.ts` that show those badges now call `expectAccessible` there, which measures their contrast in both themes.

## Capabilities

None. The requirement is already there and was not met (`skip_specs`).

## Impact

- `packages/app/src/features/upload/ConvertRow.tsx` and the tests above. It needs `split-convert-dialog`, which creates that file.
