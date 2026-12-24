## Purpose

How the app keeps keyboard and screen reader users on track as its screens change: where the focus goes, what is announced, how field errors are told, and how menus fit low windows. It holds for the desktop app and the web app.

## ADDED Requirements

### Requirement: Focus after a deletion

When a deletion takes away the control that has the focus, the app SHALL move the focus to the track area. It SHALL NOT move a focus that is on a control that is still there.

#### Scenario: Every track deleted

- **WHEN** the user deletes every track of the disc
- **THEN** the focus is on the track area, which says that the disc is blank

#### Scenario: Selection changed during the deletion

- **WHEN** the user changes the selection in the track list while every track is being deleted
- **THEN** the focus is on the track area once the disc is blank

### Requirement: Reason of an unavailable action on the disc

An action on the disc or its tracks that is unavailable SHALL be described by a reason that is on the screen, also when the disc is blank.

#### Scenario: Blank, write-protected disc

- **WHEN** the disc in the device is blank and write-protected
- **THEN** Rename disc is unavailable and described by the message that says that the disc is write-protected
