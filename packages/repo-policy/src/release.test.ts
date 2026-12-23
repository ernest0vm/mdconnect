import { describe, expect, it } from 'vitest';

import { installers, releaseNotes } from './release';
import { readRootFile } from './repo';

const CHANGELOG = `# Changelog

Intro.

## [Unreleased]

### Added

- Thing without a version yet.

## [0.2.0] - 2027-01-02

### Added

- Newer thing.

## [0.1.0] - 2026-11-10

### Added

- First thing, with a [link](https://example.com).

### Fixed

- A bug.
`;

describe('installers (desktop-releases: "Tell the files apart")', () => {
  it('names the version, system and architecture of each file', () => {
    expect(installers('0.1.0')).toEqual({
      macOS: ['mdconnect-0.1.0-mac-arm64.dmg', 'mdconnect-0.1.0-mac-x64.dmg'],
      Windows: ['mdconnect-0.1.0-windows-x64.exe'],
      Linux: ['mdconnect-0.1.0-linux-x86_64.AppImage', 'mdconnect-0.1.0-linux-amd64.deb'],
    });
  });

  it('matches the names set in electron-builder.yml', () => {
    const config = readRootFile('apps/desktop/electron-builder.yml');
    const names = [...config.matchAll(/^ {2}artifactName: (.+)$/gmu)].map((match) => match[1]);
    expect(names).toEqual([
      '${productName}-${version}-mac-${arch}.${ext}',
      '${productName}-${version}-windows-${arch}.${ext}',
      '${productName}-${version}-linux-${arch}.${ext}',
    ]);
    expect(config).toMatch(/^productName: mdconnect$/mu);
  });
});

describe('releaseNotes', () => {
  const notes = releaseNotes({ tag: 'v0.1.0', version: '0.1.0', changelog: CHANGELOG });

  it('lists the changes of its version only (desktop-releases: "Read the notes")', () => {
    expect(notes).toContain('- First thing, with a [link](https://example.com).');
    expect(notes).toContain('### Fixed\n\n- A bug.');
    expect(notes).not.toContain('Newer thing');
    expect(notes).not.toContain('## [0.1.0]');
  });

  it('stops at the next version', () => {
    const newer = releaseNotes({ tag: 'v0.2.0', version: '0.2.0', changelog: CHANGELOG });
    expect(newer).toContain('Newer thing');
    expect(newer).not.toContain('First thing');
    expect(newer).not.toContain('without a version yet');
  });

  it('names every installer and says that they are unsigned', () => {
    for (const file of Object.values(installers('0.1.0')).flat()) expect(notes).toContain(file);
    expect(notes).toMatch(/unsigned/u);
    expect(notes).toContain('/blob/v0.1.0/docs/platform-setup.md');
  });

  it('reads a changelog with Windows line endings', () => {
    const changelog = CHANGELOG.replaceAll('\n', '\r\n');
    expect(releaseNotes({ tag: 'v0.1.0', version: '0.1.0', changelog })).toBe(notes);
  });

  it('refuses a tag that is not the version of the app', () => {
    expect(() => releaseNotes({ tag: 'v0.2.0', version: '0.1.0', changelog: CHANGELOG })).toThrow(
      'The tag v0.2.0 does not match the app, whose version is 0.1.0.',
    );
  });

  it.each([
    ['no section', '# Changelog\n'],
    [
      'an empty section',
      '## [0.1.0] - 2026-11-10\n\n### Added\n\n## [0.0.9] - 2026-01-01\n\n- x\n',
    ],
  ])(
    'refuses a version with %s (desktop-releases: "Version without changes listed")',
    (_, text) => {
      expect(() => releaseNotes({ tag: 'v0.1.0', version: '0.1.0', changelog: text })).toThrow(
        'CHANGELOG.md lists no changes for 0.1.0.',
      );
    },
  );
});
