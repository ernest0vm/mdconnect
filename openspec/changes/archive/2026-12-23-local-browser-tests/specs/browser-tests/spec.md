# browser-tests Delta

## MODIFIED Requirements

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
