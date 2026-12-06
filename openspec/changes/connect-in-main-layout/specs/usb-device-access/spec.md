# Spec Delta

## MODIFIED Requirements

### Requirement: Connect screen

Both apps SHALL show the same Connect screen: the main layout with a connect card, titled "Connect your MiniDisc", in place of the disc summary, offering Connect device. While a device is known but not yet shown, the card SHALL show its name and its vendor and product IDs in hexadecimal. After a failure it SHALL show a readable message for the failure kind instead of a raw error.

#### Scenario: Connected

- **WHEN** the user connects a Sony MZ-N510/N610 (vendor `0x054c`, product `0x00c9`)
- **THEN** the screen shows "Sony MZ-N510/N610" and `054c:00c9`

#### Scenario: Failure message

- **WHEN** a request fails as "no device found" in the desktop app
- **THEN** the screen explains that no supported MiniDisc device was found and suggests checking the cable and that the device is in NetMD or Hi-MD mode
- **AND** the web app shows its own message instead (see "Hi-MD mode is not supported on the web yet")

#### Scenario: Card in the main layout

- **WHEN** no device is connected
- **THEN** the connect card with Connect device is where the disc summary goes, not in a centered card on an empty page
