import { describe, expect, it } from 'vitest';

import { languageOptions, languageProblem, offersCorrections } from './language-view';
import { en } from './messages/en';

describe('languageOptions', () => {
  const options = languageOptions('de', en);

  it('starts with the system, naming the language it gives (app-language: "Back to the system")', () => {
    expect(options[0]).toEqual({ value: 'system', label: 'Same as the system (Deutsch)' });
  });

  it('offers the fourteen languages in their own language (app-language: "Every language offered")', () => {
    expect(options).toHaveLength(15);
    expect(options).toContainEqual({ value: 'ja', label: '日本語', lang: 'ja' });
    expect(options).toContainEqual({ value: 'de', label: 'Deutsch', lang: 'de' });
  });
});

describe('languageProblem (app-language: "Offline web app")', () => {
  it('names the language that could not be loaded', () => {
    expect(languageProblem('ko', en)).toMatch(/^한국어 could not be loaded.+try again/u);
  });

  it('is null when nothing failed', () => {
    expect(languageProblem(null, en)).toBeNull();
  });
});

describe('offersCorrections (app-language: "Unreviewed language", "English")', () => {
  it('is true for a language no speaker has reviewed, and false for English', () => {
    expect(offersCorrections('hi')).toBe(true);
    expect(offersCorrections('en')).toBe(false);
  });
});
