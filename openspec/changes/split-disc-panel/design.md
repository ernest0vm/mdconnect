# Design

## The files

| File               | What it does                                                                         |
| ------------------ | ------------------------------------------------------------------------------------ |
| `DiscPanel.tsx`    | Reads the disc, follows the player, runs edits, and puts the More menu in the header |
| `DiscEditor.tsx`   | Holds the selection and turns what the user does into edit plans                     |
| `DiscSummary.tsx`  | Shows the title, the space, the notices and the player                               |
| `TrackToolbar.tsx` | Shows the selection and the actions on it, with the reason each is unavailable       |
| `EditDialog.tsx`   | Asks for a title or a confirmation, and turns the answer into an edit plan           |

## Decisions

- **Two commits.** The first moves the editor without changing it, so `git diff --color-moved` shows that nothing else changed. The second splits it.
- **The state stays in `DiscEditor`.** The selection, the open question and the focus request depend on each other when a change is saved. The new components get values and callbacks.
- **One id for the reasons.** The toolbar, the summary and the track table point to the same line of text, so the editor makes its id and passes it down.
- **`EditDialog` remembers whether a deletion was confirmed.** It is mounted once per question, so the value starts over each time without having to reset it.
- **No new dependency.** The desktop app and the web app share this code, and nothing depends on the operating system.
