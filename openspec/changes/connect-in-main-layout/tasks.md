# Tasks

## 1. Shared pieces

- [x] 1.1 Add `TRACK_ACTIONS` in `features/disc/track-actions.ts`: the toolbar's labels in order. Use it for the labels in `DiscEditor`. Verify with a test on its order, and with the existing disc tests still passing.
- [x] 1.2 Move `DiscAreas` and `TRACKS_REGION_ID` out of `DiscPanel.tsx` into `features/disc/DiscAreas.tsx`, unchanged, and import them back. Verify that `yarn check:affected` passes and that `?demo` still shows the disc summary and tracks.
- [x] 1.3 Add `connect-view.ts` with the player blocker "Connect a device to play." and the tracks text "Connect a device to see and edit its tracks.". Verify with tests (app-layout: "Controls before connecting", "First open").

## 2. Layout before connecting

- [x] 2.1 Add `ConnectAreas`:
  - the connect card in the Disc region: an `h2`, the prompt or the device with its badge, the alerts, Connect device with its spinner;
  - the disabled `PlayerBar`;
  - the disabled toolbar from `TRACK_ACTIONS`;
  - the empty state in the Tracks region.

  Check with `?demo` before connecting (app-layout: "First open", "Controls before connecting"; usb-device-access: "Card in the main layout").

- [x] 2.2 Make `ConnectScreen` always render `PageShell layout="app"`, with the header and the shared grid around `ConnectAreas` or `DiscPanel`, and no More menu without a device. Check with `?demo` that Settings is in the header before connecting and that the connected screen is unchanged (app-settings: "Connect screen", "Disc screen"; app-layout: "Device connected").

  Done with Settings in `PageShell`'s new `actions` group, right after More and as a `soft` button like it, which the maintainer asked for while this was applied. Checked with `?demo`: before connecting the header has only Settings; once connected it has Connect another device, More and Settings, all three `soft`.

- [x] 2.3 Move focus to Connect another device after connecting when Connect device had focus. Check with `?demo` by keyboard (app-layout: "After connecting").

  Checked with `?demo`: with Connect device focused, Enter connected the demo deck and focus was on Connect another device.

- [x] 2.4 Check with `?demo` at these widths, with no horizontal scroll at any of them (app-layout: "Desktop window before connecting", "Phone width before connecting", "Tablet width"):
  - 1200 px: two columns;
  - 800 px: one column;
  - 375 and 320 px: one column.

  Checked on `yarn dev:web` (2026-12-06): two columns at 1200 px, one at 800 px, and at 375 and 320 px the page is exactly as wide as the window, with Connect device fully in view. The player line says “No device connected” instead of “No status from the device”.

- [ ] 2.5 Check that the alerts still show in the card:
  - after Exit from the More menu, the card returns;
  - after an unplug, the replug hint shows;
  - the failure message for no device found shows (usb-device-access: "Failure message").

  With `?demo`, check Exit. The replug hint appears only in the web app, for a device without a USB serial number (`replugHint`), so check it there with a real deck (3.2); check the failure message in the desktop app (3.1).

  Partly checked with `?demo`: after Exit from More the card returned and More was gone. **Still open:** the replug hint (web app, 3.2) and the failure message (desktop app, 3.1), which need a real device.

- [x] 2.6 Add a line to `CHANGELOG.md`. Verify that the repo-policy tests pass.

- [x] 2.7 Add the MD Connect logo at the start of the header, in the text colour. Check with `?demo` in the Light and Dark appearances, and that the heading is named "MD Connect" (app-layout: "Light and dark themes", "Assistive technology").

  Checked on `yarn dev:web`: the logo is the text colour in both appearances (dark on Light, white on Dark), 28 px high, before the device name once connected, and the page has no horizontal scroll at 320 px. Its SVG has `role="img"` and the label "MD Connect".

## 3. Manual verification

- [ ] 3.1 **Desktop app on macOS:**
  1. Open the app with no device. Check the layout, then connect a deck through the chooser.
  2. Unplug the deck. Check that the card returns; the desktop app shows no replug hint, since it reconnects by itself.
  3. Connect with no deck plugged in. Check the "no supported MiniDisc device was found" message in the card.
  4. Open Settings from the header before connecting.
- [ ] 3.2 **Web app in Chrome**, with a deck that has no USB serial number: connect it, unplug it, and check that the card shows the replug hint.
