# Changelog

All notable changes to mdconnect are listed here, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/). The desktop and web apps share one version.

## [Unreleased]

### Fixed

- Keyboard: the focus no longer gets lost after Exit, a cancelled device chooser or Clear, nor in Add tracks, Record and Identify when a file is removed, a question appears, or the work starts or ends.
- Screen readers: the app says when a device connects or disconnects, which track is in progress and how an upload, a recording or an identification ended, without reading every percentage.
- Identify says in its dialog why the new titles could not be saved.
- A title that does not fit on the disc is marked as an error in its field.
- The menus scroll when the window is too low to show them whole, and stay readable over the disc view.
- Add tracks: the labels on files that are already encoded or will be skipped are easier to read in the light theme.
- Keyboard: the focus stays in the track area when the selection changes while every track is being deleted.
- A blank disc says why it can't be renamed.
- Identify uses the titles and the search text as they are when you agree to send data, not as they were when it asked.

## [0.1.0] - 2026-12-23

### Added

- Connect a Sony NetMD device, or a Hi-MD device in NetMD mode, from the desktop app or from Chrome, Edge and other Chromium-based browsers.
- Read the disc: its title, groups and tracks, with their full-width titles, recording mode and length, and the time used and left.
- Rename the disc, tracks and groups; create, rename and remove groups; move and delete tracks.
- Play, pause, stop and skip tracks on the device, with the track and position shown as it plays.
- Right-click a track, or press Shift+F10 on it, for Play, Rename, Delete, Move up and Move down.
- Export the titles to a CSV file and import them back, compatible with Web MiniDisc Pro.
- Wipe the disc.
- Add tracks from audio files in SP, LP2 or LP4, encoded by the built-in encoder or, with your consent, by Sony's encoder online.
- Record tracks from the deck's output through the computer's audio input into WAV files, saved to a folder you pick.
- Identify the songs on a disc and turn them into track titles: by listening to the deck with Shazam (desktop app) or AcoustID, or by searching MusicBrainz by name.
- Settings: theme and transparency, full-width title fields on or off, the defaults for adding tracks, and withdrawing consent to the online encoder and the song recognition services.
- See what changed in each version in the Changelog, which opens by itself once after an update.
- The player layout is shown from the start: before a device is connected, the connect card sits where the disc summary goes, with the player and track actions shown unavailable. Settings sits next to More in the same style, and the header shows the MD Connect logo.
- Links to the MiniDisc guide, the source code and donations in the More menu.
- About says that mdconnect is an independent project, not affiliated with Sony.
- Installers for macOS (Apple silicon and Intel), Windows and Linux on GitHub Releases.
- An icon of its own, a MiniDisc in its cartridge, for the desktop app and the browser tab.
- The app in fourteen languages: English, Spanish (Latin America and Spain), French, Portuguese (Brazil and Portugal), German, Russian, Arabic, Hindi, Chinese (Simplified and Traditional), Japanese and Korean. It starts in your system's or browser's language, and Settings → Language changes it. The translations are automatic for now, with a link to send corrections.
