# accessibility Specification

## Purpose

How the app keeps keyboard and screen reader users on track as its screens change: where the focus goes, what is announced, how field errors are told, and how menus fit low windows. It holds for the desktop app and the web app.

## ADDED Requirements

### Requirement: The focus follows the task

When the control that has the focus goes away or becomes unavailable, the app SHALL leave the focus on what took its place or on the control that started the task, and never on the page or on a dialog as a whole. The start of an upload or a recording SHALL NOT put the focus on the control that stops it.

#### Scenario: Exit

- **WHEN** the user chooses Exit in the More menu with the keyboard
- **THEN** the focus is on Connect device

#### Scenario: Chooser cancelled

- **WHEN** the user presses Connect device and closes the device chooser without choosing
- **THEN** the focus is still on Connect device

#### Scenario: File removed

- **WHEN** the user removes the second of three files in Add tracks
- **THEN** the focus is on the button that removes the file now in second place

#### Scenario: Question before sending data

- **WHEN** the app asks whether it may send data to a service, and the user declines
- **THEN** the focus goes to the question when it appears, and back to the control that asked once it is answered

#### Scenario: Upload

- **WHEN** an upload ends and the user closes its summary
- **THEN** the focus is on Done when it ends, and on Add tracks once the summary closes

### Requirement: Results and progress are announced

The app SHALL announce, without moving the focus to them, that a device connected or disconnected, the track being worked on, and the outcome of an upload, a recording, a search, a listen and a change to the disc. What is announced while a dialog is open SHALL be inside that dialog. Percentages that change continuously SHALL be shown and SHALL NOT be announced as they change.

#### Scenario: Device connected

- **WHEN** a device connects
- **THEN** its name is announced as connected

#### Scenario: Upload progress

- **WHEN** an upload goes from the first track to the second
- **THEN** the second track's position and title are announced, and the percentages are not

#### Scenario: New titles refused

- **WHEN** the device refuses the titles applied from Identify
- **THEN** the dialog stays open and says that the change was not saved, and why

#### Scenario: Search without results

- **WHEN** a search by name finds nothing
- **THEN** that is announced, and the focus stays on the search

### Requirement: Field errors

An error about what was typed SHALL be tied to its field, which SHALL be marked as invalid, and SHALL say how to fix it.

#### Scenario: Title too long

- **WHEN** the user types a title that does not fit on the disc
- **THEN** the title's field is invalid and described by a message that asks to shorten it

### Requirement: Menus in low windows

Every item of a menu SHALL be reachable by scrolling when the window is too low to show the whole menu, down to 360 px high.

#### Scenario: Half the height

- **WHEN** the More menu is open in a window of 640 by 360 px and the user moves to Exit with the arrow keys
- **THEN** Exit is in view
