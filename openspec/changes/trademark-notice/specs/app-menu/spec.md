## MODIFIED Requirements

### Requirement: About

About SHALL show the app version and the build commit, or say that it is a development build, state that mdconnect is free software under GPL-2.0 with a link to its source, and credit webminidisc and netmd-js with their authors. It SHALL also state that mdconnect is an independent open source project, not affiliated with, endorsed or sponsored by Sony Corporation, and that MiniDisc, NetMD and Hi-MD are trademarks of Sony.

#### Scenario: About

- **WHEN** the user chooses About
- **THEN** a dialog shows the version, the build commit, the GPL-2.0 notice with the source link, and the credits

#### Scenario: Independent of Sony

- **WHEN** the user chooses About
- **THEN** the dialog says, in the app's language, that mdconnect is not affiliated with, endorsed or sponsored by Sony Corporation and whose trademarks the names are
