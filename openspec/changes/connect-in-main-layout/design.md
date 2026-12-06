# Design

## Context

- **`ConnectScreen`** renders one of two trees:
  - with an open device, `PageShell layout="app"`: a header with the device and Connect another device, and the two-column grid (`lg:grid-cols-[minmax(18rem,22rem)_minmax(0,1fr)]`) that holds `DiscPanel`;
  - otherwise, `PageShell` in its default `centered` layout: a `GlassPanel` with "Connect your MiniDisc", the prompt or the device and its badge, the alerts, the Connect button and the chooser.
- **`DiscPanel`** draws both columns with a private `DiscAreas` component:
  - a "Disc" region for the summary;
  - a "Tracks" region, which also serves the reading and no-disc states.

  Its toolbar lives in `DiscEditor`, built from `Action` controls that take `blocked` and a reason.

- **`PlayerBar`** takes a `view`, a `blocker` and `onControl`; a non-null blocker makes every control unavailable and describes why.
- **`PageShell`'s `app` layout** puts Settings at the end of the header. The `centered` layout puts it beside the footer, which the unsupported-browser page keeps using.
- **The `state.device` without an open device case:** the controller sets the open handle before it dispatches `connected`, and a disconnect resets the state. The card's device-and-badge branch is therefore only a safety net.

## Goals / Non-Goals

**Goals:**

- One layout for every state of the main screen, so connecting changes the content of the columns and the header, not the page.
- Reuse what draws the connected screen (`PageShell` app layout, `DiscAreas`, `PlayerBar`, `Action`), so the two states cannot drift apart.

**Non-Goals:**

- Changing the connected screen, the breakpoints, or the unsupported-browser page.
- Showing a fake disc or fake tracks before connecting.

## Decisions

### 1. `ConnectScreen` always uses the app layout

`ConnectScreen` builds one `PageShell layout="app"`. What changes with the state is the following.

|         | No device                       | Device open                                                                        |
| ------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| Header  | "mdconnect"                     | "mdconnect", device name, USB ID badge, Connect another device, the More menu slot |
| Columns | `ConnectAreas`, described below | `DiscPanel`, as today                                                              |

`PageShell`'s app layout gains an `actions` slot. It renders the actions and then Settings as one group at the end of the header, with Settings as a `soft` button like More. Before, Settings was a `ghost` button outside that group, which looked different and could wrap away from More. `ConnectScreen` passes Connect another device and the More slot as the actions once a device is open. Alerts, the chooser and the About and Changelog dialogs stay where they are. The grid wrapper becomes shared, rendered once around either content, so its classes exist in one place.

Alternative considered: keeping the centered card and only restyling it. That does not make the player the default view, which is what was asked.

### 1b. The header logo

`Logo` (`packages/app/src/Logo.tsx`) is the MD Connect wordmark as an inline SVG.

- **Shapes:** its M, D, e and t are Sony's NetMD glyphs; C, o, n and c are drawn as filled outlines with the same weight, corner radii and heights. The frame is the logo's own rounded rectangle, widened to fit.
- **Colour:** the letters are filled, and the frame stroked, with `currentColor`. It therefore follows the header's text colour (`text-slate-900`, `dark:text-slate-100`) through the theme with no second file.
- **Accessibility:** it sits in the header's `h1` with `role="img"` and the label "MD Connect".

A light (black) and a dark (white) SVG file of the same drawing were delivered for use outside the app.

### 2. The disc columns become a shared component

`DiscAreas` moves out of `DiscPanel.tsx` into `features/disc/DiscAreas.tsx` and is exported, with `TRACKS_REGION_ID`. `DiscPanel` imports it unchanged.

The new `features/connect/ConnectAreas.tsx` renders `DiscAreas` with these two parts:

- **summary:**
  - the connect card's content: an `h2` "Connect your MiniDisc" (the header has the page's `h1`), the prompt (`connectPrompt`), the alerts, and the Connect device button with its spinner;
  - then a `PlayerBar` with `playerView(null, [])` and the blocker "Connect a device to play.", and a no-op `onControl`.
- **tracks:**
  - a toolbar of `Action` controls, all `blocked`, with one shared description;
  - the empty state: a short paragraph "Connect a device to see and edit its tracks.".

  The controls are Rename, Move up, Move down, Group, Delete, Record and Identify, in the connected toolbar's order. Add tracks, Rename disc and Refresh belong to the disc summary, which the card replaces, so they are not shown.

The toolbar is a static list here, not `DiscEditor`: `DiscEditor` needs a disc, a reader and the flows, and a stand-in for each would be more code than the seven disabled buttons.

### 3. Focus after connecting

The Connect device button is inside the card, which unmounts when the device opens. To keep keyboard users in place:

- `ConnectScreen` remembers whether that button had focus when the request started;
- once the device is shown, it focuses Connect another device in the header, by ref, after the commit.

### 4. Text

New strings, in the app's voice:

- **Player blocker:** "Connect a device to play."
- **Toolbar and track area:** "Connect a device to see and edit its tracks."

The two texts go in `connect/connect-view.ts`. The toolbar labels move into one ordered list, `TRACK_ACTIONS` in `disc/track-actions.ts`. `DiscEditor` takes its labels from it, and `ConnectAreas` maps over it, so the two toolbars cannot drift apart. Unit tests cover the texts and the list's order.

### Desktop and web

Both shells render `@mdconnect/app`, so the change is the same in the desktop app and the web app. It involves no USB, file-system or packaging behaviour, so macOS, Windows and Linux behave alike.

### New dependencies

None.

## Risks / Trade-offs

- **[Disabled controls may look broken]**
  - Each one says why it is unavailable, as the connected screen already does.
  - The card's primary button is the only enabled action besides Settings.
- **[The disabled toolbar could drift from the real one]** Both read `TRACK_ACTIONS`, so a renamed or added action shows in both.
- **[Screen readers hear a longer page before connecting]** The regions keep their names ("Disc", "Tracks"), and the card's heading is the first thing in the Disc region.

## Migration Plan

- No stored data changes. Rollback is a revert.
