import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, selectTrack, test, trackRow } from '../src/test';

test.beforeEach(async ({ page }) => {
  await connectDemo(page);
});

test('selects every track from the header', async ({ page }) => {
  const tracks = page.getByRole('region', { name: 'Tracks' });
  await tracks.getByRole('checkbox', { name: 'No tracks selected' }).check();
  await expect(tracks.getByRole('checkbox', { name: /^Select track/, checked: true })).toHaveCount(
    60,
  );
  await expect(page.getByRole('button', { name: 'Delete', exact: true })).toBeEnabled();
  await expectAccessible(page);
});

test('cancels a deletion and goes back to its button', async ({ page }) => {
  await selectTrack(page, 1);
  const remove = page.getByRole('button', { name: 'Delete', exact: true });
  await remove.press('Enter');

  const question = page.getByRole('alertdialog', { name: 'Delete 1 track?' });
  await expect(question).toBeVisible();
  await expectAccessible(page);
  await page.keyboard.press('Escape');

  await expect(question).toBeHidden();
  await expect(remove).toBeFocused();
  await expect(trackRow(page, 1)).toBeVisible();
});

test('opens the menu of a track with the keyboard', async ({ page }) => {
  await trackRow(page, 1).focus();
  await page.keyboard.press('Shift+F10');

  const menu = page.getByRole('menu', { name: 'Track 1' });
  await expect(menu.getByRole('menuitem', { name: /^Move up/ })).toBeDisabled();
  await expectAccessible(page);
  await menu.getByRole('menuitem', { name: 'Rename' }).press('Enter');
  await expect(page.getByRole('dialog', { name: 'Rename track 1' })).toBeVisible();
  await expectAccessible(page);
});

test('says that the deck rejected a new title', async ({ page }) => {
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Rename', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Rename track 1' });
  await expect(dialog.getByRole('textbox', { name: 'Title', exact: true })).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.type('New title');
  await page.keyboard.press('Enter');

  await expect(page.getByRole('alert').filter({ hasText: 'Change not saved' })).toBeVisible();
  await expectAccessible(page);
});
