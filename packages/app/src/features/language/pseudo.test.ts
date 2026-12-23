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

/**
 * A sample for each parameter of a message. A list of one name also reads as that name in a
 * sentence, so it serves parameters that are texts, numbers and lists alike.
 */
function samplesFor(message: Message): string[][] {
  if (typeof message === 'string') return [];
  return Array.from({ length: message.length }, (_, position) => [
    `Sample ${'ABCDE'.charAt(position)}`,
  ]);
}

const write = (message: Message | undefined, samples: string[][]) =>
  typeof message === 'function' ? message(...samples) : message;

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
    const samples = samplesFor(message);
    const text = write(changed.get(path), samples);
    expect(text).not.toBe(write(message, samples));
    for (const sample of samples.flat()) expect(text).toContain(sample);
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
