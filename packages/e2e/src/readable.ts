import type { Page } from '@playwright/test';

import { type Color, lowestContrast, requiredContrast } from './contrast';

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

/**
 * The texts at these selectors whose contrast with the background drawn behind them is too low, one
 * line for each. For what axe can't decide: text over gradients and translucent surfaces.
 */
export async function faintTexts(page: Page, selectors: readonly string[]): Promise<string[]> {
  const texts = await page.evaluate(readDrawnTexts, selectors);
  if (texts.length === 0) return [];
  const hidden = await page.addStyleTag({ content: HIDE_TEXT });
  const screenshot = await page.screenshot({ scale: 'css' });
  await hidden.evaluate((style) => {
    (style as HTMLStyleElement).remove();
  });
  const backgrounds = await page.evaluate(readBackgrounds, {
    png: screenshot.toString('base64'),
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

/** Runs in the page: the different colors of the screenshot inside each text's boxes. */
async function readBackgrounds({
  png,
  boxes,
}: {
  readonly png: string;
  readonly boxes: readonly (readonly Box[])[];
}): Promise<Color[][]> {
  const image = new Image();
  image.src = `data:image/png;base64,${png}`;
  await image.decode();
  const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d', {
    willReadFrequently: true,
  });
  if (canvas === null) throw new Error('This browser has no canvas');
  canvas.drawImage(image, 0, 0);

  const colorsIn = ({ x, y, width, height }: Box): number[] => {
    const [left, top] = [Math.ceil(x), Math.ceil(y)];
    const [right, bottom] = [Math.floor(x + width), Math.floor(y + height)];
    const { data } = canvas.getImageData(
      left,
      top,
      Math.max(1, right - left),
      Math.max(1, bottom - top),
    );
    return Array.from(
      { length: data.length / 4 },
      (_, pixel) =>
        ((data[pixel * 4] ?? 0) << 16) |
        ((data[pixel * 4 + 1] ?? 0) << 8) |
        (data[pixel * 4 + 2] ?? 0),
    );
  };
  return boxes.map((textBoxes) =>
    [...new Set(textBoxes.flatMap(colorsIn))].map((rgb) => ({
      red: rgb >> 16,
      green: (rgb >> 8) & 0xff,
      blue: rgb & 0xff,
    })),
  );
}
