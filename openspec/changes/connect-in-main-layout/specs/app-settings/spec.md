# Spec Delta

## MODIFIED Requirements

### Requirement: Settings location

The Settings control SHALL be at the end of the header on the disc screen and on the Connect screen, next to the header's other buttons and in the same style, and next to the footer on the unsupported-browser page, which has no header.

#### Scenario: Disc screen

- **WHEN** a device is connected and its disc is shown
- **THEN** Settings is in the header, right after More and in the same style

#### Scenario: Connect screen

- **WHEN** no device is connected
- **THEN** Settings is at the end of the header, in the same style as the buttons beside it on the disc screen
