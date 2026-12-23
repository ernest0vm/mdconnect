import { describe, expect, it } from 'vitest';

import { argumentsFor, messagesOf, write, type Message } from '../../../testing/catalog-messages';
import { loadMessages } from '../catalogs';
import { LANGUAGE_TAGS } from '../languages';
import { en } from './en';

/** Names that stay as they are in every language. */
const NAMES =
  /mdconnect|webminidisc|netmd-js|MiniDisc|NetMD|Hi-MD|WebUSB|HTTPS|\bUSB\b|Android|iPhone|iPad|Chromium|Windows|Linux|macOS|udev|Shazam|AcoustID|MusicBrainz|ReplayGain|GitHub|GPL-2\.0|\bCSV\b|\bSP\b|\bLP\b/gu;

const TAGS = /<\/?\w+>/gu;

// `sentences` only joins messages that are already written.
const messages = messagesOf(en).filter(([path]) => path !== 'sentences');

const namesIn = (text: string) => [...new Set(text.match(NAMES) ?? [])];
const tagsIn = (text: string) => (text.match(TAGS) ?? []).sort();

const catalogs = await Promise.all(
  LANGUAGE_TAGS.filter((tag) => tag !== 'en').map(async (tag) => {
    const catalog = await loadMessages(tag);
    return { tag, catalog, texts: new Map(messagesOf(catalog)) };
  }),
);

/** The arguments with a larger number: one and two can be words, as "both" or "مقطعان". */
const withNumbersWritten = (path: string, message: Message) =>
  argumentsFor(path, message).filter((args) => !args.includes(1));

describe.each(catalogs)('the $tag catalog', ({ tag, catalog, texts }) => {
  it('has the same messages as English', () => {
    expect([...texts.keys()].sort()).toEqual(
      messagesOf(en)
        .map(([path]) => path)
        .sort(),
    );
  });

  it.each(messages)('says %s with its parameters, tags and names', (path, message) => {
    const translated = texts.get(path);
    for (const args of argumentsFor(path, message)) {
      const text = write(translated, args);
      expect(text.trim()).not.toBe('');
      expect(text).not.toMatch(/undefined|null|\[object|NaN/u);
      expect(tagsIn(text)).toEqual(tagsIn(write(message, args)));
      for (const name of namesIn(write(message, args))) expect(text).toContain(name);
    }
    for (const args of withNumbersWritten(path, message)) {
      const english = write(message, args);
      const written = args
        .flat()
        .map(String)
        .filter((arg) => english.includes(arg));
      for (const arg of written) expect(write(translated, args)).toContain(arg);
    }
  });

  it('names the Language section in English too, as the way back (app-settings: "Language section")', () => {
    expect(catalog.settings.sections.language).toContain('Language');
  });

  it('is translated: few messages read as they do in English', () => {
    const same = messages.filter(([path, message]) => {
      const [args = []] = argumentsFor(path, message);
      return write(texts.get(path), args) === write(message, args);
    });
    expect(same.length, `${tag}: ${same.map(([path]) => path).join(', ')}`).toBeLessThan(20);
  });
});

/** Which parameters of an English message are text, from how the message uses them. */
function textPositions(path: string, message: Message): number[] {
  if (typeof message === 'string') return [];
  const source = message.toString();
  const names = /^\(?([^)=]*)\)?\s*=>/u
    .exec(source)?.[1]
    ?.split(',')
    .map((name) => name.trim());
  if (names === undefined) throw new Error(`Cannot read the parameters of ${path}`);
  return names.flatMap((name, position) =>
    new RegExp(`(?:String|tracks|plural)\\(${name}\\b|\\b${name} ===`, 'u').test(source)
      ? []
      : [position],
  );
}

describe('Arabic', () => {
  const texts = catalogs.find(({ tag }) => tag === 'ar')?.texts;

  it('tells text parameters from numbers', () => {
    expect(textPositions('tracks.progress', en.tracks.progress as Message)).toEqual([2]);
    expect(textPositions('upload.consent', en.upload.consent as Message)).toEqual([0]);
    expect(textPositions('disc.capacity', en.disc.capacity as Message)).toEqual([0, 1, 2]);
  });

  it.each(messages.filter(([path, message]) => textPositions(path, message).length > 0))(
    'isolates the text inserted in %s, so it does not reorder the sentence',
    (path, message) => {
      for (const args of withNumbersWritten(path, message)) {
        const text = write(texts?.get(path), args);
        for (const position of textPositions(path, message)) {
          const values = [args[position]].flat().filter((value) => typeof value === 'string');
          for (const value of values) expect(text).toContain(`\u2068${value}\u2069`);
        }
      }
    },
  );
});

describe('Spanish of Spain', () => {
  const { texts } = catalogs.find(({ tag }) => tag === 'es-ES') ?? {};

  it('has none of the words only Latin America uses', () => {
    for (const [path, message] of texts ?? []) {
      if (path === 'sentences') continue;
      const [args = []] = argumentsFor(path, message);
      expect(write(message, args), path).not.toMatch(
        /computadora|audífonos|\bagreg|\bapps?\b|configuración del sistema/iu,
      );
    }
  });
});
