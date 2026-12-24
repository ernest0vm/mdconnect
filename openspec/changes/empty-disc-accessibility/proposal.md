# Accessibility of a disc without tracks

## Why

CodeRabbit found two defects while reviewing the split of the disc panel. Both were there before it:

- If the selection changes while every track is being deleted, the table goes away with the focus in it, and a keyboard user starts over from the top of the page.
- On a blank disc, Rename disc points to a reason that is not on the screen, so nobody learns why the button is unavailable.

Both break the Accessibility section of `AGENTS.md` (WCAG 2.2: 1.3.1, 2.4.3).

## What Changes

- When a deletion takes away the control that has the focus, the focus goes to the track area. If the user took the focus elsewhere meanwhile, it stays there.
- A blank disc shows why it can't be edited, and Rename disc is described by it.
- For development and tests, the demo device can hold a blank, write-protected disc (`?demo=blank`) or one whose tracks can be deleted (`?demo=erasable`).

## Out of scope

- After Move up or Move down from a track's menu, a user who selected something else meanwhile keeps the focus where they took it, as today.
- Saving any other edit on the demo device.

## Accessibility

No new screen. The reason is visible text, in the style it has on a disc with tracks.

## Browser tests

A new `packages/e2e/tests/empty-disc.spec.ts`, with a scan of each state. Deleting every track is now tested there; a deck is still needed to see it with the time a real deletion takes.

## Capabilities

### New Capabilities

- `accessibility`: adds two requirements to the capability that `focus-and-announcements` introduces.

### Modified Capabilities

None.

## Impact

- `packages/app`: the disc editor and its dialogs.
- `packages/netmd`, `apps/web`: the demo device, which production builds leave out.
- `packages/e2e`: one new test file.
