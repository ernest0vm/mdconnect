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

test('measures text that fades together with its background', async ({ page }) => {
  await page.setContent(`
    <body style="background: white">
      <div style="opacity: 0.8; background: linear-gradient(#787878, #787878)">
        <p style="color: black">Faded group</p>
      </div>
    </body>`);
  await expect(expectAccessible(page)).rejects.toThrow(/contrast 4\.1\d:1, .*Faded group/);
});

test('fails when the app calls a service the test does not answer', async ({ page }) => {
  test.fail();
  await openApp(page);
  await page.evaluate(() => fetch('https://musicbrainz.org/ws/2/recording').catch(() => null));
});
