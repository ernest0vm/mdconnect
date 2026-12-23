# Tasks

## 1. The suite

- [x] 1.1 Add `packages/e2e` with Playwright, the `yarn e2e` script and its turbo task (`browser-tests`: "No device at hand"). Verify that `yarn e2e` runs and `yarn check:affected` passes.
- [x] 1.2 Fail a test that calls an unexpected outside service (`browser-tests`: "Outside services"). Its own test: `checks.spec.ts`.

## 2. Accessibility

- [x] 2.1 Write the failing unit tests of the contrast formula, `packages/e2e/src/contrast.test.ts` ("Faint text over glass").
- [x] 2.2 Make them pass, and measure the text that axe can't decide.
- [x] 2.3 Test that the check fails with a button without a name and with faint text (`checks.spec.ts`: "Control without a name", "Faint text over glass").
- [x] 2.4 Fix the defects of the first run, each after its test fails, or list it in the design with its issue.

## 3. Flows

- [x] 3.1 Connecting and exiting with the keyboard, `connect.spec.ts` (`usb-device-access`: "Connected"; `app-menu`: "Exit"; `ui-theme`: "Keyboard connect").
- [x] 3.2 Selecting, the context menu, cancelling a deletion and a rejected edit, `tracks.spec.ts` (`disc-editing`: "Select all", "Cancel deleting", "Device rejects an edit"; `track-context-menu`: "Keyboard").
- [x] 3.3 Adding a track without leaving the computer, `upload.spec.ts` (`audio-conversion`: "SP upload makes no network request"; `track-upload`: "Pick files").
- [x] 3.4 The menu, its dialogs and Settings, `menu.spec.ts` and `settings.spec.ts` (`app-menu`: "Focus after a dialog"; `ui-theme`: "Choice survives a restart").
- [x] 3.5 Searching for a title, with consent first, `identify.spec.ts`.
- [x] 3.6 Narrow windows and a browser without WebUSB, `layout.spec.ts` (`app-layout`: "Phone width"; `web-delivery`: "Browser without WebUSB").
- [x] 3.7 The production build, `production.spec.ts` (`browser-tests`: "Demo in production", "Blocked by the content policy").

## 4. Workflow and rules

- [x] 4.1 Add `.github/workflows/e2e.yml` ("Documentation only", "Failed run"). Verify that it passes on the pull request.
- [x] 4.2 Write the rule in `AGENTS.md`, `openspec/config.yaml` and the pull request template, and the commands in `README.md`.
