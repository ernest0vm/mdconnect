# Design

## Decisions

- **The fade goes on each text, not on the line.** Opacity on an element fades everything inside it, so a badge can't opt out.
- **The badge component stays as it is.** Its colors pass where nothing fades them, on the Connect screen and the disc summary.
- **No new dependency**, and no difference between macOS, Windows and Linux.
