# Focus and announcements

## Why

The browser tests check each screen as it stands, not what happens between one screen and the next. Going through every dialog with the keyboard showed two kinds of defect that they miss:

- **The focus gets lost.** After Exit, after clearing the selection, after an upload or after answering a question, it lands on the page or on the whole dialog, so a keyboard user starts over and a screen reader goes silent.
- **Results are not told.** A title change that the device refuses in Identify shows its message behind the dialog; searches, uploads and recordings end without a word; upload percentages, on the other hand, are read many times a second.

These break the Accessibility section of `AGENTS.md` (WCAG 2.2: 1.4.4, 2.4.3, 3.3.1, 4.1.3).

## What Changes

- **Focus:** when what had the focus goes away or becomes unavailable, the focus goes to what took its place, or back to the control that started the task.
- **Announcements:** the device connecting and disconnecting, the track being worked on, and how an upload, a recording, a search or a listen ended. Percentages stay on screen without being read as they change.
- **Identify** says inside the dialog why the new titles could not be saved.
- **Rename and group:** a title that doesn't fit is tied to its field.
- **Menus** scroll when the window is too low to show them whole, on the kit's own menu glass, which stays still and keeps the text readable.

## Checked by hand with a real deck

The demo device rejects edits, has no way to be unplugged and doesn't play, so these need a deck:

- Unplugging: the message, and the focus on Connect device.
- Ungroup, Rename group and deleting every track, once saved: where the focus goes.
- A recording and a listen that end well (the browser tests cover the ones that stop).

## Capabilities

### New Capabilities

- `accessibility`: where the focus goes and what is announced as the screens change, field errors, and menus in low windows.

### Modified Capabilities

None. What each screen does stays the same.

## Impact

- `packages/app`: the connect screen and the disc, upload, record and identify dialogs; three new messages in the fourteen catalogs.
- `packages/ui`: the height and the glass of the two menus.
- `packages/e2e`: new tests for each defect, and a file that uses Chromium's fake audio input.
- No new dependency.
