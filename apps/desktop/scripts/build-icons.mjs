/**
 * Draws the app icon files from resources/icon/*.svg. Run it on macOS (it needs iconutil) after
 * changing a drawing: `yarn workspace @mdconnect/desktop icons`. Electron draws the SVGs, so no
 * image library is needed.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { app, BrowserWindow } from 'electron';

const ICONS = join(import.meta.dirname, '../resources/icon');
const FAVICON = join(import.meta.dirname, '../../web/public/favicon.svg');
/** At this size and below, the fine lines blur, so the simpler drawing is used. */
const LARGEST_SMALL_SIZE = 32;
/** macOS expects an empty margin around the icon. Windows and Linux icons fill their square. */
const MAC_VIEW = '0 0 1024 1024';
const FULL_VIEW = '84 84 856 856';

/** Draws an icon and returns its PNG file and its RGBA pixels. */
async function draw(window, size, viewBox) {
  const name = size <= LARGEST_SMALL_SIZE ? 'icon-small.svg' : 'icon.svg';
  const svg = readFileSync(join(ICONS, name), 'utf8').replace(MAC_VIEW, viewBox);
  const url = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  const { png, rgba } = await window.webContents.executeJavaScript(`(async () => {
    const image = new Image(${size}, ${size});
    image.src = ${JSON.stringify(url)};
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = ${size};
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, ${size}, ${size});
    return {
      png: canvas.toDataURL('image/png').split(',')[1],
      rgba: Array.from(context.getImageData(0, 0, ${size}, ${size}).data),
    };
  })()`);
  return { size, png: Buffer.from(png, 'base64'), rgba };
}

/** An image of an .ico file as a 32-bit bitmap: bottom row first, BGRA, then an empty mask. */
function bitmap({ size, rgba }) {
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0);
  header.writeInt32LE(size, 4);
  header.writeInt32LE(size * 2, 8);
  header.writeUInt16LE(1, 12);
  header.writeUInt16LE(32, 14);
  const pixels = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const from = (y * size + x) * 4;
      const to = ((size - 1 - y) * size + x) * 4;
      pixels.set([rgba[from + 2], rgba[from + 1], rgba[from], rgba[from + 3]], to);
    }
  }
  const maskRowBytes = Math.ceil(size / 32) * 4;
  return Buffer.concat([header, pixels, Buffer.alloc(maskRowBytes * size)]);
}

/** An .ico file. Only the 256 px image is a PNG: old parts of Windows read bitmaps only. */
function ico(images) {
  const bodies = images.map((image) => (image.size === 256 ? image.png : bitmap(image)));
  const directory = Buffer.alloc(6 + images.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(images.length, 4);
  let offset = directory.length;
  images.forEach(({ size }, index) => {
    const entry = 6 + index * 16;
    directory.writeUInt8(size % 256, entry);
    directory.writeUInt8(size % 256, entry + 1);
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(bodies[index].length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += bodies[index].length;
  });
  return Buffer.concat([directory, ...bodies]);
}

async function buildMac(window) {
  const folder = mkdtempSync(join(tmpdir(), 'mdconnect-icon-'));
  const iconset = join(folder, 'icon.iconset');
  mkdirSync(iconset);
  for (const points of [16, 32, 128, 256, 512]) {
    for (const scale of [1, 2]) {
      const { png } = await draw(window, points * scale, MAC_VIEW);
      const suffix = scale === 2 ? '@2x' : '';
      writeFileSync(join(iconset, `icon_${points}x${points}${suffix}.png`), png);
    }
  }
  execFileSync('iconutil', ['-c', 'icns', iconset, '-o', join(ICONS, 'icon.icns')]);
  rmSync(folder, { recursive: true });
}

async function buildWindows(window) {
  const images = [];
  for (const size of [16, 24, 32, 48, 64, 128, 256]) {
    images.push(await draw(window, size, FULL_VIEW));
  }
  writeFileSync(join(ICONS, 'icon.ico'), ico(images));
}

async function buildLinux(window) {
  const folder = join(ICONS, 'linux');
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder);
  for (const size of [16, 24, 32, 48, 64, 128, 256, 512]) {
    const { png } = await draw(window, size, FULL_VIEW);
    writeFileSync(join(folder, `${size}x${size}.png`), png);
  }
}

/** Browser tabs show the icon at 16 to 32 px, so the web app gets the simpler drawing. */
function buildFavicon() {
  mkdirSync(join(FAVICON, '..'), { recursive: true });
  const svg = readFileSync(join(ICONS, 'icon-small.svg'), 'utf8').replace(MAC_VIEW, FULL_VIEW);
  writeFileSync(FAVICON, svg);
}

async function buildAll() {
  const window = new BrowserWindow({ show: false });
  await window.loadURL('data:text/html,');
  await buildMac(window);
  await buildWindows(window);
  await buildLinux(window);
  buildFavicon();
}

// Not awaited: Electron gets ready only once this module has finished loading.
app
  .whenReady()
  .then(buildAll)
  .then(
    () => {
      app.exit(0);
    },
    (error) => {
      console.error(error);
      app.exit(1);
    },
  );
