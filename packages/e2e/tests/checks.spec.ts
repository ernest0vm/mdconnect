/** The checks themselves: a check that can't fail would leave every other test green. */
import { expectAccessible } from '../src/accessible';
import { expect, openApp, test } from '../src/test';

test('finds a button without a name', async ({ page }) => {
  await openApp(page);
  await page.getByRole('button', { name: 'Settings' }).evaluate((button) => {
    button.textContent = '';
  });
  await expect(expectAccessible(page)).rejects.toThrow(/button-name/);
});

test('finds faint text over glass', async ({ page }) => {
  await openApp(page);
  await page.getByText('Connect a device to see and edit its tracks.').evaluate((text) => {
    text.style.opacity = '0.4';
  });
  await expect(expectAccessible(page)).rejects.toThrow(
    /contrast \d\.\d\d:1, needs 4\.5:1: .*Connect a device to see/,
  );
});

test('fails when the app calls a service the test does not answer', async ({ page }) => {
  test.fail();
  await openApp(page);
  await page.evaluate(() => fetch('https://musicbrainz.org/ws/2/recording').catch(() => null));
});
