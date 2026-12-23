# Design

## Context

- **Where the text is:** about 550 user-facing strings (some 3,000 words) in about 50 files of `packages/app`. A syntax-tree count on 2026-12-23 found them in three places:
  - text and labels inside components;
  - view functions that return sentences, such as `editBlocker`, `summaryLines`, `guidanceFor` and `inputProblem`;
  - constants evaluated when a module loads, such as `TRACK_ACTIONS`, `MODE_LABELS` and `RECORDING_IN_PROGRESS`.
- **How sentences are built:** several are assembled from pieces (`Record {count === 1 ? 'track' : …}`, `minute${minutes === 1 ? '' : 's'}`). Word order and plural forms differ between languages, so these cannot be translated piece by piece.
- **Text kept in state:** `DiscPanel` (`editState.message`, `importError`, `controlError`), `useLiveInput` (`problem`), `useUploadFlow` (`refusal`) and `IdentifyDialog` (`notice`) store finished English sentences.
- **Tests:** about 108 assertions in 20 test files check English text returned by view functions.
- **Direction:** about 25 Tailwind classes name left or right. The Radix menus read the direction from a context, not from the page (`useDirection` in `@radix-ui/react-menu`).
- **System language on the desktop:** the page's `navigator.languages` follows Electron's own locale. On macOS that depends on the languages the bundle declares, and the packaged app declares only English ones.
- **Settings:** `song-recognition`, not archived yet, already changes "Settings dialog" to four sections. This change's delta starts from that version.

## Goals / Non-Goals

**Goals:**

- A missing or mismatched translation fails the type check, not the user.
- Switching language re-renders and nothing else: no remount, no lost state.
- View functions stay pure, and their tests keep checking the English text.

**Non-Goals:**

- A translation workflow for non-programmers. Corrections come through an issue.
- Translating at build time, or a separate build for each language.

## Decisions

### 1. Typed catalogs in TypeScript, with no translation library

Each language is one module in `features/language/messages/`. `en.ts` is the source, and its type is the contract:

```ts
export const en = {
  tracks: {
    count: (n: number) => plural(n, { one: `${n} track`, other: `${n} tracks` }),
    recordTitle: (n: number) => plural(n, { one: 'Record track', other: `Record ${n} tracks` }),
  },
};
export type Messages = typeof en;
```

- **Completeness:** every other catalog is declared `Messages`. A missing key, an extra key or a parameter of another type does not compile.
- **Whole sentences:** a message is a complete sentence with its parameters. A sentence with a link or emphasis inside is a function that takes a renderer for that part and returns nodes.
- **Plurals:** `plural` is bound to the catalog's locale and uses `Intl.PluralRules`. `other` is required by the type. A test runs each locale's rules over 0 to 1,000 and fails when a catalog lacks a form its language uses.
- **Lists:** `Intl.ListFormat`.

Spanish (Spain) is the Latin America catalog with its differences on top. Portuguese (Portugal) and both Chinese catalogs are complete, since they differ throughout.

Alternatives considered:

| Option                  | Why not                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `react-i18next`         | Adds two runtime packages. Keys and parameters are strings checked by generated types, and plurals are separate keys per form. |
| `react-intl` (FormatJS) | Adds an ICU parser at run time, or a compile step to remove it. A wrong parameter is found when the message is shown.          |
| Lingui                  | Needs a compiler plugin in both Vite builds and in the tests.                                                                  |

All three pay off with translators working in JSON or PO files. Here the catalogs change with the code, in the same pull request.

### 2. View functions take the messages; state keeps the cause

- **Render-time text:** a view function takes `Messages` as its last parameter (`editBlocker(state, m)`), and label maps move into the catalogs. Components get `m` from `useMessages()`. Tests pass `en`, so their assertions stay as they are.
- **Text kept in state:** the state stores a `Text`, a function from `Messages` to a sentence, or the cause itself when there is one, such as `outcome.reason`. It is resolved while rendering, so a message on screen changes with the language.
- **Errors:** an error's own `message` is never shown. The code that shows an error picks the text from its class or kind.

### 3. Choosing and loading a language

- **Tags** (BCP 47, built from ISO 639 languages, ISO 3166 regions and, for Latin America, the UN M49 code 419): `en`, `es-419`, `es-ES`, `fr`, `pt-BR`, `pt-PT`, `zh-Hans`, `zh-Hant`, `ko`, `ja`, `de`, `ru`, `hi`, `ar`.
- **Matching:** `matchLanguage(preferred)` is a pure function that goes through the preferences in order. `Intl.Locale(tag).maximize()` gives the script for Chinese and the region for Spanish and Portuguese, following the spec's rules.
- **Preferences:** `Platform` gains `languages`:
  - on the web, `navigator.languages`;
  - on the desktop, Electron's `app.getPreferredSystemLanguages()`, read by the preload before the page renders, as the appearance is.
- **Stored choice:** `system` or a tag, under `mdconnect.language`, with the same store and cross-tab pattern as the other preferences.
- **Loading:** English is in the main bundle. The others are separate chunks behind a dynamic `import()`, served from the app's own origin, so the Content Security Policy does not change and the desktop app needs no network.
- **At start:** `LanguageProvider` renders the app once the chosen catalog has loaded, or in English when it fails. The page is blank for that moment rather than flashing English.
- **On a change:** the current language stays until the new catalog has loaded, then the context value changes. The provider keeps its place in the tree, so nothing below it remounts.

The unsupported-browser page has no `Platform`, so it gives the provider `navigator.languages` directly. It runs in Firefox and Safari, so matching and loading use only APIs those browsers have.

The provider also sets `lang` and `dir` on `<html>`. `lang` makes the browser choose the right Chinese or Japanese forms for the characters both use.

### 4. Right to left

- Classes that name left or right become logical ones (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`, `end-4`).
- `packages/ui` wraps the app in Radix's `DirectionProvider`, so the arrow keys and the submenu side follow the language.
- **Player controls** are not mirrored, neither the icons nor their order: they show the direction of the tape, not of reading.
- **Data inside text:** in components, titles and names go in `<bdi>`, and lengths in an element with `dir="ltr"`. Inside the Arabic sentences, parameters are wrapped in Unicode isolates (U+2068 and U+2069). A test fails when an Arabic message leaves a text parameter bare.

### 5. Text the main process shows

- **Folder dialog:** `chooseFolder` takes the title from the page. The main process accepts only a string of at most 200 characters, and only from the app's origin as today. Sending the sentence keeps the catalogs out of the main process.
- **Microphone reason:** macOS reads it from the bundle. The package carries an `InfoPlist.strings` file for each language in `Contents/Resources/<language>.lproj`. The folders take the names Electron gives its own (`pt_BR`, `zh_CN`): with a second folder such as `pt-BR`, macOS reads Electron's and finds no reason. The English text in `Info.plist` stays as the fallback. A test checks that every language has one. Whether macOS picks it up can only be seen in the packaged app, so that is a manual check. If it does not work, the text stays in English and the spec is changed to say so.
- Windows and Linux have no such text.

### 6. Unreviewed translations

Each language has a `reviewed` flag beside its tag. English starts as reviewed, and the other thirteen do not. Settings shows the notice and the link while it is false. When a speaker approves a language, a pull request sets its flag.

### 7. Keeping new text in the catalogs

- **`repo-policy` test:** it reads the components of `packages/app` with the TypeScript parser. It fails on text between tags and on literal `aria-label`, `label`, `title` and `placeholder` values. A short list exempts names such as "MD Connect".
- **Pseudo-language:** in development, `?lang=pseudo` shows the English catalog with accented letters and 40% more length. Plain English on the screen is then a string that was missed, and cut text shows a layout with no room.
- **`CLAUDE.md`:** code, comments and docs stay in English; the catalogs are the exception, and new text is added in every language.

### Desktop and web

|                     | Desktop app                  | Web app                                             |
| ------------------- | ---------------------------- | --------------------------------------------------- |
| Preferred languages | From Electron's main process | `navigator.languages`                               |
| Catalogs            | In the package, no network   | Loaded on demand, then cached by the browser        |
| Folder dialog title | Sent by the page             | The browser's own picker, in the browser's language |
| Microphone prompt   | Translated on macOS          | The browser's own                                   |

Fonts come from the system. macOS and Windows have fonts for all the scripts. A Linux system without CJK, Devanagari or Arabic fonts shows boxes until the user installs them, for example the Noto fonts. The README says so.

### Dependency

| Package                           | Purpose                                     | License | Maintenance                                                             |
| --------------------------------- | ------------------------------------------- | ------- | ----------------------------------------------------------------------- |
| `@radix-ui/react-direction` 1.2.0 | Tells the Radix menus the reading direction | MIT     | Maintained with the Radix packages already used, which install it today |

## Risks / Trade-offs

- **[Wrong or awkward translations]** Nobody on the project reads most of these languages.
  - The notice in Settings says the text is automatic and where to correct it.
  - The erase warnings and the consent notices matter most. Each is translated from a comment in `en.ts` that states what must not be lost, and is translated back to English and compared in the pull request.
- **[Every new sentence needs thirteen more]** The type check blocks a change until they exist. That is the cost of no half-translated screens.
- **[Large pull requests]** Each stays at or under 100 files. A step that would pass that is split, and nothing the user can choose is offered until its catalog is in.
- **[A large first pull request]** It moves text in about 50 files. It changes no English text, so the existing assertions prove it, and it is separate from the translations.
- **[A web deployment replaces the chunks]** A tab open since before cannot load a language it has not used. The app keeps its language and Settings says to try again or reload.
- **[Conflicting deltas]** `song-recognition` also changes "Settings dialog". This change is archived after it, or the older text would win.

## Migration Plan

- With no stored choice, people whose system is in a supported language see the app change to it after the update. The changelog says how to change it back.
- Nothing stored changes format. Rollback is a revert; the stored language is then ignored.
- Archive order: `record-from-deck`, `song-recognition`, `connect-in-main-layout`, then this change.
