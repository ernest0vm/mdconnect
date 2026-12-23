import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { DEFAULT_APPEARANCE_CHOICE } from './appearance-choice';
import { appearanceGroups, withOption } from './appearance-options';

describe('appearanceGroups (ui-theme: "Appearance control")', () => {
  it('offers Theme and Transparency, each starting with System', () => {
    const groups = appearanceGroups(en);
    expect(groups.map((g) => g.legend)).toEqual(['Theme', 'Transparency']);
    expect(groups[0]?.options.map((o) => o.label)).toEqual(['System', 'Light', 'Dark']);
    expect(groups[1]?.options.map((o) => o.label)).toEqual(['System', 'Reduced', 'Glass']);
  });

  it('explains what each transparency option does', () => {
    const [, transparency] = appearanceGroups(en);
    expect(transparency?.options.find((o) => o.value === 'reduced')?.hint).toMatch(/opaque/i);
  });
});

describe('withOption (ui-theme: "Change theme from the control")', () => {
  const [theme, transparency] = appearanceGroups(en);

  it('sets the picked option on its own field only', () => {
    if (!theme || !transparency) throw new Error('missing groups');
    expect(withOption(DEFAULT_APPEARANCE_CHOICE, theme, 'dark')).toEqual({
      theme: 'dark',
      transparency: 'system',
    });
    expect(withOption(DEFAULT_APPEARANCE_CHOICE, transparency, 'reduced')).toEqual({
      theme: 'system',
      transparency: 'reduced',
    });
  });

  it("ignores a value that is not one of the group's options", () => {
    if (!theme) throw new Error('missing group');
    expect(withOption(DEFAULT_APPEARANCE_CHOICE, theme, 'reduced')).toBe(DEFAULT_APPEARANCE_CHOICE);
  });
});
