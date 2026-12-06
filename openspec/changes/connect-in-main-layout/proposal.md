# Proposal

## Why

Before a MiniDisc is connected, mdconnect shows a small card in the middle of an empty page. When a device connects, the whole page changes into the player and track layout. The first screen does not look like the app the user is about to use, and the jump between the two layouts is abrupt. The player layout should be the default view, with connecting as part of it.

## What Changes

- **One layout from the start:** with no device connected, the app uses the same full-window layout as when one is connected:
  - a header with "mdconnect" and Settings;
  - the disc summary column;
  - the track area;
  - the source footer.
- **The connect card moves into the layout:** it takes the disc summary's place, in the left column on wide windows and on top in one column. It keeps:
  - its title, the connect prompt and the Connect device button;
  - the progress while connecting;
  - the alerts: a recording or identification the unplug stopped, the replug hint, and OS access guidance.
- **The rest shows disabled:**
  - the player controls show unavailable, saying "Connect a device to play.";
  - the track toolbar (Rename, Move up, Move down, Group, Delete, Record, Identify) shows unavailable, saying "Connect a device to see and edit its tracks.";
  - the track area shows that empty state where the tracks would be.
- **Logo in the header:** the MD Connect logo, drawn in the style of Sony's NetMD logo, replaces the app name as text at the start of the header. It follows the theme: dark on the light theme, light on the dark one.
- **Settings in the header:** Settings moves from beside the footer into the header on this screen. On both screens it sits right after the header's other buttons (More, once connected), in their style instead of a plainer one. The unsupported-browser page keeps its centered card.
- **Unchanged:**
  - connecting, switching devices, unplugging and Exit work as now;
  - when a device connects, its name, USB ID and Connect another device appear in the header as today.

### Out of scope

- A sample or demo disc shown before connecting.
- The unsupported-browser page, which has no device to connect.
- Any change to the connected layout itself, its widths or its breakpoints.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `app-layout`: Connected layout's "Before connecting" scenario changes to the full layout. Wide windows and Narrow windows cover the layout with or without a device. A new requirement says what the layout shows before a device is connected.
- `usb-device-access`: the Connect screen becomes the connect card inside the main layout; its name, USB ID and failure-message rules stay.
- `app-settings`: Settings location puts Settings in the header on the Connect screen too, keeping the footer placement only for the unsupported-browser page.

## Impact

- **`packages/app`:**
  - `ConnectScreen` always renders `PageShell` in the `app` layout.
  - The connect card is rendered in the disc summary area, with `DiscAreas` (today private to `DiscPanel`) reused for the two columns.
  - The disabled player uses `PlayerBar` with a blocker.
  - The disabled toolbar uses the existing `Action` controls.
- **`apps/desktop`, `apps/web`:** no change; both render the shared app.
- **No new dependencies.**
- **`CHANGELOG.md`:** one line.
