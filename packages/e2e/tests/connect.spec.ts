import { expectAccessible } from '../src/accessible';
import { expect, openApp, test, trackRow } from '../src/test';

test('connects and exits with the keyboard, without losing the focus', async ({ page }) => {
  await openApp(page);
  await expect(page.getByRole('heading', { level: 1, name: 'MD Connect' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Record' })).toBeDisabled();
  await expectAccessible(page);

  const connect = page.getByRole('button', { name: 'Connect device' });
  await expect(async () => {
    await page.keyboard.press('Tab');
    await expect(connect).toBeFocused({ timeout: 100 });
  }).toPass();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('button', { name: 'Connect another device' })).toBeFocused();
  await expect(page.getByRole('banner')).toContainText('MZ-NE410');
  await expect(trackRow(page, 60)).toBeAttached();
  await expect(page.getByRole('meter', { name: 'Disc space' })).toBeVisible();
  await expectAccessible(page);

  await page.getByRole('button', { name: 'More' }).press('Enter');
  await page.getByRole('menuitem', { name: 'Exit' }).press('Enter');
  await expect(connect).toBeVisible();
  await expect(page.getByRole('button', { name: 'More' })).toHaveCount(0);
  await expect(connect).toBeFocused();
});
