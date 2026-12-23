import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

const builderConfig = readFileSync(join(import.meta.dirname, '../../electron-builder.yml'), 'utf8');

/** The lines of a top-level YAML block, such as `mac:`, up to the next top-level key. */
function topLevelBlock(text: string, key: string): string {
  const lines = text.split('\n');
  const start = lines.indexOf(`${key}:`);
  if (start < 0) return '';
  const end = lines.findIndex((line, index) => index > start && /^\S/u.test(line));
  return lines.slice(start + 1, end < 0 ? undefined : end).join('\n');
}

/**
 * Electron already ships a folder for each of its languages, named its own way. The texts must go
 * in those: with both `pt_BR.lproj` and `pt-BR.lproj`, macOS reads the first and finds no reason.
 */
const ELECTRON_NAMES: Readonly<Record<string, string>> = {
  'es-419': 'es_419',
  'es-ES': 'es',
  'pt-BR': 'pt_BR',
  'pt-PT': 'pt_PT',
  'zh-Hans': 'zh_CN',
  'zh-Hant': 'zh_TW',
};

const folderOf = (tag: string) => `${ELECTRON_NAMES[tag] ?? tag}.lproj`;

describe('macOS packaging (desktop-shell: "macOS asks once")', () => {
  it('declares why the app uses the audio input, so macOS asks instead of quitting the app', () => {
    const mac = topLevelBlock(builderConfig, 'mac');
    expect(mac).toMatch(
      /^ {2}extendInfo:\n(?: {4}.*\n)*? {4}NSMicrophoneUsageDescription: .{20,}/mu,
    );
  });

  it('says so in every language of the app (app-language: "Everything the app says")', () => {
    expect(topLevelBlock(builderConfig, 'mac')).toMatch(
      /^ {2}extraResources:\n {4}- from: resources\/mac\n {6}to: \.$/mu,
    );
    const folder = join(import.meta.dirname, '../../resources/mac');
    const catalogs = join(
      import.meta.dirname,
      '../../../../packages/app/src/features/language/messages',
    );
    const languages = readdirSync(catalogs)
      .filter((file) => !file.endsWith('.test.ts'))
      .map((file) => file.replace(/\.ts$/u, ''));
    expect(readdirSync(folder).sort()).toEqual(languages.map(folderOf).sort());

    const reasons = languages.map((tag) =>
      readFileSync(join(folder, folderOf(tag), 'InfoPlist.strings'), 'utf8'),
    );
    for (const reason of reasons) {
      expect(reason).toMatch(/^NSMicrophoneUsageDescription = "[^"\n]*MiniDisc[^"\n]*";\n$/u);
    }
  });
});
