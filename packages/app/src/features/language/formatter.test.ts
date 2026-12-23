import { describe, expect, it, vi } from 'vitest';

import { formatter, PLURAL_FORMS } from './formatter';
import { LANGUAGE_TAGS } from './languages';

describe('plural', () => {
  it('uses the English singular only for one', () => {
    const { plural } = formatter('en');
    const tracks = (n: number) => plural(n, { one: 'track', other: 'tracks' });
    expect([0, 1, 2].map(tracks)).toEqual(['tracks', 'track', 'tracks']);
  });

  it('uses each Russian form (app-language: "Russian counts")', () => {
    const { plural } = formatter('ru');
    const tracks = (n: number) =>
      `${String(n)} ${plural(n, { one: 'дорожка', few: 'дорожки', many: 'дорожек', other: 'дорожки' })}`;
    expect([1, 3, 5, 11, 21].map(tracks)).toEqual([
      '1 дорожка',
      '3 дорожки',
      '5 дорожек',
      '11 дорожек',
      '21 дорожка',
    ]);
  });

  it('uses the Arabic dual and plurals (app-language: "Arabic counts")', () => {
    const { plural } = formatter('ar');
    const form = (n: number) =>
      plural(n, { zero: 'zero', one: 'one', two: 'two', few: 'few', many: 'many', other: 'other' });
    expect([0, 1, 2, 3, 11, 100].map(form)).toEqual(['zero', 'one', 'two', 'few', 'many', 'other']);
  });

  it('falls back to the general form when a language form is not given', () => {
    expect(formatter('es-419').plural(1_000_000, { one: 'pista', other: 'pistas' })).toBe('pistas');
  });
});

describe('PLURAL_FORMS', () => {
  it.each(LANGUAGE_TAGS)('has every form %s uses for the numbers 0 to 1000', (tag) => {
    const rules = new Intl.PluralRules(tag);
    const used = new Set(Array.from({ length: 1001 }, (_, count) => rules.select(count)));
    expect([...PLURAL_FORMS[tag]].sort()).toEqual([...used].sort());
  });
});

describe('formatter', () => {
  it('needs nothing from the browser until it is used, so the unsupported page always opens', () => {
    vi.stubGlobal('Intl', {});
    try {
      expect(() => formatter('en')).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('list', () => {
  it('joins items the way the language does', () => {
    expect(formatter('en').list(['1', '2', '3'])).toBe('1, 2, and 3');
    expect(formatter('es-ES').list(['1', '2', '3'])).toBe('1, 2 y 3');
    expect(formatter('ja').list(['1', '2', '3'])).toBe('1、2、3');
  });
});
