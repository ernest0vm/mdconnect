import { describe, expect, it } from 'vitest';

import { rich } from './rich';

const upper = (text: string) => text.toUpperCase();

describe('rich', () => {
  it('renders the tagged part of a sentence with its renderer', () => {
    expect(rich('Or use the <link>desktop app</link>.', { link: upper })).toEqual([
      'Or use the ',
      'DESKTOP APP',
      '.',
    ]);
  });

  it('keeps the parts in the order the language puts them', () => {
    expect(rich('<b>two</b> then <a>one</a>', { a: upper, b: (text) => `[${text}]` })).toEqual([
      '[two]',
      ' then ',
      'ONE',
    ]);
  });

  it('shows the text of a tag that has no renderer', () => {
    expect(rich('a <x>b</x> c', {})).toEqual(['a ', 'b', ' c']);
  });

  it('returns a plain sentence as it is', () => {
    expect(rich('No tags: 1 < 2.', { link: upper })).toEqual(['No tags: 1 < 2.']);
  });
});
