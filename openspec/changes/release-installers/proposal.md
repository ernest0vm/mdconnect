# Proposal

## Why

There are no published installers: whoever wants the desktop app has to install Node and Yarn and build it. The repository is public, so GitHub can build the installers for the three systems and hand them out from its Releases page, at no cost and without a bandwidth limit.

## What Changes

- **Release workflow:** pushing a version tag such as `v0.1.0` builds the installers on macOS, Windows and Linux and puts them in a **draft** release, which the maintainer reviews and publishes.
- **What a release has:** disk images for Apple silicon and Intel Macs, a Windows installer, an AppImage and a Debian package for Linux, their SHA-256 checksums, and notes taken from that version's section of `CHANGELOG.md`.
- **Guards:** the tag must match the app's version, the version must have its changelog section, and the tagged commit must be in `main`. If a guard or any system's build fails, no release is created.
- **Pull requests that change the packaging** build the installers too, without publishing them, so a broken installer is found before a release.
- **File names:** each installer's name says its version, system and architecture, without spaces.
- **Docs:** where to download, which file to pick, and how the maintainer cuts a release.

### Out of scope

- Signing and notarization. macOS and Windows keep warning about an unknown developer.
- Automatic updates.
- Linux and Windows builds for ARM.
- Publishing to package managers or app stores (Homebrew, winget, Flathub).
- The web app, which Vercel deploys.

## Capabilities

### New Capabilities

- `desktop-releases`: how a version's installers are built, checked and published.

### Modified Capabilities

None. `yarn package` still builds the installers of the computer it runs on.

## Impact

- `.github/workflows/release.yml`: new.
- `apps/desktop/electron-builder.yml`: installer file names.
- `packages/repo-policy`: the version guard, the release notes and the list of installers, with a script that the workflow runs, and rules for the workflows.
- `README.md`, `docs/releasing.md`, `docs/platform-setup.md`, `CLAUDE.md`, `CHANGELOG.md`.
- No new npm dependency. Two more actions by GitHub: `actions/upload-artifact` and `actions/download-artifact`.
