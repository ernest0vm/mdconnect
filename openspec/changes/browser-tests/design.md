# Design

## Context

- `apps/web` opens a demo device with `?demo`, only in development (`import.meta.env.DEV`). It replays a recorded 60-track disc, takes uploads and rejects edits.
- Every screen lives in `packages/app`, shared by both apps, so testing the web app covers the desktop screens too.

## Decisions

### The suite is a workspace in `packages/e2e`

`apps/` holds the released apps, which share the changelog's version (a repo-policy test checks it). It depends on `@mdconnect/web`, so turbo builds the web app first.

### Two servers

- **Development server** for the flows, because the demo device exists only there. Alternative: a build mode that includes the demo. It would test a bundle nobody ships, and add a way for the demo to reach production.
- **`vite preview` of the production build** for a short test of what does ship. `vite preview` doesn't send the Content Security Policy, so the test adds the headers from `apps/web/vercel.json` to the page's response.

Both use their own ports and never reuse a running server, which could be the developer's with other code.

### Contrast is measured on the pixels

Axe reports the contrast of text over gradients and backdrop filters as "incomplete": it neither passes nor fails, so a green run would say nothing about most of the app's text. For each of those elements, the suite hides the text, takes a screenshot, and compares the text color with the background pixel that gives the lowest contrast. The contrast formula is a pure function with unit tests.

- Transparency and reduced motion are fixed, so the background doesn't move between the two steps.
- Text that is covered or scrolled out of view is skipped, and disabled controls are exempt, as in WCAG.

### No retries, no exceptions by default

A flaky test gets fixed. When a defect can't be fixed here, the exception names one rule, one element and its issue.

### Its own workflow

`e2e.yml` runs next to "Code quality", so one doesn't delay the other. It isn't a required check: a pull request that only changes documentation doesn't run it, and a required check that never starts would block the merge. Making it required is the maintainer's decision.

## Defects the first run found

All were small and are fixed in this change, so there are no exceptions:

- **Lost focus:** a dialog opened by the app itself, such as Delete, left the focus nowhere when it closed. Radix returns it only to its own trigger, so `GlassDialogContent` now remembers what had it.
- **Changelog:** its list could not be scrolled with the keyboard.
- **Track list:** its scrollable area had a name but no role to carry it.
- **Add tracks:** the buttons that move or remove a file used the characters ↑ ↓ ✕ as their visible text; they are icons now.
- **Footer:** one footer landmark sat inside another.

What Radix hides while a dialog or a menu is open can still be focused in axe's eyes, but Radix holds the focus inside, so that rule skips the elements Radix marks.

## Dependencies

| Package                | Purpose                                   | License    | Maintenance                               |
| ---------------------- | ----------------------------------------- | ---------- | ----------------------------------------- |
| `@playwright/test`     | Browser test runner                       | Apache-2.0 | Microsoft, monthly releases               |
| `playwright-core`      | Peer dependency of `@axe-core/playwright` | Apache-2.0 | Same releases; pinned to the same version |
| `@axe-core/playwright` | Accessibility rules                       | MPL-2.0    | Deque, regular releases                   |

They are development dependencies, so nothing ships in the apps. None needs an install script: `playwright install` downloads the browser when a person or the workflow asks for it.

## Platforms

- **Web:** tested in Chromium, the engine of every supported browser.
- **Desktop:** the shared screens are covered. The Electron shell, USB access and the installers on macOS, Windows and Linux are not; they keep their own tests and manual checks.
- The suite itself runs on the three systems; GitHub uses Linux.

## Risks

- **A machine finds only part of the defects.** The suite also checks the keyboard, focus and announcements in the flows; a screen reader check stays manual.
- **Text rendering differs between systems.** The measurement uses the background and the declared text color, not the antialiased letters.
