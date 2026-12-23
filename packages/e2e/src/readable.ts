import type { Page } from '@playwright/test';

import { type Background, type Color, lowestContrast, requiredContrast } from './contrast';

/** Text as the page declares it, with the places where it is in view. */
interface DrawnText {
  readonly text: string;
  readonly color: Color;
  /** The color's own transparency times that of every element around it. */
  readonly opacity: number;
  readonly fontSizePx: number;
  readonly fontWeight: number;
  readonly boxes: readonly Box[];
}

interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Leaves the backgrounds as they are and takes out the text and its selection, without a fade. */
const HIDE_TEXT = `*, *::before, *::after {
  transition: none !important;
  animation: none !important;
  color: transparent !important;
  -webkit-text-fill-color: transparent !important;
  text-decoration-color: transparent !important;
  text-shadow: none !important;
}
::selection {
  background: transparent !important;
  color: transparent !important;
}`;

const SEE_THROUGH = 'data-e2e-see-through';
/** Just under 1, so each element keeps its place in the stack. */
const MAKE_SOLID = `[${SEE_THROUGH}] { opacity: 0.999 !important; }`;

/**
 * The texts at these selectors whose contrast with the background drawn behind them is too low, one
 * line for each. For what axe can't decide: text over gradients and translucent surfaces.
 */
export async function faintTexts(page: Page, selectors: readonly string[]): Promise<string[]> {
  const texts = await page.evaluate(readDrawnTexts, selectors);
  if (texts.length === 0) return [];
  const backgrounds = await page.evaluate(readBackgrounds, {
    ...(await screenshotsWithoutText(page, selectors)),
    boxes: texts.map(({ boxes }) => boxes),
  });
  return texts.flatMap(({ text, color, opacity, fontSizePx, fontWeight, boxes: [box] }, index) => {
    const contrast = lowestContrast(color, opacity, backgrounds[index] ?? []);
    const required = requiredContrast(fontSizePx, fontWeight);
    if (contrast >= required) return [];
    return [
      `contrast ${contrast.toFixed(2)}:1, needs ${required}:1: "${text}" at ${Math.round(box?.x ?? 0)},${Math.round(box?.y ?? 0)}`,
    ];
  });
}

/** The page without its text: as it is, and with nothing see-through around these selectors. */
async function screenshotsWithoutText(page: Page, selectors: readonly string[]) {
  const take = async (css: string) => {
    const style = await page.addStyleTag({ content: css });
    try {
      return (await page.screenshot({ scale: 'css' })).toString('base64');
    } finally {
      await style.evaluate((element) => {
        (element as HTMLStyleElement).remove();
      });
    }
  };
  const drawn = await take(HIDE_TEXT);
  await page.evaluate(markSeeThrough, { selectors, mark: SEE_THROUGH });
  try {
    return { drawn, solid: await take(HIDE_TEXT + MAKE_SOLID) };
  } finally {
    await page.evaluate((mark) => {
      for (const element of document.querySelectorAll(`[${mark}]`)) element.removeAttribute(mark);
    }, SEE_THROUGH);
  }
}

/** Runs in the page: marks what is see-through among these elements and all that is around them. */
function markSeeThrough({
  selectors,
  mark,
}: {
  readonly selectors: readonly string[];
  readonly mark: string;
}): void {
  for (const selector of selectors) {
    let element = document.querySelector(selector);
    while (element !== null) {
      if (Number(getComputedStyle(element).opacity) < 1) element.setAttribute(mark, '');
      element = element.parentElement;
    }
  }
}

/** Runs in the page. */
function readDrawnTexts(selectors: readonly string[]): DrawnText[] {
  const canvas = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  if (canvas === null) throw new Error('This browser has no canvas');

  // The canvas turns any CSS color, such as oklch(), into sRGB.
  const toRgba = (color: string) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
    const [red = 0, green = 0, blue = 0, alpha = 0] = canvas.getImageData(0, 0, 1, 1).data;
    return { color: { red, green, blue }, alpha: alpha / 255 };
  };
  const opacityOf = (element: Element | null): number =>
    element === null
      ? 1
      : Number(getComputedStyle(element).opacity) * opacityOf(element.parentElement);
  // Text in a field is not in the document, so take the field's inside.
  const fieldBox = (field: Element, style: CSSStyleDeclaration): DOMRect => {
    const box = field.getBoundingClientRect();
    const inset = (side: 'Left' | 'Right' | 'Top' | 'Bottom') =>
      Number.parseFloat(style[`padding${side}`]) + Number.parseFloat(style[`border${side}Width`]);
    const [left, top] = [inset('Left'), inset('Top')];
    return new DOMRect(
      box.x + left,
      box.y + top,
      box.width - left - inset('Right'),
      box.height - top - inset('Bottom'),
    );
  };
  const textBoxes = (element: Element): DOMRect[] =>
    [...element.childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim() !== '')
      .flatMap((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return [...range.getClientRects()];
      });
  // Whole, not cut by a scrolled panel or the window.
  const uncut = (element: Element, box: DOMRect): boolean => {
    const { parentElement: parent } = element;
    if (parent === null) return true;
    const edge = parent.getBoundingClientRect();
    const cut =
      getComputedStyle(parent).overflow !== 'visible' &&
      (box.top < edge.top ||
        box.bottom > edge.bottom ||
        box.left < edge.left ||
        box.right > edge.right);
    return !cut && uncut(parent, box);
  };
  const uncovered = (element: Element, box: DOMRect) =>
    [
      [box.left + 1, box.top + 1],
      [box.right - 1, box.bottom - 1],
    ].every(([x = 0, y = 0]) => {
      const front = document.elementFromPoint(x, y);
      return front !== null && (element.contains(front) || front.contains(element));
    });

  return selectors.flatMap((selector) => {
    const element = document.querySelector(selector);
    if (element === null) return [];
    const style = getComputedStyle(element);
    const isField = element.matches('input, select, textarea');
    const boxes = (isField ? [fieldBox(element, style)] : textBoxes(element))
      .filter(
        (box) =>
          box.width >= 2 && box.height >= 2 && uncut(element, box) && uncovered(element, box),
      )
      .map(({ x, y, width, height }) => ({ x, y, width, height }));
    if (boxes.length === 0) return [];
    const { color, alpha } = toRgba(style.color);
    return [
      {
        text: (isField ? (element as HTMLInputElement).value : element.textContent).trim(),
        color,
        opacity: alpha * opacityOf(element),
        fontSizePx: Number.parseFloat(style.fontSize),
        fontWeight: Number(style.fontWeight),
        boxes,
      },
    ];
  });
}

/** Runs in the page: the different colors of the screenshots inside each text's boxes. */
async function readBackgrounds({
  drawn,
  solid,
  boxes,
}: {
  readonly drawn: string;
  readonly solid: string;
  readonly boxes: readonly (readonly Box[])[];
}): Promise<Background[][]> {
  const pixelReader = async (png: string) => {
    const image = new Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d', {
      willReadFrequently: true,
    });
    if (canvas === null) throw new Error('This browser has no canvas');
    canvas.drawImage(image, 0, 0);
    return ({ x, y, width, height }: Box): Color[] => {
      const [left, top] = [Math.ceil(x), Math.ceil(y)];
      const [right, bottom] = [Math.floor(x + width), Math.floor(y + height)];
      const { data } = canvas.getImageData(
        left,
        top,
        Math.max(1, right - left),
        Math.max(1, bottom - top),
      );
      return Array.from({ length: data.length / 4 }, (_, pixel) => ({
        red: data[pixel * 4] ?? 0,
        green: data[pixel * 4 + 1] ?? 0,
        blue: data[pixel * 4 + 2] ?? 0,
      }));
    };
  };
  const [drawnIn, solidIn] = await Promise.all([pixelReader(drawn), pixelReader(solid)]);

  const backgroundsIn = (box: Box): Background[] => {
    const solidColors = solidIn(box);
    return drawnIn(box).map((color, pixel) => ({
      drawn: color,
      solid: solidColors[pixel] ?? color,
    }));
  };
  const different = (backgrounds: readonly Background[]) => [
    ...new Map(
      backgrounds.map((background) => [
        Object.values(background.drawn).concat(Object.values(background.solid)).join(),
        background,
      ]),
    ).values(),
  ];
  return boxes.map((textBoxes) => different(textBoxes.flatMap(backgroundsIn)));
}
