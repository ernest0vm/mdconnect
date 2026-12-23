import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { repoRoot } from './repo';
import { literalUiText } from './ui-text';

describe('literalUiText', () => {
  it.each([
    ['between tags', '<p>Rename disc</p>', ['1: Rename disc']],
    ['in a label', '<button aria-label="Close" />', ['1: Close']],
    ['in either branch of a condition', "<p>{busy ? 'Saving' : m.save}</p>", ['1: Saving']],
    ['in a template', '<Row label={`Track ${n}`} />', ['1: Track']],
    ['inside a template', "<Row label={`${busy ? 'Saving' : m.save}`} />", ['1: Saving']],
    ['before a fallback', "<p>{(busy ? 'Saving' : title) ?? m.untitled}</p>", ['1: Saving']],
    ['before an alternative', "<p>{(busy && 'Saving') || m.save}</p>", ['1: Saving']],
    ['as a fallback', "<p>{title ?? 'Untitled'}</p>", ['1: Untitled']],
    ['after a condition', "<p>{more && ' and more'}</p>", ['1: and more']],
  ])('finds text %s', (_where, source, expected) => {
    expect(literalUiText(source)).toEqual(expected);
  });

  it.each([
    ['catalog messages', '<p title={m.disc.rename}>{m.disc.blank}</p>'],
    ['symbols', '<p>#{n} · {time}</p>'],
    ['attributes that hold no text', '<p className="text-sm" role="status" />'],
    ['compared values', "<p>{kind === 'reading' && <Spinner />}</p>"],
  ])('leaves out %s', (_what, source) => {
    expect(literalUiText(source)).toEqual([]);
  });
});

/** Names that are the same in every language. */
const PRODUCT_NAMES = ['MD Connect'];

describe('text in the components of packages/app', () => {
  const app = join(repoRoot, 'packages/app/src');
  const components = globSync('**/*.tsx', { cwd: app });

  it('finds the components', () => {
    expect(components.length).toBeGreaterThan(20);
  });

  it.each(components)('%s takes its text from the language catalogs', (component) => {
    const text = literalUiText(readFileSync(join(app, component), 'utf8')).filter(
      (found) => !PRODUCT_NAMES.includes(found.replace(/^\d+: /u, '')),
    );
    expect(text).toEqual([]);
  });
});
