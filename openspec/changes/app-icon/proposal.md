# Proposal

## Why

The desktop app still ships with Electron's default icon, so in the Dock, the taskbar and the installer it looks like an unfinished Electron app. Installers will be handed out from GitHub Releases, and an icon of its own is the first thing people see of them. The web app has no tab icon either.

## What Changes

- **Desktop:** mdconnect gets its own icon, a MiniDisc in its cartridge with the shutter on the right, on macOS, Windows and Linux.
- **Small sizes:** at 32 pixels and less a simpler drawing is used, so the disc and shutter stay readable in a title bar or a list.
- **Web:** the same simple drawing is the browser tab's icon.
- **For developers:** `yarn workspace @mdconnect/desktop icons` draws every icon file again from two SVGs.

### Out of scope

- Publishing installers from CI, and signing them.
- The logo in the app's header, which stays as it is.
- Icons for installing the web app on a phone or as a PWA.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `desktop-shell`: the app has its own icon.
- `web-delivery`: the browser tab shows the app's icon.

## Impact

- `apps/desktop`: icon files in `resources/icon`, `electron-builder.yml`, the Linux window's icon and a script. About 1.5 MB in the repository; no new dependency.
- `apps/web`: `public/favicon.svg` and its link in `index.html`.
