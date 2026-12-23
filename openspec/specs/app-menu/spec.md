# app-menu Specification

## Purpose

Defines the menu on the connected screen, the About dialog and how the user ends the session with a device, in the desktop app and the web app.

## Requirements

### Requirement: Menu

When a device is connected, the header SHALL offer a "More" menu with Export titles to CSV, Import titles from CSV, Wipe disc, About, Changelog, Support and FAQ, Source code on GitHub, Donate and Exit. The menu SHALL be operable with the keyboard alone, and an item that is unavailable SHALL say why.

#### Scenario: Open with the keyboard

- **WHEN** the user focuses More, presses Enter and moves with the arrow keys
- **THEN** each available item can be reached and chosen; an unavailable item is skipped and shows why under its name, and Escape closes the menu and returns focus to More

#### Scenario: Focus after a dialog

- **WHEN** the user closes a dialog opened from the menu, such as About
- **THEN** focus returns to More

#### Scenario: Unavailable item

- **WHEN** the disc is write-protected
- **THEN** Wipe disc and Import titles from CSV are unavailable, and the menu says the disc is write-protected

### Requirement: Menu links

Support and FAQ, Source code on GitHub and Donate SHALL open their pages outside the app: in the user's default browser in the desktop app, and in a new tab of the same browser in the web app, so the device session in the app's tab is kept.

#### Scenario: Open a link

- **WHEN** the user chooses Donate in the desktop app
- **THEN** https://paypal.me/ernest0vm opens in the default browser and the app window keeps showing the app

#### Scenario: Open a link on the web

- **WHEN** the user chooses Support and FAQ in the web app
- **THEN** the guide opens in a new tab, and the app's tab keeps its device session

### Requirement: About

About SHALL show the app version and the build commit, or say that it is a development build, state that mdconnect is free software under GPL-2.0 with a link to its source, and credit webminidisc and netmd-js with their authors. It SHALL also state that mdconnect is an independent open source project, not affiliated with, endorsed or sponsored by Sony Corporation, and that MiniDisc, NetMD and Hi-MD are trademarks of Sony.

#### Scenario: About

- **WHEN** the user chooses About
- **THEN** a dialog shows the version, the build commit, the GPL-2.0 notice with the source link, and the credits

#### Scenario: Independent of Sony

- **WHEN** the user chooses About
- **THEN** the dialog says, in the app's language, that mdconnect is not affiliated with, endorsed or sponsored by Sony Corporation and whose trademarks the names are

### Requirement: Exit

Exit SHALL end the NetMD session with the device, as webminidisc's Exit does, and return to the Connect screen. A read, edit or playback command in progress SHALL finish first.

#### Scenario: Exit

- **WHEN** the user chooses Exit while no change is saving
- **THEN** the session with the device ends and the Connect screen is shown

#### Scenario: Exit during an edit

- **WHEN** the user chooses Exit while an edit is being saved
- **THEN** the edit finishes first, then the session ends and the Connect screen is shown
