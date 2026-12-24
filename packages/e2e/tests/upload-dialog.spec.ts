import type { Locator, Page } from '@playwright/test';

import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, test } from '../src/test';
import { claimedFlac, lp2Wav, silentWav, taggedWav } from '../src/wav';

const ENCODER = 'https://atrac.minidisc.wiki/**';

interface Song {
  readonly name: string;
  readonly mimeType: string;
  readonly buffer: Buffer;
}

const song = (name: string, buffer = silentWav(1)): Song => ({
  name,
  mimeType: 'audio/wav',
  buffer,
});

/** A song that says it lasts this long. */
const longSong = (seconds: number): Song => ({
  name: 'long.flac',
  mimeType: 'audio/flac',
  buffer: claimedFlac(seconds),
});

/** Presses a button that opens the file chooser, and chooses these files. */
async function choose(page: Page, button: Locator, files: Song[]): Promise<void> {
  const choosing = page.waitForEvent('filechooser');
  await button.click();
  await (await choosing).setFiles(files);
}

/** Opens Add tracks with these files. */
async function addTracks(page: Page, ...files: Song[]): Promise<Locator> {
  await choose(page, page.getByRole('button', { name: 'Add tracks' }), files);
  return page.getByRole('dialog', { name: 'Add tracks' });
}

const title = (dialog: Locator, track: number) =>
  dialog.getByRole('textbox', { name: `Title of track ${track}`, exact: true });
const fullWidthTitle = (dialog: Locator, track: number) =>
  dialog.getByRole('textbox', { name: `Full-width title of track ${track}` });
const row = (dialog: Locator, track: number) =>
  dialog
    .getByRole('list', { name: 'Tracks to upload' })
    .getByRole('listitem')
    .nth(track - 1);
const titlesFrom = (dialog: Locator) => dialog.getByRole('combobox', { name: 'Track titles from' });
const mode = (dialog: Locator, name: string) => dialog.getByRole('radio', { name, exact: true });
const online = (dialog: Locator) =>
  dialog.getByRole('radio', { name: "Sony's encoder, online", exact: true });
const upload = (dialog: Locator, tracks = 'track') =>
  dialog.getByRole('button', { name: `Upload ${tracks}`, exact: true });
const question = (dialog: Locator) => dialog.getByRole('group', { name: /^Send your files to/ });

/** Chooses LP2 with the online encoder. */
async function chooseOnline(dialog: Locator): Promise<void> {
  await mode(dialog, 'LP2').check();
  await online(dialog).check();
}

test('titles come from the chosen source, except the ones that were typed', async ({ page }) => {
  await connectDemo(page);
  await expectAccessible(page);
  const dialog = await addTracks(
    page,
    song('one.wav', taggedWav({ title: 'Dawn', artist: 'Ana', album: 'Light' })),
    song('two.wav', taggedWav({ title: 'Dusk', artist: 'Ben', album: 'Shade' })),
    song('three.wav'),
  );
  await expect(upload(dialog, '3 tracks')).toBeEnabled();
  await title(dialog, 2).fill('Mine');
  await titlesFrom(dialog).selectOption({ label: 'Artist – Album – Title' });
  await expect(title(dialog, 1)).toHaveValue('Ana - Light - Dawn');
  await expect(title(dialog, 2)).toHaveValue('Mine');
  // A file without tags keeps its name.
  await expect(title(dialog, 3)).toHaveValue('three');
  await titlesFrom(dialog).selectOption({ label: 'File name' });
  await expect(title(dialog, 1)).toHaveValue('one');
  await expectAccessible(page);
});

test('a file added later takes its title from the chosen source', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('one.wav'));
  await titlesFrom(dialog).selectOption({ label: 'Title' });
  await choose(page, dialog.getByRole('button', { name: 'Add more files' }), [
    song('two.wav', taggedWav({ title: 'Dusk', artist: 'Ben', album: 'Shade' })),
  ]);
  await expect(title(dialog, 2)).toHaveValue('Dusk');
});

test('while a file is read the upload waits, and what was typed or chosen stays', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const read = Reflect.get<Blob, 'arrayBuffer'>(Blob.prototype, 'arrayBuffer');
    const continued = new Promise<void>((resolve) => {
      window.continueWork = resolve;
    });
    Blob.prototype.arrayBuffer = async function (this: Blob) {
      await continued;
      return read.call(this);
    };
  });
  await connectDemo(page);
  const tags = { title: 'Dawn', artist: 'Ana', album: 'Light' };
  const dialog = await addTracks(
    page,
    song('one.wav', taggedWav(tags)),
    song('two.wav', taggedWav(tags)),
  );
  await expect(row(dialog, 1)).toContainText('Reading…');
  await expect(upload(dialog, '2 tracks')).toBeDisabled();
  await expect(upload(dialog, '2 tracks')).toHaveAccessibleDescription('Reading the files…');
  await expect(dialog.getByRole('status')).toHaveText('Reading the files…');
  await expectAccessible(page);

  await titlesFrom(dialog).selectOption({ label: 'Title' });
  await title(dialog, 2).fill('Mine');
  await page.evaluate(() => window.continueWork?.());
  await expect(upload(dialog, '2 tracks')).toBeEnabled();
  await expect(title(dialog, 1)).toHaveValue('Dawn');
  await expect(title(dialog, 2)).toHaveValue('Mine');
  await expect(row(dialog, 1)).toContainText('0:01');
  await expect(dialog.getByText('Reading…')).toBeHidden();
});

test('tracks move up and down with their titles, and stop at the ends', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'), song('b.wav'), song('c.wav'));
  await title(dialog, 1).fill('First');
  await dialog.getByRole('button', { name: 'Move track 1 down' }).click();
  await expect(title(dialog, 1)).toHaveValue('b');
  await expect(title(dialog, 2)).toHaveValue('First');
  await expect(row(dialog, 2)).toContainText('a.wav');
  await dialog.getByRole('button', { name: 'Move track 3 up' }).click();
  await expect(title(dialog, 2)).toHaveValue('c');
  await expect(title(dialog, 3)).toHaveValue('First');

  const first = dialog.getByRole('button', { name: 'Move track 1 up' });
  const last = dialog.getByRole('button', { name: 'Move track 3 down' });
  await expect(first).toBeDisabled();
  await expect(last).toBeDisabled();
  await first.press('Enter');
  await last.press('Enter');
  await expect(title(dialog, 1)).toHaveValue('b');
  await expect(title(dialog, 3)).toHaveValue('First');
});

test('more files go after the others, and what is not audio is named', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'));
  await title(dialog, 1).fill('Mine');
  const more = dialog.getByRole('button', { name: 'Add more files' });
  const notes = { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('x') };
  await choose(page, more, [song('b.wav'), notes]);
  await expect(upload(dialog, '2 tracks')).toBeEnabled();
  await expect(title(dialog, 1)).toHaveValue('Mine');
  await expect(title(dialog, 2)).toHaveValue('b');
  const refused = dialog.getByRole('status').filter({ hasText: 'Not audio, so not added:' });
  await expect(refused).toContainText('notes.txt');
  await expectAccessible(page);

  // The same file can be added again, and the notice is about the last choice.
  await choose(page, more, [song('b.wav')]);
  await expect(title(dialog, 3)).toHaveValue('b');
  await expect(refused).toBeHidden();
});

test('full-width titles are kept while they are hidden', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'), song('b.wav'));
  const shown = dialog.getByRole('checkbox', { name: 'Full-width titles' });
  await expect(shown).toBeChecked();
  await fullWidthTitle(dialog, 2).pressSequentially('夜明け');
  await expect(fullWidthTitle(dialog, 2)).toBeFocused();
  await expect(fullWidthTitle(dialog, 1)).toHaveValue('');
  await shown.uncheck();
  await expect(fullWidthTitle(dialog, 2)).toBeHidden();
  await expectAccessible(page);
  await shown.check();
  await expect(fullWidthTitle(dialog, 2)).toHaveValue('夜明け');

  // This choice is shared with Settings, so it holds even if nothing is uploaded.
  await shown.uncheck();
  await dialog.getByRole('button', { name: 'Cancel' }).last().click();
  await expect(dialog).toBeHidden();
  await addTracks(page, song('a.wav'));
  await expect(shown).not.toBeChecked();
});

test('a file that cannot be uploaded says why and does not count', async ({ page }) => {
  await connectDemo(page);
  const broken = song('broken.wav', Buffer.from('not audio at all'));
  const dialog = await addTracks(page, broken, song('a.wav'));
  await expect(row(dialog, 1)).toContainText('Will be skipped: it could not be decoded');
  await expect(row(dialog, 2)).not.toContainText('Will be skipped');
  await expect(upload(dialog)).toBeEnabled();
  await expectAccessible(page);

  await dialog.getByRole('button', { name: 'Remove track 2' }).click();
  const nothing = upload(dialog, '0 tracks');
  await expect(nothing).toBeDisabled();
  await expect(nothing).toHaveAccessibleDescription('Add at least one track that can be uploaded.');
  await nothing.press('Enter');
  await expect(dialog).toBeVisible();
});

test('says when the tracks do not fit, and when a mode makes them fit', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, longSong(5 * 60));
  await expect(row(dialog, 1)).toContainText('5:00');
  await expect(upload(dialog)).toBeDisabled();
  await expect(upload(dialog)).toHaveAccessibleDescription(/^The tracks do not fit/);
  await expect(dialog.getByRole('meter', { name: 'Time needed on the disc' })).toBeVisible();
  await expectAccessible(page);
  await mode(dialog, 'LP4').check();
  await expect(upload(dialog)).toBeEnabled();
  await expect(dialog.getByText(/^The tracks do not fit/)).toBeHidden();
});

test('says that long titles will be shortened', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'));
  const notice = dialog.getByText(/^Some titles do not fit/);
  await expect(upload(dialog)).toBeEnabled();
  await expect(notice).toBeHidden();
  await title(dialog, 1).fill('x'.repeat(2000));
  await expect(notice).toBeVisible();
  await expect(upload(dialog)).toBeEnabled();
  await expectAccessible(page);
});

test('the encoder is a choice of the long-play modes', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'));
  await expect(online(dialog)).toBeHidden();
  await mode(dialog, 'LP4').check();
  await expect(dialog.getByRole('radio', { name: 'Built-in, offline' })).toBeChecked();
  await expect(dialog.getByText(/^The built-in encoder works offline/)).toBeVisible();
  await online(dialog).check();
  await expect(dialog.getByText(/^Your audio files are sent to atrac/)).toBeVisible();
  await expectAccessible(page);
  await mode(dialog, 'SP').check();
  await expect(online(dialog)).toBeHidden();
  await mode(dialog, 'LP2').check();
  await expect(online(dialog)).toBeChecked();
});

test('another choice of mode or encoder takes back the question', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'), song('b.wav'));
  await expect(upload(dialog, '2 tracks')).toBeEnabled();
  await chooseOnline(dialog);
  await upload(dialog, '2 tracks').click();
  await expect(question(dialog)).toContainText('Your 2 files are uploaded there');
  await expect(upload(dialog, '2 tracks')).toBeDisabled();
  await mode(dialog, 'LP4').check();
  await expect(question(dialog)).toBeHidden();
  await upload(dialog, '2 tracks').click();
  await expect(question(dialog)).toBeVisible();
  await dialog.getByRole('radio', { name: 'Built-in, offline' }).check();
  await online(dialog).check();
  await expect(question(dialog)).toBeHidden();
  await expect(upload(dialog, '2 tracks')).toBeEnabled();
});

test('the question follows the list of files', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('ready.wav', lp2Wav()), song('a.wav'), song('b.wav'));
  await expect(row(dialog, 1)).toContainText('Already LP2');
  await expectAccessible(page);
  await chooseOnline(dialog);
  await upload(dialog, '3 tracks').click();
  // A file that is already encoded is not sent.
  await expect(question(dialog)).toContainText('Your 2 files are uploaded there');
  await dialog.getByRole('button', { name: 'Remove track 3' }).click();
  await expect(question(dialog)).toContainText('Your file is uploaded there');
  await choose(page, dialog.getByRole('button', { name: 'Add more files' }), [
    longSong(6 * 60 * 60),
  ]);
  const agree = dialog.getByRole('button', { name: 'Send and upload' });
  await expect(agree).toBeDisabled();
  await dialog.getByRole('button', { name: 'Remove track 3' }).click();
  await expect(agree).toBeEnabled();
  await dialog.getByRole('button', { name: 'Remove track 2' }).click();
  await expect(question(dialog)).toBeHidden();
  await expect(upload(dialog)).toBeEnabled();
});

test('files are sent once the user agrees, and the choices are remembered', async ({ page }) => {
  const sent: string[] = [];
  await page.route(ENCODER, async (route) => {
    sent.push(route.request().url());
    await route.fulfill({
      headers: {
        'access-control-allow-origin': '*',
        'cross-origin-resource-policy': 'cross-origin',
      },
      contentType: 'audio/wav',
      body: lp2Wav(),
    });
  });
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'));
  await expect(upload(dialog)).toBeEnabled();
  await chooseOnline(dialog);
  await titlesFrom(dialog).selectOption({ label: 'Artist – Title' });
  await dialog.getByRole('checkbox', { name: 'Use ReplayGain' }).check();
  await upload(dialog).click();
  await expect(question(dialog)).toBeVisible();
  expect(sent).toEqual([]);
  await dialog.getByRole('button', { name: 'Send and upload' }).click();
  const finished = page.getByRole('dialog', { name: 'Upload finished' });
  await expect(finished).toContainText('1 track uploaded.', { timeout: 20_000 });
  expect(sent).toEqual(['https://atrac.minidisc.wiki/transcode?type=LP2&applyReplaygain=true']);
  await finished.getByRole('button', { name: 'Done' }).click();

  await addTracks(page, song('b.wav'));
  await expect(mode(dialog, 'LP2')).toBeChecked();
  await expect(online(dialog)).toBeChecked();
  await expect(titlesFrom(dialog)).toHaveValue('artist-title');
  await expect(dialog.getByRole('checkbox', { name: 'Use ReplayGain' })).toBeChecked();
  // It asks only once.
  await expect(upload(dialog)).toBeEnabled();
  await upload(dialog).click();
  await expect(finished).toContainText('1 track uploaded.', { timeout: 20_000 });
  expect(sent).toHaveLength(2);
});

test('cancelling forgets the choices and the files', async ({ page }) => {
  await connectDemo(page);
  const dialog = await addTracks(page, song('a.wav'));
  await mode(dialog, 'LP4').check();
  await title(dialog, 1).fill('Mine');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: 'Add tracks' })).toBeFocused();
  await addTracks(page, song('b.wav'));
  await expect(mode(dialog, 'SP')).toBeChecked();
  await expect(title(dialog, 1)).toHaveValue('b');
  await expect(title(dialog, 2)).toBeHidden();
});
