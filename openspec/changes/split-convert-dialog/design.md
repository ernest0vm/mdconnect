# Design

## The files

| File                 | What it does                                                                |
| -------------------- | --------------------------------------------------------------------------- |
| `ConvertDialog.tsx`  | Holds the choices, checks that the tracks fit, asks for consent and uploads |
| `ConvertOptions.tsx` | Asks for the mode, the encoder, the source of the titles and the volume     |
| `ConvertList.tsx`    | Lists the files, adds more, and moves the focus when one is removed         |
| `ConvertRow.tsx`     | Shows a file with its titles and the buttons that move and remove it        |
| `useConvertItems.ts` | Keeps the files with their titles and order, and reads each new one         |

## Decisions

- **The title source lives with the files.** A file that finishes loading takes its title from the source chosen by then, so the hook keeps both.
- **The other choices stay in `ConvertDialog`.** Whether the tracks fit and what is sent depend on them, and a new mode or encoder takes back the question.
- **The focus after removing a file moves to `ConvertList`.** It goes to another file or to "Add more files", which are both there.
- **No new dependency.** The desktop app and the web app share this code, and nothing depends on the operating system.
