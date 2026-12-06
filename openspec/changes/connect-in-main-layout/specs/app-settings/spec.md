# Spec Delta

## MODIFIED Requirements

### Requirement: Settings location

The Settings control SHALL be in the header on the disc screen and on the Connect screen, and next to the footer on the unsupported-browser page, which has no header.

#### Scenario: Disc screen

- **WHEN** a device is connected and its disc is shown
- **THEN** Settings is in the header, next to More

#### Scenario: Connect screen

- **WHEN** no device is connected
- **THEN** Settings is in the header, next to "mdconnect"
