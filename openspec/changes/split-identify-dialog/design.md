# Design

## The files

| File                  | What it does                                                              |
| --------------------- | ------------------------------------------------------------------------- |
| `IdentifyDialog.tsx`  | Holds the rows, asks for consent, applies the titles, and moves the focus |
| `IdentifyOptions.tsx` | Asks for the method, the audio input and the title format                 |
| `NewTitlesTable.tsx`  | Shows each track with its current and new title                           |
| `SearchRow.tsx`       | Searches by name for one track and shows the results                      |
| `useListening.ts`     | Runs a listen: starts it, reports its progress and tells how it ended     |
| `useSongSearch.ts`    | Runs the searches and keeps the last one of each track                    |
| `browser-services.ts` | Gives the recognition services the browser's `fetch` and timer            |

## Decisions

- **The rows stay in `IdentifyDialog`.** A listen, a search and the user all change them, so the hooks and the components get values and callbacks.
- **The focus stays in `IdentifyDialog`.** It moves between the status line and the button that listens, which are both there.
- **Two callbacks must stay the same between renders.** An effect cleans up when `onInterrupted` or `onCapture` changes: a new one would stop the listen or close the input. The dialog passes on the ones it has, and their comments say so.
- **One MusicBrainz client per dialog.** It keeps the searches of all the tracks one second apart, so it lives in `useSongSearch` and not in each row.
- **No new dependency.** The desktop app and the web app share this code. Only Shazam differs: the desktop app offers it, and the web app says why it can't.
