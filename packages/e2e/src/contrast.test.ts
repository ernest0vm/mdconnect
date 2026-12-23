import { describe, expect, it } from 'vitest';

import { contrastRatio, lowestContrast, requiredContrast } from './contrast';

const BLACK = { red: 0, green: 0, blue: 0 };
const WHITE = { red: 255, green: 255, blue: 255 };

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
    expect(lowestContrast(BLACK, 1, [WHITE, { red: 128, green: 128, blue: 128 }])).toBeCloseTo(
      contrastRatio(BLACK, { red: 128, green: 128, blue: 128 }),
    );
  });

  it('mixes see-through text with the background behind it', () => {
    expect(lowestContrast(BLACK, 0, [WHITE])).toBe(1);
    expect(lowestContrast(BLACK, 0.5, [WHITE])).toBeCloseTo(
      contrastRatio({ red: 127.5, green: 127.5, blue: 127.5 }, WHITE),
    );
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
