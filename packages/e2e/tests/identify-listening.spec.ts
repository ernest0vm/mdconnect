import type { Locator, Page } from '@playwright/test';

import { expectAccessible } from '../src/accessible';
import { announcements, collectAnnouncements } from '../src/announcements';
import { connectDemo, expect, selectTrack, test } from '../src/test';

// Chromium plays a tone as the audio input.
test.use({
  launchOptions: {
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  },
});

/** Opens Identify for track 1 with AcoustID chosen and its input open. */
async function openListening(page: Page): Promise<Locator> {
  await connectDemo(page);
  await selectTrack(page, 1);
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Identify', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Identify track' });
  await dialog.getByRole('radio', { name: 'AcoustID' }).check();
  await expect(listenButton(dialog)).toBeEnabled();
  await expectAccessible(page);
  return dialog;
}

const listenButton = (dialog: Locator) =>
  dialog.getByRole('button', { name: 'Identify by listening' });

test('listening waits for an answer about the service, and stops if it is no', async ({ page }) => {
  const dialog = await openListening(page);
  await listenButton(dialog).press('Enter');
  await expect(listenButton(dialog)).toBeDisabled();
  await expect(dialog.getByRole('radio', { name: 'AcoustID' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Do not send' }).press('Enter');
  await expect(listenButton(dialog)).toBeFocused();
  await expect(listenButton(dialog)).toBeEnabled();
  await expect(dialog.getByText('Starting…')).toBeHidden();
});

test('a title that was typed leaves nothing to listen for', async ({ page }) => {
  const dialog = await openListening(page);
  await dialog.getByRole('textbox', { name: 'New title for track 1' }).fill('Dawn');
  await expect(dialog.getByRole('button', { name: /remaining by listening$/ })).toBeDisabled();
});

test('a title typed before the user agrees is kept and not listened for', async ({ page }) => {
  await collectAnnouncements(page);
  const dialog = await openListening(page);
  const title = dialog.getByRole('textbox', { name: 'New title for track 1' });
  await listenButton(dialog).press('Enter');
  await title.fill('Dawn');
  await dialog.getByRole('button', { name: 'Agree and continue' }).press('Enter');
  await expect(dialog.getByRole('group', { name: 'Send data to AcoustID?' })).toBeHidden();
  const listen = dialog.getByRole('button', { name: /remaining by listening$/ });
  await expect(listen).toBeDisabled();
  await expect(listen).toBeFocused();
  await expect(title).toHaveValue('Dawn');
  await expect(title).toBeEnabled();
  await expect(dialog.getByRole('alert')).toBeHidden();
  expect(await announcements(page)).not.toContain('Starting…');
});

test('while it listens the dialog stays open, and Cancel stops it', async ({ page }) => {
  // The deck's pauses wait for this clock, so the listen can't end before it goes on.
  await page.clock.install();
  const dialog = await openListening(page);
  await listenButton(dialog).press('Enter');
  await page.clock.pauseAt(Date.now() + 3_600_000);
  await dialog.getByRole('button', { name: 'Agree and continue' }).press('Enter');
  await expect(dialog.getByText('Starting…')).toBeFocused();
  await expect(dialog.getByRole('radio', { name: 'AcoustID' })).toBeDisabled();
  await expect(dialog.getByRole('textbox', { name: 'New title for track 1' })).toBeDisabled();
  await expect(dialog.getByRole('button', { name: 'Apply new titles' })).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();

  await dialog.getByRole('button', { name: 'Cancel' }).press('Enter');
  await expect(dialog.getByRole('button', { name: 'Stopping…' })).toBeDisabled();
  await page.clock.resume();
  await expect(dialog.getByRole('alert')).toContainText('Identification cancelled.');
  await expect(listenButton(dialog)).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: 'Identify', exact: true })).toBeFocused();
});
