import { expectAccessible } from '../src/accessible';
import { announcements, collectAnnouncements } from '../src/announcements';
import { pauseWork } from '../src/paused-work';
import { connectDemo, expect, selectTrack, test } from '../src/test';

// Chromium plays a tone as the audio input. The demo device doesn't play, so both flows stop soon.
test.use({
  launchOptions: {
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  },
});

test('a recording keeps the focus and tells how it ended', async ({ page }) => {
  await collectAnnouncements(page);
  const continueWork = await pauseWork(page);
  // Without the folder picker, a system dialog, the app downloads each file.
  await page.addInitScript(() => {
    Reflect.deleteProperty(window, 'showDirectoryPicker');
  });
  await connectDemo(page);
  await selectTrack(page, 1);
  await expectAccessible(page);
  const record = page.getByRole('button', { name: 'Record', exact: true });
  await record.press('Enter');
  const setup = page.getByRole('dialog', { name: 'Record track' });
  const start = setup.getByRole('button', { name: 'Start recording' });
  await expect(start).toBeEnabled();
  await expectAccessible(page);
  // Counts the focus moves, which a screen reader reads aloud: one, to the next dialog.
  await start.focus();
  await page.evaluate(() => {
    document.addEventListener('focusin', () => {
      const { dataset } = document.body;
      dataset.focusMoves = String(Number(dataset.focusMoves ?? 0) + 1);
    });
  });
  await page.keyboard.press('Enter');
  await expect(page.getByText('Keep the deck connected and playing.')).toBeFocused();
  await expectAccessible(page);
  await expect(page.locator('body')).toHaveAttribute('data-focus-moves', '1');
  await continueWork();

  const finished = page.getByRole('dialog', { name: 'Recording finished' });
  await expect(finished.getByRole('button', { name: 'Done' })).toBeFocused({ timeout: 20_000 });
  await expect(finished).toHaveAccessibleDescription(/so recording stopped/);
  const told = await announcements(page);
  expect(told).toContainEqual(expect.stringContaining('so recording stopped'));
  expect(told.filter((text) => text.includes('%'))).toEqual([]);
  await expectAccessible(page);

  await page.keyboard.press('Enter');
  await expect(record).toBeFocused();
});

test('listening keeps the focus and tells how it ended', async ({ page }) => {
  await collectAnnouncements(page);
  await connectDemo(page);
  await selectTrack(page, 1);
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Identify', exact: true }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Identify track' });
  await dialog.getByRole('radio', { name: 'AcoustID' }).check();
  const listen = dialog.getByRole('button', { name: 'Identify by listening' });
  await expect(listen).toBeEnabled();
  await listen.press('Enter');

  await expect(dialog.getByRole('group', { name: 'Send data to AcoustID?' })).toBeFocused();
  await dialog.getByRole('button', { name: 'Agree and continue' }).press('Enter');
  await expect(dialog.getByText('Starting…')).toBeFocused();

  await expect(listen).toBeFocused({ timeout: 20_000 });
  expect(await announcements(page)).toContainEqual(
    expect.stringContaining('so identification stopped.'),
  );
  await expectAccessible(page);
});
