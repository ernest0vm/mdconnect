import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, expectNoSidewaysScroll, openApp, test } from '../src/test';

test('fits a 320 px wide window', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openApp(page);
  await expectNoSidewaysScroll(page);
  await expectAccessible(page);

  await connectDemo(page);
  await expectNoSidewaysScroll(page);
  await expectAccessible(page);
});

test('explains what to do in a browser without WebUSB', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(Navigator.prototype, 'usb');
  });
  await page.goto('/');
  await expect(page.getByRole('main')).toContainText(/Chrome/);
  await expect(page.getByRole('button', { name: 'Connect device' })).toHaveCount(0);
  await expectAccessible(page);
});
