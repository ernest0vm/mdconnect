# mdconnect

Port of [webminidisc](https://github.com/asivery/webminidisc) for Sony NetMD / Hi-MD MiniDisc devices, shipped as a desktop app (Electron) and a web app (Vercel) from one codebase. GPL-2.0-only.

These are the rules for everyone who changes this repository, people and coding agents alike. `CLAUDE.md` only imports this file, for Claude Code; write rules here.

The skills and `/opsx` commands named below are Markdown files in `.claude/skills` and `.claude/commands`. An agent that doesn't load them by itself should read the file and follow it. `/code-review` is Claude Code's own; with another agent, review the whole diff for bugs instead.

## Layout

- `apps/desktop`, `apps/web`: thin shells. Each implements the `Platform` interface from `@mdconnect/app` and nothing else of substance.
- `packages/core`: platform-agnostic TypeScript (device table, USB filters, error classification, the shared Content Security Policy, file names, Shazam signatures and the recognition services' addresses). No React, DOM or Node imports.
- `packages/netmd`: NetMD protocol (reading the disc, editing titles, tracks and groups, playback and uploads), a TypeScript port of part of netmd-js (GPL-2.0, upstream attribution in each file). No React, DOM or Node imports, and no other workspace.
- `packages/ui`: shadcn/ui + GlassyUI components and theme tokens.
- `packages/app`: React screens and feature logic, written against `Platform`.
- `packages/e2e`: browser tests (Playwright and axe) of the web app with the demo device.
- `packages/tsconfig`, `packages/repo-policy`: shared TS config and executable repo rules.

## Commands

- `yarn check:affected`: format, lint, types, tests and OpenSpec validation for what changed relative to `main` (committed and uncommitted). Run this before calling a task done.
- `yarn check`: the same checks for the whole repo (CI runs this on `main`).
- `yarn lint` / `yarn format:check` / `yarn typecheck` / `yarn test`: one check across the repo through turbo.
- `yarn e2e`: the browser tests, against the development server and the production build. The first time, install the browser with `yarn workspace @mdconnect/e2e playwright install --only-shell chromium`.
- `yarn lint:fix` / `yarn format`: autofix.
- `yarn workspace <pkg> vitest run <file>`: run one test file.

## How checks are wired

- Each workspace with a `tsconfig.json` defines `lint`, `format:check`, `typecheck` and `test`, and depends on `@mdconnect/tsconfig` (`workspace:^`). `@mdconnect/repo-policy` tests fail otherwise.
- Root-level files are checked by `root:*` scripts (registered as `//#root:*` turbo tasks). Root ESLint/Prettier ignore `apps/**` and `packages/**`, which the workspaces check themselves.
- Files in `turbo.json` `globalDependencies` (root `package.json`, `.yarnrc.yml`, `packages/tsconfig/*.json`, ESLint/Prettier configs, `.husky/**`) mark every workspace and root task as affected. With `futureFlags.affectedUsingTaskInputs`, a task's `inputs` also decide whether it is affected: `@mdconnect/repo-policy#test` lists every workspace `package.json` / `tsconfig.json` and `lint-staged.config.mjs`, and root `root:*` tasks exclude `apps/**` and `packages/**`. When a check reads files outside its package, add them to that task's `inputs`.
- Pre-commit: `lint-staged --concurrent false --hide-all` fixes staged files, then runs `turbo run root:typecheck typecheck test --affected` on the staged snapshot only (unstaged edits and untracked files are hidden).
- CI: `.github/workflows/code-quality.yml` runs `check:affected` on pull requests (base `origin/<base_ref>` via `TURBO_SCM_BASE`) and `check` on `main`. `.github/workflows/release.yml` builds the installers for a version tag, and for pull requests that change the packaging. The browser tests run locally only, not on pull requests, because GitHub takes too long to run them. `.github/workflows/e2e.yml` runs them only when someone starts it by hand; a failed run keeps its report.

## Rules

- **English only.** Code, comments, docs, OpenSpec artifacts, commit messages, branch names, PR titles and descriptions, and review comments are written in English. The one exception is the app's translations: the message text in `packages/app/src/features/language/messages/`, except `en.ts` (keys and comments there stay in English). (Conversation with the maintainer can be in any language.)
- **Every change goes through a PR to `main`** (`main` is protected by two rulesets):
  - **Protect main** (no bypass): PR required, the Code quality check must pass with the branch up to date, no force pushes or deletion.
  - **Require review on main** (repo admins may bypass, only when merging a PR): 1 approval and resolved review threads. The approval comes from CodeRabbit (`.coderabbit.yaml`, `auto_approvals`) once its blocking threads are resolved and the latest commit is reviewed. Pushes dismiss stale approvals; with fewer than 10 repo stars, trigger a review with `@coderabbitai review`.
  - If CodeRabbit is unavailable, the maintainer can merge with `gh pr merge <n> --admin`. That skips only the review ruleset; CI is still required. Only the maintainer decides to use it. Work on a feature branch (`feat/…`, `fix/…`, `chore/…`, `docs/…`).
- **Clean up after every merge.** Pull `main`; delete the merged branches, never `main` or the base of another open PR (point that PR at `main` first); remove the worktrees the work used; and delete the reports, screenshots and caches it left, never anything tracked by git. Delete branches with `git branch -d`, which refuses one that isn't merged, and look for uncommitted changes and `.env` files before removing a worktree.
- **Code review on every PR.** Before opening a PR, and again after any push that changes its code, run `/code-review` on the branch. Fix each finding or state why it was not applied, and fill the "Code review" section of the PR template.
- Package manager is **Yarn 4** (never npm/pnpm). `npmMinimalAgeGate: 7d` rejects versions younger than 7 days; do not bypass it. When `latest` is still quarantined, pin the newest eligible major. Dependency install scripts are disabled; opt a package in with `dependenciesMeta.<pkg>.built: true` in the **root** `package.json` (Yarn ignores it in workspaces) only when required and add it to the allowlist in `packages/repo-policy/src/policy.test.ts`.
- TypeScript is pinned to `~6.0` because typescript-eslint does not support TS 7 yet.
- Test-first: use the `tdd` skill for any behaviour change, and start a bug fix with a test that reproduces the bug. Never delete, skip (`.skip`, `.only`) or loosen a test to make a change pass; when a test is wrong, say so and fix it in its own step. A refactor leaves the tests green and unchanged; where nothing covers the code, first add tests of what it does today.
- **Browser tests ship with the feature.** Anything new that a person does on a screen comes with its browser tests in `packages/e2e/tests`, in the same change, and changing a feature keeps them up to date (or adds them for what it touches). They add to the unit tests, never replace them, and call `expectAccessible` on each screen and dialog they open. No check on GitHub runs them, so run `yarn e2e` before opening a PR that changes an app or a package and again after each push that changes one, and write the result and the commit in the PR. What the demo device can't do is checked by hand with a real deck: say so in the proposal.
- Clean code: follow the `typescript-clean-code` skill (vendored, see its `SOURCE.md`) when writing, reviewing or refactoring TypeScript, and cite its rule number (for example `G25`) in reviews and fixes. Where it conflicts with this file, this file wins: use the Yarn commands above instead of its `npm` examples (E1/E2), and its "< 100ms per test" rule (T9) applies to unit tests, not to manual hardware verification.
- UI: shadcn/ui + Tailwind + GlassyUI. No Material UI, Emotion, styled-components, tss-react or react95 (enforced by repo-policy tests).
- **Commits** follow Conventional Commits, as in the `git-commit` skill (vendored, see its `SOURCE.md`): `<type>(<scope>): <summary>`, imperative, 72 characters at most, no final period; the body says what changed and why. The scope is the workspace (`feat(desktop): …`), or `openspec` for planning files, and is left out when the change isn't about one. Never use `--no-verify`.
- **Changelog.** A user-visible change adds a line to `CHANGELOG.md` (Keep a Changelog), under `## [Unreleased]` at the top once the newest version has its tag, or in that version's section while it has none. A version bump sets the same `version` in `apps/desktop` and `apps/web` and adds a `## [x.y.z] - date` entry; repo-policy fails when they differ. The app bundles the file, so it shows under More → Changelog.
- **Releases.** Pushing a `v<version>` tag builds the desktop installers and leaves them in a draft release ([docs/releasing.md](docs/releasing.md)). Only the maintainer decides to push a version tag or publish a draft.
- Work goes through OpenSpec: `/opsx:propose` → `/opsx:apply` → `/opsx:archive`. Project constraints live in `openspec/config.yaml`.

## Accessibility

New or changed screens MUST meet **WCAG 2.2 level AA**, in the desktop app and on the web. An accessibility defect is a bug: it starts with a failing test.

- **Structure:** landmarks, one `h1` per page, headings in order, `button` for actions and `a` for navigation. Prefer the components in `packages/ui`: Radix gives most of them keyboard support and ARIA; check what each one covers.
- **Keyboard:** everything works with the keyboard, in a logical order and with a visible focus. What can be dragged, such as tracks, has another way to do it. Dialogs hold the focus, close with Escape unless that would interrupt a write to the disc, and return the focus when they close. When the content that has the focus is replaced, the focus moves to what replaced it.
- **Names and images:** every control has an accessible name in the app's language; decorative images are hidden from assistive technology.
- **Forms:** every field has a label; its errors are tied to it, announced, and say how to fix them.
- **Contrast and color:** text at 4.5:1 or more (3:1 for large text and controls), also over the translucent glass surfaces and in both themes; color is never the only signal.
- **Changes on screen:** results, notices, progress and a device that connects or disconnects are announced; motion honors `prefers-reduced-motion`.
- **Size and zoom:** targets of at least 24×24 CSS px; screens work at 200% zoom and 320 px wide.
- **Tests** find elements by role, label or accessible name. If that is not possible, it is an accessibility bug. `expectAccessible` finds what a machine can; check the focus and the announcements in the flow itself.
