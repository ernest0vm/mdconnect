import type { Language } from './languages';

/**
 * The plural forms each language uses for whole numbers up to a thousand. A catalog must write all
 * of its language's forms, or it does not compile.
 */
export const PLURAL_FORMS = {
  en: ['one', 'other'],
  'es-419': ['one', 'other'],
  'es-ES': ['one', 'other'],
  fr: ['one', 'other'],
  'pt-BR': ['one', 'other'],
  'pt-PT': ['one', 'other'],
  de: ['one', 'other'],
  ru: ['one', 'few', 'many'],
  ar: ['zero', 'one', 'two', 'few', 'many', 'other'],
  hi: ['one', 'other'],
  'zh-Hans': ['other'],
  'zh-Hant': ['other'],
  ja: ['other'],
  ko: ['other'],
} as const satisfies Readonly<Record<Language, readonly Intl.LDMLPluralRule[]>>;

/** The forms of a phrase: the ones its language uses, and `other` for any number left. */
export type PluralForms<L extends Language> = Readonly<
  Record<(typeof PLURAL_FORMS)[L][number] | 'other', string>
>;

export interface Formatter<L extends Language> {
  /** The form the language uses for `count`. */
  readonly plural: (count: number, forms: PluralForms<L>) => string;
  /** The items as one phrase: "1, 2, and 3". */
  readonly list: (items: readonly string[]) => string;
}

/**
 * The plural and list rules of a language, which its catalog builds sentences with; `listLocale`
 * picks a region's way of writing lists. They are created on first use: a browser without them can
 * still load the catalog and show the unsupported-browser page, whose text needs neither.
 */
export function formatter<L extends Language>(
  language: L,
  listLocale: string = language,
): Formatter<L> {
  let rules: Intl.PluralRules | undefined;
  let lists: Intl.ListFormat | undefined;
  return {
    plural: (count, forms) => {
      rules ??= new Intl.PluralRules(language);
      const form = rules.select(count);
      return (forms as Partial<Record<Intl.LDMLPluralRule, string>>)[form] ?? forms.other;
    },
    list: (items) => {
      lists ??= new Intl.ListFormat(listLocale, { type: 'conjunction' });
      return lists.format(items);
    },
  };
}
