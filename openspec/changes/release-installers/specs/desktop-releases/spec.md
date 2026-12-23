# desktop-releases

## ADDED Requirements

### Requirement: Release from a version tag

Pushing a tag named `v` plus a version SHALL build the desktop installers for macOS, Windows and Linux and create a draft GitHub release for that tag with all of them. The release SHALL stay a draft until the maintainer publishes it.

#### Scenario: Version tag

- **WHEN** the maintainer pushes `v0.1.0` on a commit of `main` whose version is 0.1.0
- **THEN** a draft release for `v0.1.0` has a disk image for Apple silicon, one for Intel, a Windows installer, an AppImage and a Debian package

#### Scenario: One system fails

- **WHEN** the installers of one system cannot be built
- **THEN** no release is created

### Requirement: Release guards

A release SHALL only be created when the tag matches the version of the desktop app, `CHANGELOG.md` has a section with changes for that version, and the tagged commit is in `main`.

#### Scenario: Tag that is not the app's version

- **WHEN** `v0.2.0` is pushed on a commit whose version is 0.1.0
- **THEN** the workflow fails, naming both versions, and creates no release

#### Scenario: Version without changes listed

- **WHEN** the tag's version has no section in `CHANGELOG.md`, or an empty one
- **THEN** the workflow fails and creates no release

#### Scenario: Commit outside main

- **WHEN** a version tag is pushed on a commit that is not in `main`
- **THEN** the workflow fails and creates no release

### Requirement: Release notes and checksums

The release's notes SHALL list what changed in that version, as `CHANGELOG.md` says it, which file to download for each system, and that the installers are unsigned, with a link to the setup guide. The release SHALL include the SHA-256 checksum of every installer.

#### Scenario: Read the notes

- **WHEN** a user opens a release
- **THEN** the notes name the file for each system and list that version's changes, and no other version's

#### Scenario: Check a download

- **WHEN** a user runs `shasum -a 256 --check --ignore-missing SHA256SUMS.txt` next to a downloaded installer
- **THEN** the installer is reported as correct

### Requirement: Installer names

Each installer's file name SHALL say the app, its version, the system and the architecture, without spaces.

#### Scenario: Tell the files apart

- **WHEN** a user looks at the files of a release
- **THEN** the two macOS images differ in `arm64` and `x64`, and no name has a space

### Requirement: Installers built before a release

A pull request that changes the release workflow or the desktop packaging SHALL build the installers of the three systems without creating a release. The jobs that run the project's code SHALL NOT have permission to write to the repository.

#### Scenario: Packaging change

- **WHEN** a pull request changes `electron-builder.yml`
- **THEN** the installers are built on the three systems and can be downloaded from the run, and no release is created

#### Scenario: Pull request from a fork

- **WHEN** the workflow runs for a pull request from a fork
- **THEN** none of its jobs can write to the repository or create a release
