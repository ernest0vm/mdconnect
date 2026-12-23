/** The forms of a phrase by plural category; `other` also serves the categories left out. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { readonly other: string };

export interface Formatter {
  /** The form the language uses for `count`. */
  readonly plural: (count: number, forms: PluralForms) => string;
  /** The items as one phrase: "1, 2, and 3". */
  readonly list: (items: readonly string[]) => string;
}

/**
 * The plural and list rules of a language, which its catalog builds sentences with. They are
 * created on first use: a browser without them can still load the catalog and show the
 * unsupported-browser page, whose text needs neither.
 */
export function formatter(locale: string): Formatter {
  let rules: Intl.PluralRules | undefined;
  let lists: Intl.ListFormat | undefined;
  return {
    plural: (count, forms) => {
      rules ??= new Intl.PluralRules(locale);
      return forms[rules.select(count)] ?? forms.other;
    },
    list: (items) => {
      lists ??= new Intl.ListFormat(locale, { type: 'conjunction' });
      return lists.format(items);
    },
  };
}
