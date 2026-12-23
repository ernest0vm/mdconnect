/**
 * The languages of the app by their BCP 47 tag, in the order Settings lists them. Set `reviewed`
 * when a speaker of the language has read the whole translation.
 */
export const LANGUAGES = {
  en: { name: 'English', reviewed: true },
  'es-419': { name: 'Español (Latinoamérica)', reviewed: false },
  'es-ES': { name: 'Español (España)', reviewed: false },
  fr: { name: 'Français', reviewed: false },
  'pt-BR': { name: 'Português (Brasil)', reviewed: false },
  'pt-PT': { name: 'Português (Portugal)', reviewed: false },
  de: { name: 'Deutsch', reviewed: false },
  ru: { name: 'Русский', reviewed: false },
  ar: { name: 'العربية', reviewed: false },
  hi: { name: 'हिन्दी', reviewed: false },
  'zh-Hans': { name: '简体中文', reviewed: false },
  'zh-Hant': { name: '繁體中文', reviewed: false },
  ja: { name: '日本語', reviewed: false },
  ko: { name: '한국어', reviewed: false },
} as const;

export type Language = keyof typeof LANGUAGES;

export const LANGUAGE_TAGS = Object.keys(LANGUAGES) as readonly Language[];

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(LANGUAGES, value);
}

/** The reading direction of a language. */
export function directionOf(language: Language): 'ltr' | 'rtl' {
  return language === 'ar' ? 'rtl' : 'ltr';
}

/** The first supported match among the preferred language tags, or English when none matches. */
export function matchLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const match = matchTag(tag);
    if (match !== null) return match;
  }
  return 'en';
}

/** The supported language or variant closest to a tag; null when there is none. */
function matchTag(tag: string): Language | null {
  let locale: Intl.Locale;
  try {
    // Fills in the likely script and region: "es" is read as Spain's, "zh-HK" as traditional.
    locale = new Intl.Locale(tag).maximize();
  } catch {
    return null;
  }
  switch (locale.language) {
    case 'es':
      return locale.region === 'ES' ? 'es-ES' : 'es-419';
    case 'pt':
      return locale.region === 'BR' ? 'pt-BR' : 'pt-PT';
    case 'zh':
      return locale.script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
    default:
      return isLanguage(locale.language) ? locale.language : null;
  }
}
