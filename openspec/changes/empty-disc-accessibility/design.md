# Design

## Where the focus goes after a deletion

The editor used to ask for the focus once the deletion was saved, but skipped it when the selection had changed. It now looks at the result: when the disc has fewer tracks than before and nothing on the page has the focus, the focus goes to the track area. This covers a deletion from the toolbar and from a track's menu, and takes the focus from nobody.

Asking for the focus in every case was the alternative. It would pull a user back from wherever they had gone while the deck was writing.

## The demo discs

The recorded demo disc refuses every edit, so neither defect could be tested. `DemoBlankDisc` answers a few commands in place of the recording: the erase commands, the disc's flags, title and track count. `?demo` alone keeps the disc it had, so the existing tests don't change.

## Platforms

The desktop app and the web app share the fix. Nothing depends on the operating system, and there is no new dependency.
