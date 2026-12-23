import type { Messages } from './messages/en';

const ACCENTED: Readonly<Record<string, string>> = {
  a: 'á',
  c: 'ç',
  d: 'đ',
  e: 'é',
  g: 'ğ',
  h: 'ĥ',
  i: 'í',
  k: 'ķ',
  l: 'ł',
  n: 'ñ',
  o: 'ö',
  r: 'ř',
  s: 'š',
  t: 'ŧ',
  u: 'ü',
  y: 'ý',
  z: 'ž',
  A: 'Á',
  C: 'Ç',
  D: 'Đ',
  E: 'É',
  I: 'Í',
  N: 'Ñ',
  O: 'Ö',
  R: 'Ř',
  S: 'Š',
  T: 'Ŧ',
  U: 'Ü',
};

/** 40% of a text's length in dots, in groups as long as a long word so that lines can break. */
function padding(length: number): string {
  return '·'.repeat(Math.ceil(length * 0.4)).replace(/·{12}(?=·)/gu, '$& ');
}

/** English with accented letters and 40% more length, between brackets. Tags are left alone. */
export function pseudo(text: string): string {
  const accented = text
    .split(/(<\/?\w+>)/u)
    .map((part) =>
      part.startsWith('<')
        ? part
        : part.replace(/[a-z]/giu, (letter) => ACCENTED[letter] ?? letter),
    )
    .join('');
  return `[${accented}${padding(text.length)}]`;
}

/**
 * A catalog in which every message is pseudo-English, for development (`?lang=pseudo`): plain
 * English left on the screen was not in the catalog, and text that is cut off has no room for
 * longer languages. Parameters keep their text, so data is easy to tell apart.
 */
export function pseudoMessages(messages: Messages): Messages {
  return transform(messages) as Messages;
}

function transform(value: unknown): unknown {
  if (typeof value === 'string') return pseudo(value);
  if (typeof value === 'function') {
    return (...args: unknown[]) => around(value as (...a: unknown[]) => unknown, args);
  }
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, transform(item)]));
}

/** The message with its text changed and its text parameters as they were given. */
function around(message: (...args: unknown[]) => unknown, args: unknown[]): unknown {
  const result = message(...args);
  if (typeof result !== 'string') return result;
  // Longest first, so that "cover.txt" is not taken for "cover" and some text after it.
  const given = args
    .flat()
    .filter((arg): arg is string => typeof arg === 'string' && arg !== '')
    .sort((a, b) => b.length - a.length);
  if (given.length === 0) return pseudo(result);
  const pattern = new RegExp(
    `(${given.map((arg) => arg.replace(/[\\^$.*+?()[\]{}|]/gu, '\\$&')).join('|')})`,
    'gu',
  );
  return result
    .split(pattern)
    .map((part) => (part.trim() === '' || given.includes(part) ? part : pseudo(part)))
    .join('');
}
