import type { Page } from '@playwright/test';

import { expectAccessible } from '../src/accessible';
import { announcements, collectAnnouncements } from '../src/announcements';
import { connectDemo, expect, openApp, selectTrack, test } from '../src/test';
import { pauseWork } from '../src/paused-work';
import { silentWav } from '../src/wav';

const songs = (...names: string[]) =>
  names.map((name) => ({ name, mimeType: 'audio/wav', buffer: silentWav(1) }));

/** Opens Add tracks with the keyboard, with these files chosen. */
async function addTracks(page: Page, ...names: string[]) {
  const choosing = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Add tracks' }).press('Enter');
  await (await choosing).setFiles(songs(...names));
  return page.getByRole('dialog', { name: 'Add tracks' });
}

test('announces the device that connects', async ({ page }) => {
  await collectAnnouncements(page);
  await connectDemo(page);
  await expect
    .poll(() => announcements(page))
    .toContainEqual(expect.stringMatching(/MZ-NE410.* connected\.$/));
  await expectAccessible(page);
});

test('a cancelled chooser leaves the focus on Connect device', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.usb.requestDevice = () =>
      new Promise((_resolve, reject) => {
        setTimeout(() => {
          reject(new DOMException('No device selected.', 'NotFoundError'));
        }, 200);
      });
  });
  await page.goto('/');
  const connect = page.getByRole('button', { name: 'Connect device' });
  await connect.press('Enter');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(connect).toBeFocused();
  await expect(connect).toBeEnabled();
  await expectAccessible(page);
});

test('clearing the selection leaves the focus on the checkbox for every track', async ({
  page,
}) => {
  await connectDemo(page);
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Clear', exact: true }).press('Enter');
  await expect(page.getByRole('checkbox', { name: 'No tracks selected' })).toBeFocused();
  await expectAccessible(page);
});

test('removing a file moves the focus to the next one, then to Add more files', async ({
  page,
}) => {
  await connectDemo(page);
  await expectAccessible(page);
  const dialog = await addTracks(page, 'a.wav', 'b.wav', 'c.wav');
  await dialog.getByRole('button', { name: 'Remove track 2' }).press('Enter');
  await expect(dialog.getByRole('textbox', { name: 'Title of track 2', exact: true })).toHaveValue(
    'c',
  );
  await expect(dialog.getByRole('button', { name: 'Remove track 2' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('button', { name: 'Remove track 1' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('button', { name: 'Add more files' })).toBeFocused();
  await expectAccessible(page);
});

test('the question about the online encoder takes the focus and gives it back', async ({
  page,
}) => {
  await connectDemo(page);
  const dialog = await addTracks(page, 'a.wav');
  await dialog.getByRole('radio', { name: 'LP2', exact: true }).check();
  await dialog.getByRole('radio', { name: /online/i }).check();
  const upload = dialog.getByRole('button', { name: 'Upload track' });
  await expect(upload).toBeEnabled();
  await upload.press('Enter');
  await expect(dialog.getByRole('group', { name: /^Send your files to/ })).toBeFocused();
  await expectAccessible(page);
  await dialog.getByRole('button', { name: 'Use the built-in encoder' }).press('Enter');
  await expect(upload).toBeFocused();
  await expect(upload).toBeEnabled();
});

test('an upload keeps the focus and tells each track and the outcome', async ({ page }) => {
  await collectAnnouncements(page);
  const continueWork = await pauseWork(page);
  await connectDemo(page);
  const dialog = await addTracks(page, 'a.wav', 'b.wav');
  const upload = dialog.getByRole('button', { name: 'Upload 2 tracks' });
  await expect(upload).toBeEnabled();
  await expectAccessible(page);
  await upload.press('Enter');
  await expect(page.getByText('Keep the device connected.')).toBeFocused();
  await expectAccessible(page);
  await continueWork();

  const finished = page.getByRole('dialog', { name: 'Upload finished' });
  await expect(finished.getByRole('button', { name: 'Done' })).toBeFocused({ timeout: 20_000 });
  const told = await announcements(page);
  expect(told).toContain('Track 2 of 2: “b”');
  expect(told).toContainEqual(expect.stringContaining('2 tracks uploaded.'));
  expect(told.filter((text) => text.includes('%'))).toEqual([]);
  await expectAccessible(page);

  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Add tracks' })).toBeFocused();
});

test('a title that does not fit is tied to its field', async ({ page }) => {
  await connectDemo(page);
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Rename', exact: true }).click();
  const title = page.getByRole('dialog').getByRole('textbox', { name: 'Title', exact: true });
  await expect(title).not.toHaveAttribute('aria-invalid', 'true');
  await title.fill('x'.repeat(2000));
  await expect(title).toHaveAttribute('aria-invalid', 'true');
  await expect(title).toHaveAccessibleDescription(/Shorten it to save\./);
  await expectAccessible(page);
});

test('a full-width title that does not fit is tied to its own field', async ({ page }) => {
  await connectDemo(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('checkbox', { name: 'Full-width titles' }).check();
  await page.keyboard.press('Escape');
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Rename', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const title = dialog.getByRole('textbox', { name: 'Title', exact: true });
  const fullWidth = dialog.getByRole('textbox', { name: 'Full-width title (optional)' });
  await title.fill('New');
  await fullWidth.fill('夜'.repeat(1000));
  await expect(fullWidth).toHaveAttribute('aria-invalid', 'true');
  await expect(fullWidth).toHaveAccessibleDescription(/Shorten it to save\./);
  await expect(title).toHaveAttribute('aria-invalid', 'false');
  await expectAccessible(page);
});

test('the menus scroll in a low window', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 360 });
  await connectDemo(page);
  await page.getByRole('button', { name: 'More' }).press('Enter');
  const exit = page.getByRole('menuitem', { name: 'Exit' });
  await expect(async () => {
    await page.keyboard.press('ArrowDown');
    await expect(exit).toBeFocused({ timeout: 100 });
  }).toPass();
  await expect(exit).toBeInViewport({ ratio: 1 });
  await expectAccessible(page);
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 640, height: 200 });
  await page.getByRole('row', { name: /^Track 1:/ }).press('Shift+F10');
  await page.keyboard.press('End');
  await expect(page.getByRole('menuitem').last()).toBeInViewport({ ratio: 1 });
  await expectAccessible(page);
});

test('the page opens with nothing announced', async ({ page }) => {
  await collectAnnouncements(page);
  await openApp(page);
  expect(await announcements(page)).toEqual([]);
  await expectAccessible(page);
});
