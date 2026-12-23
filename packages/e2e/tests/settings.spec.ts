import { expectAccessible } from '../src/accessible';
import { expect, openApp, test } from '../src/test';

test('changes the language at once and remembers it', async ({ page }) => {
  await openApp(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('dialog', { name: 'Settings' })).toBeVisible();
  await expectAccessible(page);
  await page.getByRole('combobox', { name: 'App language' }).selectOption('العربية');

  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('dialog', { name: 'Settings' })).toHaveCount(0);
  await expectAccessible(page);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expectAccessible(page);
});

test('goes back to its button when the click did not focus it, as in Safari', async ({ page }) => {
  await openApp(page);
  const settings = page.getByRole('button', { name: 'Settings' });
  await page.getByRole('button', { name: 'Connect device' }).focus();
  await settings.evaluate((button: HTMLElement) => {
    button.click();
  });
  await expect(page.getByRole('dialog', { name: 'Settings' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(settings).toBeFocused();
});

test('keeps the chosen theme after a restart', async ({ page, colorScheme }) => {
  const other = colorScheme === 'dark' ? 'Light' : 'Dark';
  await openApp(page);
  await page.getByRole('button', { name: 'Settings' }).press('Enter');
  await page.getByRole('radio', { name: other, exact: true }).check();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Settings' })).toBeFocused();

  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('radio', { name: other, exact: true })).toBeChecked();
});
