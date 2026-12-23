/** Color contrast as WCAG 2.2 defines it (success criterion 1.4.3). */

/** An sRGB color with channels from 0 to 255. */
export interface Color {
  readonly red: number;
  readonly green: number;
  readonly blue: number;
}

/** One point behind a text. */
export interface Background {
  /** Its color on the screen. */
  readonly drawn: Color;
  /** Its color if nothing around the text were see-through: `drawn` unless it fades with the text. */
  readonly solid: Color;
}

const NORMAL_TEXT_RATIO = 4.5;
const LARGE_TEXT_RATIO = 3;
/** 18 pt, and 14 pt for bold text, in CSS pixels. */
const LARGE_TEXT_PX = 24;
const LARGE_BOLD_TEXT_PX = (14 * 96) / 72;
const BOLD_WEIGHT = 700;

function relativeLuminance({ red, green, blue }: Color): number {
  const linear = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

export function contrastRatio(one: Color, other: Color): number {
  const [lighter, darker] = [relativeLuminance(one), relativeLuminance(other)].sort(
    (a, b) => b - a,
  ) as [number, number];
  return (lighter + 0.05) / (darker + 0.05);
}

/** The text's color on the screen: it covers the solid background, and then both fade together. */
function drawnText(text: Color, opacity: number, { drawn, solid }: Background): Color {
  const channel = (name: keyof Color) => drawn[name] + opacity * (text[name] - solid[name]);
  return { red: channel('red'), green: channel('green'), blue: channel('blue') };
}

/** The contrast of the text where its background makes it hardest to read. */
export function lowestContrast(
  text: Color,
  opacity: number,
  backgrounds: readonly Background[],
): number {
  if (backgrounds.length === 0) throw new Error('The text has no background to compare with');
  return backgrounds.reduce(
    (lowest, back) => Math.min(lowest, contrastRatio(drawnText(text, opacity, back), back.drawn)),
    Infinity,
  );
}

/** The contrast that text of this size and weight needs for level AA. */
export function requiredContrast(fontSizePx: number, fontWeight: number): number {
  const large =
    fontSizePx >= LARGE_TEXT_PX || (fontWeight >= BOLD_WEIGHT && fontSizePx >= LARGE_BOLD_TEXT_PX);
  return large ? LARGE_TEXT_RATIO : NORMAL_TEXT_RATIO;
}
