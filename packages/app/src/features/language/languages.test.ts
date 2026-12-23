import { describe, expect, it } from 'vitest';

import { LANGUAGES, LANGUAGE_TAGS, directionOf, matchLanguage } from './languages';

describe('LANGUAGES (app-language: "Every language offered")', () => {
  it('has the fourteen languages, each written in its own language', () => {
    expect(LANGUAGE_TAGS).toHaveLength(14);
    expect(LANGUAGES.ja.name).toBe('日本語');
    expect(LANGUAGES.de.name).toBe('Deutsch');
    expect(new Set(LANGUAGE_TAGS.map((tag) => LANGUAGES[tag].name)).size).toBe(14);
  });

  it('labels every language but English as unreviewed until a speaker reviews it', () => {
    expect(LANGUAGE_TAGS.filter((tag) => LANGUAGES[tag].reviewed)).toEqual(['en']);
  });
});

describe('matchLanguage', () => {
  it.each([
    ['a supported language', ['de-DE', 'en-US'], 'de'],
    ['the second preference', ['ca-ES', 'es-ES'], 'es-ES'],
    ['English when none matches', ['nb-NO'], 'en'],
    ['English when there is no preference', [], 'en'],
    ['Spanish in Mexico', ['es-MX'], 'es-419'],
    ['Spanish in the United States', ['es-US'], 'es-419'],
    ['Spanish for Latin America', ['es-419'], 'es-419'],
    ['Spanish with no region', ['es'], 'es-ES'],
    ['Portuguese in Brazil', ['pt-BR'], 'pt-BR'],
    ['Portuguese with no region', ['pt'], 'pt-BR'],
    ['Portuguese in Angola', ['pt-AO'], 'pt-PT'],
    ['Chinese in Hong Kong', ['zh-HK'], 'zh-Hant'],
    ['Chinese in Taiwan', ['zh-TW'], 'zh-Hant'],
    ['Chinese in Singapore', ['zh-SG'], 'zh-Hans'],
    ['Chinese with no region', ['zh'], 'zh-Hans'],
    ['a script that is given', ['zh-Hant-CN'], 'zh-Hant'],
    ['English before a later preference', ['en-GB', 'fr-FR'], 'en'],
  ])('gives %s', (_case, preferred, expected) => {
    expect(matchLanguage(preferred)).toBe(expected);
  });

  it('skips tags that are not valid', () => {
    expect(matchLanguage(['', 'C', 'not a tag', 'ko-KR'])).toBe('ko');
  });
});

describe('directionOf', () => {
  it('is right to left only for Arabic', () => {
    expect(LANGUAGE_TAGS.filter((tag) => directionOf(tag) === 'rtl')).toEqual(['ar']);
  });
});
