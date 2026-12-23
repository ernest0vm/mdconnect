# Browser tests with accessibility checks

## Why

- **Nothing tests a screen.** The unit tests cover the logic, but no test renders a React component, so a refactor of `DiscPanel` or `IdentifyDialog` could break a screen with every check green.
- **Accessibility is a rule without a check.** `AGENTS.md` asks for WCAG 2.2 AA, and only a person looking at each screen can tell today.

## What Changes

- **A browser suite**, `yarn e2e`: Playwright opens the web app with the demo device and goes through what a person does (connect, select tracks, dialogs, add tracks, settings, search for a title).
- **Accessibility on every screen the suite opens**, in the light and dark themes: axe with the WCAG 2.2 A and AA rules, plus a measurement of the text contrast over the glass surfaces, which axe can't decide.
- **The production build** is opened too, with the headers Vercel sends.
- **A GitHub workflow** runs the suite on pull requests that change more than documentation.
- **Contributor rules:** a new feature ships with its browser tests, and a changed feature keeps them up to date.
- **Defects the first run finds** are fixed here when the fix is small. A larger one is listed in the design with its issue, and only that rule on that element is left out.

## Out of scope

- The demo device accepting edits. It rejects them, so the suite checks the failed edit; saving titles, groups and deletions stays in the unit tests and the manual checks with a real deck.
- Recording and identifying by sound, which need an audio input and a deck that plays.
- The Electron window. The screens are the same; the shell keeps its unit tests and manual checks.
- Refactoring the large components, which comes next, with this suite as its net.

## Capabilities

### New Capabilities

- `browser-tests`: what the browser suite covers, what it checks on each screen, and when it runs.

### Modified Capabilities

None.

## Impact

- **New workspace:** `packages/e2e` (not `apps/`, which holds the two released apps).
- **New development dependencies:** `@playwright/test`, `playwright-core`, `@axe-core/playwright`. Nothing is added to the apps.
- **Also touched:** `turbo.json`, the root `package.json`, `.github/workflows/e2e.yml`, `AGENTS.md`, `openspec/config.yaml`, the pull request template, `README.md`.
