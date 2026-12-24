# Design

## Decisions

- **The workflow is kept, without its pull request trigger.** Someone may need a run on Linux or on a clean computer, and its report. A workflow that nobody starts costs nothing.
- **The pull request names the commit that was tested.** Without a check on GitHub, that is how a reviewer knows whether the latest commit was tested.
- **The rulesets stay as they are.** The browser tests were never a required check, so no merge waits for them.
- **No new dependency**, and no difference between macOS, Windows and Linux.
