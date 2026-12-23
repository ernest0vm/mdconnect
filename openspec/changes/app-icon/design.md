# Design

## Context

electron-builder uses Electron's icon when none is configured. It takes an `.icns` for macOS, an `.ico` for Windows and a folder of PNGs for Linux. The repository had no image tools.

## Goals / Non-Goals

**Goals:**

- One icon everywhere, readable from 16 to 1024 pixels.
- Icon files that anyone with the repository and a Mac can draw again.

**Non-Goals:**

- A `.icon` file for macOS's layered icons, which needs Apple's Icon Composer.

## Decisions

- **A MiniDisc cartridge, without letters.** It says what the app is for without reading, and doesn't use letters from Sony's logo. The alternatives were a disc with "MD" under it and the header logo's "MD" in its frame. Both are kept in `docs/app-icon`.
- **Two drawings.** `icon.svg` is used above 32 pixels. `icon-small.svg` is used at 32 and below, where the frame and the fine lines blur: there the tile itself is the cartridge.
- **Margins per platform.** macOS icons leave an empty margin around the shape, and Windows and Linux icons fill their square. The script crops the same drawing instead of keeping two.
- **Electron draws the files.** It is already a dependency and renders SVG as browsers do. `iconutil`, which comes with macOS, packs the `.icns`, and the script writes the `.ico`. In the `.ico` only the 256-pixel image is a PNG, because older parts of Windows read only bitmaps.
- **The files are committed.** Packaging on Windows or Linux can't run `iconutil`, and drawing them on every build would add time for files that rarely change.
- **The window's icon is set on Linux only.** macOS and Windows take it from the app itself. An AppImage has no installed desktop entry, so the window has to carry it.

## Risks / Trade-offs

- [The drawing changes and the files don't] → the README in `resources/icon` gives the command. Tests check the sizes, not the picture.
- [A desktop shows an old icon after an update, because systems cache them] → nothing to do in the app; it clears by itself.
