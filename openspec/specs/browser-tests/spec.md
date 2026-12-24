# browser-tests Specification

## Purpose

Defines the automatic tests of the web app in a real browser: what they cover, how they check accessibility and contrast, and when they run.

## Requirements

### Requirement: Browser suite

`yarn e2e` SHALL test the web app in Chromium with the demo device, without a MiniDisc device, an account or a call to another company's service. The suite SHALL find elements by role, label or accessible name, and SHALL NOT retry a failed test.

#### Scenario: No device at hand

- **WHEN** a contributor runs `yarn e2e` on a computer without a MiniDisc device
- **THEN** the suite connects to the demo device and runs every test

#### Scenario: Outside services

- **WHEN** a tested screen would call another company's service
- **THEN** the suite answers the call itself, and a call it doesn't expect fails the test

### Requirement: Accessibility of the tested screens

The suite SHALL check each screen and dialog it opens, in the light and dark themes, against the WCAG 2.2 A and AA rules that a machine can decide. Text over the translucent surfaces SHALL be measured on the drawn background: at least 4.5:1, or 3:1 for large text.

#### Scenario: Control without a name

- **WHEN** a change leaves a button without an accessible name on a tested screen
- **THEN** the suite fails and shows the rule and the element

#### Scenario: Faint text over glass

- **WHEN** a change draws text at less than 4.5:1 against the background behind it
- **THEN** the suite fails and shows the text and its contrast

### Requirement: Production build

The suite SHALL open the production build of the web app with the headers Vercel sends, and SHALL check that it starts without errors and leaves the demo device out.

#### Scenario: Demo in production

- **WHEN** the production build is opened with `?demo`
- **THEN** it does not offer the demo device

#### Scenario: Blocked by the content policy

- **WHEN** a change makes the app load something that the Content Security Policy blocks
- **THEN** the suite fails

### Requirement: When the suite runs

Contributors SHALL run the suite on their own computer before opening a pull request that changes an app or a package in more than its Markdown files, and again after each push that does. GitHub SHALL run it only when someone starts it by hand, and SHALL keep the report of a failed run.

#### Scenario: Pull request

- **WHEN** a pull request is opened or gets a new commit
- **THEN** GitHub does not run the suite

#### Scenario: Documentation only

- **WHEN** a pull request changes only Markdown files
- **THEN** the suite does not need to run

#### Scenario: Started by hand

- **WHEN** a maintainer starts the workflow on a branch
- **THEN** GitHub runs the suite on that branch

#### Scenario: Failed run

- **WHEN** a test fails on GitHub
- **THEN** its report, with the trace and the screenshot, can be downloaded from the run
