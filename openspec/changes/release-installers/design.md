# Design

## Context

`yarn package` builds unsigned installers with electron-builder for the system it runs on. The only workflow checks the code. The app's version is the same in both apps and is the newest version in `CHANGELOG.md`; a repo-policy test keeps it so.

## Goals / Non-Goals

**Goals:**

- A release takes the maintainer one tag and one click.
- Nothing half-built or mislabelled is ever public.
- Packaging problems show in the pull request that causes them.

**Non-Goals:**

- Signing. It needs paid certificates and secrets in the repository; it is a later change.

## Decisions

- **A tag starts it.** The tag is what the release points at, and only accounts with write access can push one. Releasing on every merge would publish versions nobody decided on.
- **The release is a draft.** The installers are unsigned and are not opened by CI, so a person tries them before the public can. The draft also keeps the first real run of the publishing step private.
- **GitHub Releases, not Actions artifacts.** Release files have no expiry or bandwidth limit. Artifacts are only used to pass files between jobs and to try a pull request's installers, and are deleted after 7 days.
- **Pull requests build too, only when packaging changes.** A workflow that is not in `main` cannot be started by hand, so this is also how this change is tried. It is limited by path because the three builds take minutes.
- **Three kinds of job, one with write access:**
  1. `prepare` checks the guards and writes the notes;
  2. `build` runs once on each system, with `yarn package`;
  3. `publish` runs only for tags, and is the only job that can write. It doesn't check out or run any code of the project or its dependencies: it hashes the files and calls `gh`, which GitHub's runners include.
- **The guards and notes are TypeScript with tests**, in `packages/repo-policy` next to the version rule. Node 22 runs the file as it is, so no install is needed. The same code lists the installers each system must produce, and each build fails when one is missing.
- **Both Mac architectures come from one runner.** electron-builder downloads the Electron of each one. A universal image would double the download for everyone.
- **`--publish never`** keeps electron-builder from uploading by itself when it sees a tag.
- **No dependency cache in this workflow**, so that a release is built only from the lockfile.

### Platforms

| System  | Runner           | Files                                 |
| ------- | ---------------- | ------------------------------------- |
| macOS   | `macos-latest`   | `.dmg` for `arm64` and for `x64`      |
| Windows | `windows-latest` | `.exe` installer for `x64`            |
| Linux   | `ubuntu-latest`  | `.AppImage` and `.deb` for 64-bit PCs |

The web app is not affected.

## Risks / Trade-offs

- [The publishing step runs for the first time with a real tag] → it creates a draft. If it fails, delete the draft and run the job again.
- [Unsigned installers get warnings, and look like malware to some people] → the notes and the setup guide say so and how to open them; the checksums let a user compare the file.
- [An installer builds but does not open] → opening each one is a manual step before publishing, listed in `docs/releasing.md`.
