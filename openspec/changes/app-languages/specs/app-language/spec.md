# Spec Delta

## Purpose

Defines the languages mdconnect speaks: how it picks one, how the user changes it, what is translated and what is left as it is, how right-to-left languages are laid out, and how translations nobody has reviewed yet are labelled.

## ADDED Requirements

### Requirement: Supported languages

The desktop app and the web app SHALL offer English, Spanish (Latin America), Spanish (Spain), French, Portuguese (Brazil), Portuguese (Portugal), Chinese (Simplified), Chinese (Traditional), Korean, Japanese, German, Russian, Hindi and Arabic. Text quoted in the other specs is the English text.

#### Scenario: Every language offered

- **WHEN** the user opens the list of languages in Settings
- **THEN** it offers the fourteen languages, each written in its own language, such as "日本語" and "Deutsch"

### Requirement: Language at start

Until the user picks a language, the app SHALL use the first supported match in the languages set in the operating system (desktop app) or in the browser (web app), in their order of preference, and English when none matches.

#### Scenario: Supported language

- **WHEN** the app opens for the first time on a system set to German
- **THEN** it is shown in German, with no English text shown first

#### Scenario: Second preference

- **WHEN** the browser prefers Catalan, then Spanish (Spain)
- **THEN** the app is shown in Spanish (Spain)

#### Scenario: No supported language

- **WHEN** the system is set only to Norwegian
- **THEN** the app is shown in English

### Requirement: Regional variants

For Spanish, Portuguese and Chinese, the app SHALL use the variant closest to the preferred region or script. Spanish SHALL be the Spain variant for Spain or no region, and the Latin America variant elsewhere. Portuguese SHALL be the Brazil variant for Brazil or no region, and the Portugal variant elsewhere. Chinese SHALL follow the script the region uses.

#### Scenario: Spanish in Mexico

- **WHEN** the system language is Spanish (Mexico)
- **THEN** the app is shown in Spanish (Latin America)

#### Scenario: Chinese in Hong Kong

- **WHEN** the system language is Chinese (Hong Kong)
- **THEN** the app is shown in Chinese (Traditional)

#### Scenario: Portuguese in Angola

- **WHEN** the system language is Portuguese (Angola)
- **THEN** the app is shown in Portuguese (Portugal)

### Requirement: Language choice

Settings SHALL let the user follow the system, saying which language that gives, or pick a supported language. The choice SHALL apply at once to everything on screen, be remembered, and reach other tabs of the web app. In any language but English, the section's title SHALL also say "Language".

#### Scenario: Pick a language

- **WHEN** the user picks "Français" in Settings
- **THEN** the dialog and the screen behind it change to French at once, and the app opens in French the next time

#### Scenario: Back to the system

- **WHEN** the user had picked French and chooses to follow the system, which is set to German
- **THEN** the app changes to German

#### Scenario: Find the way back

- **WHEN** the app is shown in Korean and someone who does not read Korean opens Settings
- **THEN** the first section's title includes the word "Language"

### Requirement: Work in progress continues

Changing the language SHALL NOT stop or restart anything in progress, close a dialog, or lose what the user has typed or selected. Messages already on screen SHALL change too.

#### Scenario: Error on screen

- **WHEN** "Change not saved" is shown in English and the user changes the language to Japanese
- **THEN** the message is shown in Japanese

#### Scenario: Selection kept

- **WHEN** tracks 2 and 5 are selected and the user changes the language
- **THEN** the disc is not read again, and tracks 2 and 5 are still selected

### Requirement: Language that cannot be loaded

When a language's text cannot be loaded, the app SHALL keep the language it is showing, or use English at start, and SHALL say so in Settings.

#### Scenario: Offline web app

- **WHEN** the web app has lost its connection and the user picks a language not loaded yet
- **THEN** the app stays in the current language, and Settings says the language could not be loaded and to try again

### Requirement: What is translated

Everything the app itself says SHALL be in the chosen language, on every screen including the unsupported-browser page: text, names and descriptions for assistive technology, the title of the desktop folder dialog, and the reason macOS shows when asking for the microphone, which follows the system language.

#### Scenario: Screen reader

- **WHEN** the app is in French and a screen reader reaches the Play button
- **THEN** its name and the reason it is unavailable are in French, and the page declares French as its language

#### Scenario: Folder dialog

- **WHEN** the desktop app is in Spanish and the user starts a recording
- **THEN** the title of the dialog that asks for a folder is in Spanish

### Requirement: What stays as it is

The app SHALL NOT translate titles and names from the disc, the device or files; names of products, services and formats such as NetMD, Shazam and LP2; the changelog; the CSV files it writes; or the file names it gives recordings. The language SHALL NOT change what is written to a disc.

#### Scenario: Export in another language

- **WHEN** the app is in Japanese and the user exports the titles to CSV
- **THEN** the file is the same as the one exported in English

#### Scenario: Untitled recording

- **WHEN** the app is in Spanish and an untitled track 7 is recorded
- **THEN** the file is named `07 Track 07.wav`

### Requirement: Counts and lists

Sentences with a count SHALL use the plural form the language needs for that number, and lists SHALL be joined the way the language does. Track lengths SHALL keep the `m:ss` form with the digits 0 to 9 in every language.

#### Scenario: Russian counts

- **WHEN** the app is in Russian and 1, 3 or 5 tracks are selected
- **THEN** each count uses its own form of the word: "1 дорожка", "3 дорожки", "5 дорожек"

#### Scenario: Arabic counts

- **WHEN** the app is in Arabic and 2 or 11 tracks are selected
- **THEN** each count uses the dual or the plural form that Arabic uses for it

### Requirement: Right-to-left layout

In Arabic the layout SHALL run from right to left, including the columns, the tables, the menus and the keys that move through them. Titles, names and track lengths SHALL each keep their own direction inside Arabic text. The player's controls SHALL NOT be mirrored, neither their icons nor their order.

#### Scenario: Arabic layout

- **WHEN** the app is in Arabic in a window 1200 pixels wide
- **THEN** the disc summary is on the right and the track area on the left, and the Play triangle still points right

#### Scenario: Latin title in Arabic text

- **WHEN** the app is in Arabic and a message names the track "Dawn (Live)"
- **THEN** the title reads "Dawn (Live)", with its parentheses in place

### Requirement: Room for longer text

In every language, down to 320 pixels wide, the page SHALL NOT scroll horizontally, none of the app's own text SHALL be cut off or overlap, and every action SHALL stay reachable. Titles and names from a disc, a device or a file may be shortened with an ellipsis.

#### Scenario: German on a phone

- **WHEN** the web app is in German, 320 pixels wide, with a disc shown
- **THEN** the page does not scroll horizontally, and the toolbar and the header wrap instead of cutting their labels

### Requirement: Unreviewed translations

Until a speaker has reviewed a language, Settings SHALL say, in that language, that it was translated automatically and SHALL link to where corrections can be sent. It SHALL NOT say so for English or for a reviewed language.

#### Scenario: Unreviewed language

- **WHEN** the app is in Hindi and nobody has reviewed that translation
- **THEN** the Language section says in Hindi that the translation is automatic and links to the issue for corrections

#### Scenario: English

- **WHEN** the app is in English
- **THEN** no such notice is shown
