# Proposal

## Why

mdconnect speaks only English. MiniDisc was most popular in Japan and has users across Europe, Latin America and Asia, and the app asks people to follow cabling steps, read warnings before erasing a disc and give consent. They should be able to do that in their own language.

## What Changes

- **Eleven languages, fourteen choices:** English, Spanish (Latin America and Spain), French, Portuguese (Brazil and Portugal), Chinese (Simplified and Traditional), Korean, Japanese, German, Russian, Hindi and Arabic.
- **The app starts in the user's language:** it follows the languages set in the operating system or the browser, and uses English when none of them is supported.
- **Language in Settings:** a new first section lets the user keep following the system or pick a language, each listed by its own name. The change applies at once, without interrupting a recording, an upload or an identification.
- **Everything the app says is translated:** screens, dialogs, reasons why a control is unavailable, warnings, errors, the text screen readers hear, the desktop folder dialog's title, and the reason macOS shows when it asks for the microphone.
- **Arabic is laid out from right to left**, menus and dialogs included.
- **Machine translations are labelled:** the translations are drafted by AI. Until a speaker has reviewed a language, Settings says so and links to a GitHub issue for corrections.

### Out of scope

- Translating the user's own data: disc, group and track titles, file names and device names.
- The changelog and What's new, the README and the MiniDisc guide, which stay in English.
- The files the app writes: the CSV format, shared with webminidisc, and the `NN Track NN.wav` name of an untitled recording.
- Messages in the developer console.
- Regional variants beyond the fourteen, and a translation platform such as Weblate.

## Capabilities

### New Capabilities

- `app-language`: which languages the app speaks, how it picks one, what is and is not translated, right-to-left layout, and how unreviewed translations are labelled.

### Modified Capabilities

- `app-settings`: the Settings dialog gains Language as its first section.

## Impact

- **`packages/app`:**
  - a new `features/language`: the message catalogs, language matching, the stored choice and a React context;
  - about 50 files whose text moves into the English catalog. The view functions that build sentences take the messages as a parameter;
  - layout classes that name left or right become start and end.
- **`packages/ui`:** the same class change, and the direction handed to the Radix menus.
- **`apps/desktop`:** the preload gives the page the system's preferred languages, the folder dialog takes its title from the page, and the macOS package carries a translated microphone reason.
- **`packages/repo-policy`:** a test that fails when a component has text outside the catalogs.
- **`CLAUDE.md`:** the English-only rule gains an exception for the catalogs, and says that new text needs every language.
- **Dependency:** `@radix-ui/react-direction`, which is already installed as a dependency of the Radix menus, becomes a direct one. There is no translation library; the design explains why.
- **Delivery:** at least two pull requests, each of at most 100 files so CodeRabbit can review it whole (its limit is 150). The first moves the text into the catalog and changes nothing the user sees. The rest add the languages.
