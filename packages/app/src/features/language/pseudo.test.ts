import { describe, expect, it } from 'vitest';

import { en, type Messages } from './messages/en';
import { pseudo, pseudoMessages } from './pseudo';

type Message = string | ((...args: readonly unknown[]) => string);

/** Every message of a catalog by its path. */
function messagesOf(catalog: object, path = ''): [string, Message][] {
  return Object.entries(catalog).flatMap(([key, value]: [string, unknown]) => {
    const here = path === '' ? key : `${path}.${key}`;
    return typeof value === 'object' && value !== null
      ? messagesOf(value, here)
      : [[here, value as Message] as [string, Message]];
  });
}

/** Arguments for the messages that take a list: one item, and more. */
const LISTS: Readonly<Record<string, unknown[][]>> = {
  'import.ignored': [[[11]], [[11, 12]]],
  'upload.notAudio': [[['Sample A']], [['Sample A', 'Sample B']]],
  'upload.notUploaded': [[['Sample A']], [['Sample A', 'Sample B']]],
  'recording.tooLoud': [[['Sample A']], [['Sample A', 'Sample B']]],
};

/**
 * The arguments to try a message with. The types of its parameters are gone when the test runs, so
 * it gets texts, then the number one and then a larger number: each parameter is tried with its own
 * type, and each count with its singular and its plural.
 */
function argumentsFor(path: string, message: Message): unknown[][] {
  if (typeof message === 'string') return [[]];
  const each = (sample: (position: number) => unknown) =>
    Array.from({ length: message.length }, (_, position) => sample(position));
  return (
    LISTS[path] ?? [
      each((position) => `Sample ${'ABCDE'.charAt(position)}`),
      each(() => 1),
      each((position) => 21 + position),
    ]
  );
}

const write = (message: Message | undefined, args: unknown[]) =>
  typeof message === 'function' ? message(...args) : (message ?? '');

describe('pseudo', () => {
  it('accents the letters and makes the text longer', () => {
    const text = pseudo('Connect device');
    expect(text).not.toContain('Connect');
    expect(text.length).toBeGreaterThanOrEqual(Math.floor('Connect device'.length * 1.4));
  });

  it('keeps tags, so sentences with links still render', () => {
    expect(pseudo('Use the <link>app</link>.')).toMatch(/<link>.+<\/link>/u);
  });
});

describe('pseudo padding', () => {
  it('can break across lines, as words do', () => {
    const longest = Math.max(
      ...pseudo('a '.repeat(200))
        .split(' ')
        .map((word) => word.length),
    );
    expect(longest).toBeLessThanOrEqual(13);
  });
});

describe('pseudoMessages', () => {
  const changed = new Map(messagesOf(pseudoMessages(en) satisfies Messages));
  // `sentences` only joins messages that are already written, so it has no text of its own.
  const messages = messagesOf(en).filter(([path]) => path !== 'sentences');

  it.each(messages)('changes %s and keeps its parameters', (path, message) => {
    for (const args of argumentsFor(path, message)) {
      const english = write(message, args);
      const text = write(changed.get(path), args);
      expect(text).not.toBe(english);
      // The English text leaves some out, such as the count in "Record track".
      const written = args
        .flat()
        .map(String)
        .filter((arg) => english.includes(arg));
      for (const arg of written) expect(text).toContain(arg);
    }
  });

  it('is tried with every text parameter in the sentence', () => {
    for (const [path, message] of messages) {
      const [texts = []] = argumentsFor(path, message);
      for (const text of texts.flat()) expect(write(message, texts), path).toContain(String(text));
    }
  });

  it('keeps the parameters of a message', () => {
    expect(pseudoMessages(en).connect.unplugged('MZ-N510')).toContain('MZ-N510');
  });

  it('keeps parameters given in a list', () => {
    const text = pseudoMessages(en).upload.notAudio(['notes.txt', 'cover.jpg']);
    expect(text).toContain('notes.txt');
    expect(text).toContain('cover.jpg');
    expect(text).not.toContain('Not audio');
  });

  it('keeps a parameter that starts with another one', () => {
    const text = pseudoMessages(en).upload.notAudio(['cover', 'cover.txt']);
    expect(text).toContain('cover.txt');
  });
});
