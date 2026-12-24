# mdconnect

Keep Sony NetMD and Hi-MD MiniDisc devices usable. mdconnect is a port of [Web MiniDisc Pro](https://github.com/asivery/webminidisc) that ships as a **desktop app** (Electron, macOS / Windows / Linux) and a **web app** for Chromium-based browsers, from one TypeScript codebase.

## What it does

With a NetMD device, or a Hi-MD device switched to NetMD mode:

- **Read the disc:** its title, groups and tracks, and the time used and left.
- **Edit it:** rename, move, group and delete tracks, wipe the disc, and export or import the titles as CSV.
- **Play it:** play, pause, stop and skip from the app.
- **Add tracks** from audio files in SP, LP2 or LP4.
- **Record tracks** from the deck's audio output into WAV files.
- **Identify songs** and turn them into track titles, with Shazam, AcoustID or a MusicBrainz search.

The two apps differ in a few points:

|                 | Desktop app              | Web app                                                                           |
| --------------- | ------------------------ | --------------------------------------------------------------------------------- |
| Runs on         | macOS, Windows and Linux | Chromium-based browsers, on computers and Android                                 |
| Shazam          | Yes                      | No, its service refuses web pages; AcoustID and MusicBrainz work                  |
| Recorded tracks | Saved to a folder        | Saved to a folder, or offered as downloads where the browser has no folder access |

Hi-MD mode is not supported yet. Most testing so far was on macOS; [docs/platform-setup.md](docs/platform-setup.md#verified-hardware) lists the devices tried, and [issue #8](https://github.com/ernest0vm/mdconnect/issues/8) what is still to be checked on Windows, Linux and other devices.

[CHANGELOG.md](CHANGELOG.md) lists what each version adds; the app shows it under More → Changelog.

## Download

- **Web app:** offline for now (see [Sponsors](#sponsors)); use the desktop app meanwhile. When it is back, open <https://mdconnect.vercel.app> in Google Chrome, Microsoft Edge, Opera or another Chromium-based browser. Firefox and Safari do not support WebUSB. Deployment is described in [docs/deployment.md](docs/deployment.md). The web app supports NetMD devices, including Hi-MD devices switched to NetMD mode.
- **Desktop app:** get the installer from [GitHub Releases](https://github.com/ernest0vm/mdconnect/releases):

  | Your computer               | File                                                                                        |
  | --------------------------- | ------------------------------------------------------------------------------------------- |
  | Mac with Apple silicon      | `mdconnect-…-mac-arm64.dmg`                                                                 |
  | Mac with an Intel processor | `mdconnect-…-mac-x64.dmg`                                                                   |
  | Windows, 64-bit             | `mdconnect-…-windows-x64.exe`                                                               |
  | Linux, 64-bit               | `mdconnect-…-linux-x86_64.AppImage`, or `mdconnect-…-linux-amd64.deb` for Debian and Ubuntu |

  The installers are unsigned, so macOS and Windows warn before opening them; [docs/platform-setup.md](docs/platform-setup.md) says how to continue. While the page has no release yet, build the installer from source with `yarn package` (see [Getting started](#getting-started)); it is written to `apps/desktop/release/`.

Before connecting a device on Windows or Linux, follow [docs/platform-setup.md](docs/platform-setup.md). It also covers cabling a deck to record or identify its tracks.

## What leaves your computer

Reading, editing, playing and recording stay between the app and the deck. Four outside services are used, each only after you agree to it, and Settings lets you withdraw that:

| Service                   | Used for                                 | What it receives                                |
| ------------------------- | ---------------------------------------- | ----------------------------------------------- |
| `atrac.minidisc.wiki`     | Encoding LP2 and LP4 with Sony's encoder | The audio files you add                         |
| Shazam (desktop app only) | Identifying songs by listening           | A signature of each 12-second excerpt, no audio |
| AcoustID                  | Identifying songs by listening           | A fingerprint and the track's length, no audio  |
| MusicBrainz               | Searching songs by name                  | The text you search for                         |

The built-in encoder works offline and needs none of them.

## Sponsors

mdconnect is a free, open source, non-profit project without ads. It still has costs, and sponsors help pay for:

- **Bringing the web app back:** <https://mdconnect.vercel.app> is offline because the project used up its free Vercel plan (Hobby). It needs hosting with more room.
- **A domain name** of its own.
- **A Claude subscription:** the AI assistant used to develop and maintain the project.

Anything beyond that goes to making the infrastructure sturdier. The desktop app doesn't depend on the web app and keeps working.

You can help through [GitHub Sponsors](https://github.com/sponsors/ernest0vm) or [PayPal](https://paypal.me/ernest0vm). Sponsoring is optional: every feature stays free for everyone.

## Credits and license

mdconnect is derived from Web MiniDisc Pro by asivery. Like it, mdconnect is licensed under the **GNU General Public License v2.0** ([LICENSE](LICENSE)). It also builds on:

- [netmd-js](https://github.com/cybercase/netmd-js) 4.4.1 by Stefano Brilli and Asivery (GPL-2.0): `packages/netmd` is a TypeScript port of part of it.
- [shazam-api](https://www.npmjs.com/package/shazam-api) by asivery (GPL-2.0): the Shazam signatures in `packages/core` are ported from it.
- [atracdenc](https://github.com/dcherednik/atracdenc) by Daniil Cherednik and [libsndfile](https://github.com/libsndfile/libsndfile) (LGPL-2.1): the built-in LP encoder, compiled to WebAssembly.
- [Chromaprint](https://acoustid.org/chromaprint) (LGPL-2.1), through `@unimusic/chromaprint` (MIT): the fingerprints for AcoustID.
- [GlassyUI](https://glassyui.com/) (MIT): the UI components.

mdconnect is an independent open source project. It is not affiliated with, endorsed or sponsored by Sony Corporation. MiniDisc, NetMD and Hi-MD are trademarks of Sony.

## Getting started

Requirements: Node.js 22.22.1+ on the 22 line, 24.x, or 26+ (the intersection of what lint-staged, ESLint, Vitest and Vite support; Node 23 and 25 are not supported), and Yarn 4 through Corepack. `.nvmrc` selects the latest Node 22.

Use a Node version manager such as nvm or fnm (the repo includes `.nvmrc`); it also keeps global npm installs in a user-writable directory. Node 22 and 24 ship Corepack. Node 26 no longer does, so install it first there. With a system-wide Node install this can fail with `EACCES`; see npm's [guide to fixing permissions](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally/).

```bash
npm install -g corepack
```

Then enable it and install:

```bash
corepack enable
```

```bash
yarn install
```

```bash
yarn dev
```

`yarn dev` starts the desktop app with hot reload; `yarn dev:web` starts the web app at <http://localhost:5173>. Without a device, open <http://localhost:5173/?demo> and click Connect device: a demo MZ-NE410 replays a recorded 60-track disc (read-only, development builds only). With `?demo=erasable` you can delete every track, and `?demo=blank` holds a blank, write-protected disc. Before connecting a device on Windows or Linux, follow [docs/platform-setup.md](docs/platform-setup.md).

## Languages

The app speaks English, Spanish (Latin America and Spain), French, Portuguese (Brazil and Portugal), German, Russian, Arabic, Hindi, Chinese (Simplified and Traditional), Japanese and Korean. It starts in the system's or the browser's language, and Settings → Language changes it. All but English were translated automatically; [docs/translations.md](docs/translations.md) says how to correct them.

Text uses the system's fonts. If Chinese, Japanese, Korean, Hindi or Arabic shows as boxes on Linux, install fonts for them, for example `fonts-noto-core` and `fonts-noto-cjk` on Debian and Ubuntu.

## Commands

| Command               | What it does                                                                |
| --------------------- | --------------------------------------------------------------------------- |
| `yarn dev`            | Run the desktop app in development                                          |
| `yarn dev:web`        | Run the web app in development                                              |
| `yarn check`          | Format, lint, type-check, test and validate OpenSpec for the whole repo     |
| `yarn check:affected` | The same, only for what changed relative to `main`                          |
| `yarn e2e`            | Browser and accessibility tests with a demo device                          |
| `yarn package`        | Build an unsigned installer for the current OS into `apps/desktop/release/` |

## Repository layout

```
apps/desktop      Electron shell (main process, preload, renderer entry)
apps/web          Vite web shell, deployed on Vercel
packages/core     Platform-agnostic logic: device table, USB errors, security policy, Shazam signatures
packages/netmd    NetMD protocol: reading, editing, playback and uploads (port of netmd-js)
packages/ui       Design system: GlassyUI components, theme
packages/app      React screens and translations, written against a Platform interface
packages/tsconfig Shared TypeScript configs
packages/repo-policy  Executable repository rules
packages/e2e          Browser tests (Playwright and axe)
docs/             Platform setup, release, deployment and translation guides, app icon proposals
openspec/         Specs and change proposals
```

Contributor rules (TDD, English only, PRs with code review, the 7-day dependency age gate) are in [AGENTS.md](AGENTS.md).
