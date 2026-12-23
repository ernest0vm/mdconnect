import { sourceRepositoryUrl } from '@mdconnect/core';

import type { LanguageChoice } from './language-store';
import { LANGUAGE_TAGS, LANGUAGES, type Language } from './languages';
import type { Messages } from './messages/en';

/** Where anyone can send corrections to the translations. */
export const CORRECTIONS_URL = `${sourceRepositoryUrl}/issues/39`;

export interface LanguageOption {
  readonly value: LanguageChoice;
  readonly label: string;
  /** The language the label is written in, when it is not the one of the app. */
  readonly lang?: string;
}

/** The choices in Settings: the system, with the language it gives, and every language. */
export function languageOptions(systemLanguage: Language, m: Messages): LanguageOption[] {
  return [
    { value: 'system', label: m.settings.language.system(LANGUAGES[systemLanguage].name) },
    ...LANGUAGE_TAGS.map((tag) => ({ value: tag, label: LANGUAGES[tag].name, lang: tag })),
  ];
}

/** What to say about a language that could not be loaded, or null when none failed. */
export function languageProblem(failed: Language | null, m: Messages): string | null {
  return failed === null ? null : m.settings.language.loadFailed(LANGUAGES[failed].name);
}

/** Whether to say that the translation is automatic and ask for corrections. */
export function offersCorrections(language: Language): boolean {
  return !LANGUAGES[language].reviewed;
}
