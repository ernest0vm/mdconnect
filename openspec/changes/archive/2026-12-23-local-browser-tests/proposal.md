# Run the browser tests locally only

## Why

GitHub takes about 6 minutes to run the browser tests on each push to a pull request. The same tests take under 2 minutes on a contributor's computer, where `AGENTS.md` already asks to run them before opening the pull request.

## What Changes

- GitHub no longer runs the browser tests on pull requests. The workflow stays, to be started by hand.
- Contributors run `yarn e2e` before opening a pull request that changes an app or a package and after each push that changes one, and write the result and the commit in the pull request.

## Out of scope

- The Code quality check, which still runs on every pull request and is the only one that a merge requires.
- What the tests cover.

## Accessibility

No screen changes. The accessibility checks are part of the browser tests, so they also run only locally.

## Browser tests

None added or changed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `browser-tests`: when the suite runs.

## Impact

- `.github/workflows/e2e.yml`, `.github/pull_request_template.md` and `AGENTS.md`.
- A pull request from someone who didn't run the tests shows no failure. A maintainer runs them locally or starts the workflow on a branch of this repository.
