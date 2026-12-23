# Spec Delta

## MODIFIED Requirements

### Requirement: Settings dialog

Every screen, in the desktop app and in the web app, SHALL offer a Settings control that opens a dialog with five sections: Language, Appearance, Titles, Uploads and Song recognition. A change SHALL apply immediately and be remembered, with no Save button. The dialog SHALL be operable with the keyboard alone and SHALL return focus to the Settings control when it closes.

#### Scenario: Open from the Connect screen

- **WHEN** no device is connected and the user chooses Settings
- **THEN** the dialog opens with the Language, Appearance, Titles, Uploads and Song recognition sections

#### Scenario: Keyboard only

- **WHEN** the user focuses Settings with Tab, presses Enter, changes a choice with the keyboard and presses Escape
- **THEN** the choice applies, the dialog closes, and focus returns to Settings
