# desktop-shell

## ADDED Requirements

### Requirement: App icon

The installed app and its installers SHALL show mdconnect's own icon, never Electron's default one. The icon SHALL be provided in every size each OS uses, and at 32 pixels and less it SHALL be a simpler drawing without fine lines.

#### Scenario: macOS

- **WHEN** the packaged app is on disk or running on macOS
- **THEN** Finder and the Dock show the mdconnect icon

#### Scenario: Windows

- **WHEN** the app is installed and running on Windows
- **THEN** the installer, the Start menu, the taskbar and the window's title bar show the mdconnect icon

#### Scenario: Linux

- **WHEN** the app runs on Linux from the Debian package or the AppImage
- **THEN** its window shows the mdconnect icon where the desktop environment shows window icons
