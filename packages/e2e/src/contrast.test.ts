import { describe, expect, it } from 'vitest';

import { contrastRatio, lowestContrast, requiredContrast } from './contrast';

const BLACK = { red: 0, green: 0, blue: 0 };
const WHITE = { red: 255, green: 255, blue: 255 };
const gray = (level: number) => ({ red: level, green: level, blue: level });
const still = (color: typeof WHITE) => ({ drawn: color, solid: color });

describe('contrastRatio', () => {
  it('goes from 1:1 to 21:1, in either order', () => {
    expect(contrastRatio(WHITE, WHITE)).toBe(1);
    expect(contrastRatio(BLACK, WHITE)).toBeCloseTo(21);
    expect(contrastRatio(WHITE, BLACK)).toBeCloseTo(21);
  });

  it('matches the known limit of gray text on white', () => {
    expect(contrastRatio({ red: 0x76, green: 0x76, blue: 0x76 }, WHITE)).toBeCloseTo(4.54, 2);
    expect(contrastRatio({ red: 0x77, green: 0x77, blue: 0x77 }, WHITE)).toBeCloseTo(4.48, 2);
  });
});

describe('lowestContrast (browser-tests: "Faint text over glass")', () => {
  it('takes the background that is hardest to read against', () => {
    expect(lowestContrast(BLACK, 1, [still(WHITE), still(gray(128))])).toBeCloseTo(
      contrastRatio(BLACK, gray(128)),
    );
  });

  it('mixes see-through text with the background behind it', () => {
    expect(lowestContrast(BLACK, 0, [still(WHITE)])).toBe(1);
    expect(lowestContrast(BLACK, 0.5, [still(WHITE)])).toBeCloseTo(
      contrastRatio(gray(127.5), WHITE),
    );
  });

  it('fades the text together with the background it is on', () => {
    // Black on #787878, both at 80% over white.
    const faded = { drawn: gray(147), solid: gray(120) };
    expect(lowestContrast(BLACK, 0.8, [faded])).toBeCloseTo(contrastRatio(gray(51), gray(147)));
  });

  it('refuses to judge text without a background', () => {
    expect(() => lowestContrast(BLACK, 1, [])).toThrow(/background/);
  });
});

describe('requiredContrast', () => {
  it.each([
    { px: 16, weight: 400, ratio: 4.5 },
    { px: 23.9, weight: 400, ratio: 4.5 },
    { px: 24, weight: 400, ratio: 3 },
    { px: 18.7, weight: 700, ratio: 3 },
    { px: 18, weight: 700, ratio: 4.5 },
  ])('asks $ratio:1 of $px px text at weight $weight', ({ px, weight, ratio }) => {
    expect(requiredContrast(px, weight)).toBe(ratio);
  });
});
