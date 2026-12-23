import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

const desktop = join(import.meta.dirname, '../..');
const builderConfig = readFileSync(join(desktop, 'electron-builder.yml'), 'utf8');
const icon = (path: string) => readFileSync(join(desktop, 'resources/icon', path));

/** The four-letter types of the images in an .icns file. */
function icnsTypes(file: Buffer): string[] {
  const types: string[] = [];
  for (let at = 8; at < file.length; at += file.readUInt32BE(at + 4)) {
    types.push(file.toString('latin1', at, at + 4));
  }
  return types;
}

/** The widths of the images in an .ico file, which writes 256 as 0. */
function icoSizes(file: Buffer): number[] {
  return Array.from(
    { length: file.readUInt16LE(4) },
    (_, index) => file.readUInt8(6 + index * 16) || 256,
  );
}

describe('desktop-shell: "App icon"', () => {
  it('gives macOS every size, from the menu bar to a Retina Finder', () => {
    expect(builderConfig).toMatch(/^mac:\n(?: {2}.*\n)*? {2}icon: resources\/icon\/icon\.icns$/mu);
    const file = icon('icon.icns');
    expect(file.toString('latin1', 0, 4)).toBe('icns');
    expect(icnsTypes(file)).toEqual(
      expect.arrayContaining(['ic07', 'ic08', 'ic09', 'ic10', 'ic11', 'ic12', 'ic13', 'ic14']),
    );
  });

  it('gives Windows every size, from the title bar to large icons', () => {
    expect(builderConfig).toMatch(/^win:\n(?: {2}.*\n)*? {2}icon: resources\/icon\/icon\.ico$/mu);
    expect(icoSizes(icon('icon.ico'))).toEqual([16, 24, 32, 48, 64, 128, 256]);
  });

  it('gives Linux one PNG for each size, named after it', () => {
    expect(builderConfig).toMatch(/^linux:\n(?: {2}.*\n)*? {2}icon: resources\/icon\/linux$/mu);
    const names = readdirSync(join(desktop, 'resources/icon/linux'));
    expect(names).toHaveLength(8);
    for (const name of names) {
      const png = icon(`linux/${name}`);
      const size = `${String(png.readUInt32BE(16))}x${String(png.readUInt32BE(20))}`;
      expect(name).toBe(`${size}.png`);
    }
  });

  it('ships the PNG that the Linux window loads', () => {
    const imported = /from '\.\.\/\.\.\/(resources\/icon\/[^']+)\?asset'/u.exec(
      readFileSync(join(import.meta.dirname, 'index.ts'), 'utf8'),
    );
    expect(imported?.[1]).toBeDefined();
    expect(builderConfig).toContain(`\n  - ${String(imported?.[1])}\n`);
  });
});
