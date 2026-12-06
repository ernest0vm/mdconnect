# Spec Delta

## MODIFIED Requirements

### Requirement: Connected layout

When a device is connected, the app SHALL use the whole window. It SHALL show a header with the device name, its USB ID, Connect another device and the Appearance control. Below the header it SHALL show a disc summary and a track area. The GPL source footer SHALL stay visible at the bottom of the window.

#### Scenario: Device connected

- **WHEN** a NetMD device connects and its disc is read
- **THEN** the header shows the device name and USB ID, and the disc summary and track area fill the window below it

#### Scenario: Before connecting

- **WHEN** no device is connected
- **THEN** the same whole-window layout is shown, with the connect card in place of the disc summary (see "Layout before connecting")

### Requirement: Wide windows

At 1024 CSS pixels wide and above, the app's whole-window layout, with or without a device connected, SHALL show two columns: the disc summary (or the connect card) on the left and the track area on the right, using the full width of the window.

#### Scenario: Desktop window

- **WHEN** the window is 1200 pixels wide with a disc shown
- **THEN** the disc summary is in a left column and the track area fills the rest of the width

#### Scenario: Desktop window before connecting

- **WHEN** the window is 1200 pixels wide and no device is connected
- **THEN** the connect card is in the left column and the track area fills the rest of the width

### Requirement: Narrow windows

Below 1024 CSS pixels the whole-window layout, with or without a device connected, SHALL show one column, with the disc summary (or the connect card) above the track area. Below 640 pixels the toolbar SHALL wrap onto several lines, and each track row SHALL show the recording mode under the title. Down to 320 pixels wide, the page SHALL NOT scroll horizontally and every action SHALL stay reachable.

#### Scenario: Tablet width

- **WHEN** the window is 800 pixels wide
- **THEN** the disc summary is above a full-width track area

#### Scenario: Phone width

- **WHEN** the web app is shown 375 pixels wide
- **THEN** there is no horizontal scrolling, the toolbar wraps, and each row shows the number, title, mode and duration

#### Scenario: Phone width before connecting

- **WHEN** the web app is shown 320 pixels wide and no device is connected
- **THEN** the connect card is above the track area, there is no horizontal scrolling, and Connect device is reachable

## ADDED Requirements

### Requirement: Header logo

The header SHALL start with the MD Connect logo, the NetMD-style wordmark in its frame, in place of the app name as text, before and after a device is connected. It SHALL take the header's text colour, dark on the light theme and light on the dark theme, and SHALL be named "MD Connect" for assistive technology.

#### Scenario: Light and dark themes

- **WHEN** the user switches Appearance from Light to Dark
- **THEN** the logo turns from dark to light with the header's text

#### Scenario: Assistive technology

- **WHEN** a screen reader reads the page heading
- **THEN** it says "MD Connect"

### Requirement: Layout before connecting

With no device connected, the header SHALL show the MD Connect logo and Settings. The disc summary's place SHALL hold the connect card. The player controls SHALL be shown unavailable, saying "Connect a device to play.", and the track toolbar SHALL be shown unavailable, saying "Connect a device to see and edit its tracks.", which the track area SHALL also show where the tracks would be. No More menu SHALL be shown.

#### Scenario: First open

- **WHEN** the app opens with no device connected
- **THEN** the header shows the MD Connect logo and Settings, the connect card is where the disc summary goes, and the track area says "Connect a device to see and edit its tracks."

#### Scenario: Controls before connecting

- **WHEN** no device is connected and the user focuses Play
- **THEN** Play is unavailable and its description says "Connect a device to play."

#### Scenario: After connecting

- **WHEN** the user connects a device from the card
- **THEN** the card gives way to the disc summary, the header gains the device name, USB ID, Connect another device and More, and focus moves to Connect another device if the card's Connect device still had focus when the device appeared; focus the user moved elsewhere stays there
