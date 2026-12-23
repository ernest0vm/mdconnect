import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { buildLabel } from './about-view';

describe('buildLabel (app-menu: "About")', () => {
  it('shows the short commit of the build', () => {
    expect(buildLabel('0123456789abcdef0123', en)).toBe('Build 0123456789ab');
  });

  it('says it is a development build when there is no commit', () => {
    expect(buildLabel('', en)).toBe('Development build');
  });
});

describe('the version line (app-menu: "About")', () => {
  it('names the version', () => {
    expect(en.about.version('0.1.0')).toBe('Version 0.1.0');
  });
});
