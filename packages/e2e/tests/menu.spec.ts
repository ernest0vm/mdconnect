import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, test } from '../src/test';

test.beforeEach(async ({ page }) => {
  await connectDemo(page);
});

for (const { item, title } of [
  { item: 'About', title: 'About mdconnect' },
  { item: 'Changelog', title: 'Changelog' },
]) {
  test(`opens ${item} and goes back to the menu button`, async ({ page }) => {
    const more = page.getByRole('button', { name: 'More' });
    await more.press('Enter');
    await expect(page.getByRole('menu', { name: 'More' })).toBeVisible();
    await expectAccessible(page);
    await page.getByRole('menuitem', { name: item }).press('Enter');

    const dialog = page.getByRole('dialog', { name: title });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(':focus')).toHaveCount(1);
    await expectAccessible(page);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(more).toBeFocused();
  });
}

test('About says that the project is independent of Sony', async ({ page }) => {
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('menuitem', { name: 'About' }).click();
  const dialog = page.getByRole('dialog', { name: 'About mdconnect' });
  await expect(dialog).toContainText('not affiliated with, endorsed or sponsored by Sony');
  await expect(dialog).toContainText('MiniDisc, NetMD and Hi-MD are trademarks of Sony.');
});

test('exports the titles to a CSV file', async ({ page }) => {
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('menuitem', { name: 'Export titles to CSV' }).click();
  expect((await downloading).suggestedFilename()).toMatch(/\.csv$/);
});
