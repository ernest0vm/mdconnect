import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, test } from '../src/test';
import { silentWav } from '../src/wav';

test('adds a track without sending it anywhere', async ({ page }) => {
  await connectDemo(page);
  const choosing = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Add tracks' }).click();
  await (
    await choosing
  ).setFiles({ name: 'My song.wav', mimeType: 'audio/wav', buffer: silentWav(1) });

  const dialog = page.getByRole('dialog', { name: 'Add tracks' });
  await expect(dialog.getByRole('textbox', { name: 'Title of track 1', exact: true })).toHaveValue(
    'My song',
  );
  await expect(dialog.getByRole('radio', { name: 'SP', exact: true })).toBeChecked();
  await expectAccessible(page);

  await dialog.getByRole('button', { name: 'Upload track' }).click();
  const finished = page.getByRole('dialog', { name: 'Upload finished' });
  await expect(finished).toBeVisible({ timeout: 20_000 });
  await expect(finished).toContainText('1 track uploaded.');
  await expectAccessible(page);
});
