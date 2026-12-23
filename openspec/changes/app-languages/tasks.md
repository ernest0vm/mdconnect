# Tasks

## 1. Language base (first pull request)

- [x] 1.1 Add `features/language` with the `Messages` type, `plural` and `list` bound to a locale, and `useMessages()` over a provider that has only English. Verify the helpers with tests for English, Russian and Arabic (app-language: "Russian counts", "Arabic counts").
- [x] 1.2 Add the pseudo-language, built from the English catalog and available only in development through `?lang=pseudo`. Verify with a test that every message is changed and keeps its parameters.
- [x] 1.3 Add the `repo-policy` test that fails on text outside the catalogs in `packages/app` components. It starts with the files not moved yet as exceptions, and each task of group 2 removes its own. Verify with a passing and a failing sample.
- [x] 1.4 Change the English-only rule in `CLAUDE.md` as the design says. Verify that it names the catalogs folder.

## 2. Move the text into the English catalog (first pull request)

Each task moves the text of its folders, gives the view functions `Messages` as a parameter, replaces text kept in state with a cause or a `Text`, and turns sentences built from pieces into whole messages. Verify each one with its existing tests, whose English assertions must not change, and with `?demo&lang=pseudo`, where no plain English may remain on its screens.

- [x] 2.1 `connect`, `about`, `changelog`, the page shell, the footer and the unsupported-browser page.
- [x] 2.2 `disc`: the panel, the table, the player, the menus and the dialogs.
- [x] 2.3 `upload`.
- [x] 2.4 `recording` and `recognition`.
- [x] 2.5 `settings`, `appearance` and the labels in `packages/ui`.
- [x] 2.6 Remove the last exceptions from the `repo-policy` test. Verify that it passes with only product names exempt, and that `yarn check` passes.

## 3. Choosing a language (second pull request)

- [x] 3.1 Add the fourteen tags with their `reviewed` flag, and `matchLanguage`. Verify with tests (app-language: "Supported language", "Second preference", "No supported language", "Spanish in Mexico", "Chinese in Hong Kong", "Portuguese in Angola").
- [x] 3.2 Add `languages` to `Platform`: from `navigator.languages` on the web, and from the main process through the preload on the desktop. Verify the payload and both platforms with tests.
- [x] 3.3 Add the stored choice and the full `LanguageProvider`: loading, the English fallback, other tabs, and `lang` and `dir` on the page. Wrap both the app and the unsupported-browser page, which has no `Platform` and reads `navigator.languages` itself; it runs in Firefox and Safari, so this path uses no Chromium-only API. Verify the loading and fallback rules with tests on a fake loader (app-language: "Pick a language", "Back to the system", "Offline web app").
- [x] 3.4 Add the Language section to Settings, first, with the choice, the load error and the unreviewed notice. Verify its view logic with tests (app-language: "Every language offered", "Find the way back", "Unreviewed language", "English"; app-settings: "Open from the Connect screen").
- [x] 3.5 Open the GitHub issue for corrections (#39) and link it from the notice. Verify that the link opens it.

## 4. The translations (second pull request)

- [x] 4.1 In `en.ts`, add a comment to each erase warning, consent notice and term that is easy to get wrong, saying what the translation must keep. Add a glossary of the MiniDisc terms with the word chosen in each language (`docs/translations.md`). Verify that every destructive or consent message has its comment.
- [x] 4.2 Add Spanish (Latin America) and Spanish (Spain).
- [x] 4.3 Add French, Portuguese (Brazil), Portuguese (Portugal) and German.
- [x] 4.4 Add Japanese, Korean, Chinese (Simplified) and Chinese (Traditional).
- [x] 4.5 Add Russian, Hindi and Arabic.
- [x] 4.6 Add the catalog tests: no empty message, every plural form a language uses, every parameter present in the result, product names unchanged, and Arabic parameters isolated. Verify them against 4.2 to 4.5 (app-language: "Latin title in Arabic text").
- [x] 4.7 Translate the erase warnings and consent notices back to English in a separate pass that does not see the original, and compare. Put the table in the pull request and fix every difference in meaning.

## 5. Layout and system text (second pull request)

- [x] 5.1 Replace left and right classes with start and end ones in `packages/app` and `packages/ui`, and add the Radix direction. Verify with a search that none remain, and that the English screens look the same.
- [x] 5.2 Isolate titles, names and lengths in the components, and keep the player's icons unmirrored. Check Arabic with `?demo` at 1200 and 320 px, with a menu, the context menu and a dialog open, and with the arrow keys in a menu (app-language: "Arabic layout", "Latin title in Arabic text").
- [x] 5.3 Check with `?demo` at 320 and 1200 px in all fourteen languages that nothing scrolls sideways, is cut off or overlaps, and fix what does (app-language: "German on a phone"). Verify by comparing each page's scroll width with its window in every language, and by looking at German, Russian, Hindi and Japanese.
- [x] 5.4 Check with `?demo` that a change of language keeps the selection, does not read the disc again and changes a message already on screen (app-language: "Selection kept", "Error on screen").
- [x] 5.5 Send the folder dialog's title from the page. Verify the main process's checks with tests: a title, one that is too long, and one that is not text (app-language: "Folder dialog").
- [x] 5.6 Add an `InfoPlist.strings` for each language to the macOS package. Verify with a test that each has the microphone reason, and that `yarn package` puts them in the app.
- [x] 5.7 Verify with tests that the CSV export and the recording file names do not depend on the language (app-language: "Export in another language", "Untitled recording").
- [x] 5.8 Add the line to `CHANGELOG.md`, and to the README the languages and the font note for Linux. Verify that the repo-policy tests pass.

## 6. Manual verification

- [ ] 6.1 **Packaged desktop app on macOS:**
  1. With the system in Spanish (Mexico), open the app for the first time. Check that it is in Spanish (Latin America).
  2. Start a recording. Check that the folder dialog and the microphone prompt are in Spanish.
  3. Change the language during the recording. Check that the recording goes on.
- [ ] 6.2 **Windows**, on the maintainer's HP Omen: repeat steps 1 and 3 of 6.1, then look at Japanese, Hindi and Arabic for missing letters. Linux goes to #8, with the same steps.
- [ ] 6.3 **Web app in Chrome**, on production after merging: check the first language with the browser set to German, and that picking a language offline shows the error in Settings.
- [ ] 6.4 **Screen reader:** with VoiceOver on macOS and the app in French, check that the Play button, the reason it is unavailable and the page's language are announced in French (app-language: "Screen reader").
- [ ] 6.5 **Spanish review by the maintainer:** read every screen in Spanish (Latin America), then set its `reviewed` flag.

## Workflow follow-up

- Archive `record-from-deck`, `song-recognition` and `connect-in-main-layout` before this change.
