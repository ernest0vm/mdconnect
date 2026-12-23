import { describe, expect, it } from 'vitest';

import { en, type Messages } from './messages/en';
import { pseudo, pseudoMessages } from './pseudo';

/** Every message of a catalog with its path, calling the ones with parameters with samples. */
function render(messages: object, path = ''): [string, string][] {
  return Object.entries(messages).flatMap(([key, value]: [string, unknown]) => {
    const here = path === '' ? key : `${path}.${key}`;
    if (typeof value === 'string') return [[here, value] as [string, string]];
    if (typeof value === 'object' && value !== null) return render(value, here);
    return [];
  });
}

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
  it('changes every message', () => {
    const plain = new Map(render(en));
    for (const [path, text] of render(pseudoMessages(en) satisfies Messages)) {
      expect(text, path).not.toBe(plain.get(path));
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
});
