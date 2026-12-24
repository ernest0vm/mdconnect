import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, openApp, test } from '../src/test';

test('a blank disc says why it cannot be renamed', async ({ page }) => {
  await openApp(page, 'blank');
  await page.getByRole('button', { name: 'Connect device' }).click();
  await expect(page.getByText('This disc is blank.')).toBeVisible();

  const rename = page.getByRole('button', { name: 'Rename disc' });
  await expect(rename).toBeDisabled();
  await expect(rename).toHaveAccessibleDescription(
    'The disc is write-protected. Slide its tab to edit it.',
  );
  await expectAccessible(page);
});

test('deleting every track leaves the focus on the track area', async ({ page }) => {
  await connectDemo(page, 'erasable');
  await page.getByRole('checkbox', { name: 'No tracks selected' }).check();
  await page.getByRole('button', { name: 'Delete', exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Delete 60 tracks' }).press('Enter');
  await expect(page.getByText('This disc is blank.')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Tracks' })).toBeFocused();
  await expectAccessible(page);
});

test('the focus stays in the track area when the selection changes during the deletion', async ({
  page,
}) => {
  await connectDemo(page, 'erasable');
  await page.getByRole('checkbox', { name: 'No tracks selected' }).check();
  await page.getByRole('button', { name: 'Delete', exact: true }).press('Enter');
  // In one task, because the demo device erases faster than a test can click.
  const track = page.getByRole('checkbox', {
    name: 'Select track 2',
    exact: true,
    includeHidden: true,
  });
  const row = await track.elementHandle();
  await page.getByRole('button', { name: 'Delete 60 tracks' }).evaluate((confirm, checkbox) => {
    (confirm as HTMLElement).click();
    (checkbox as HTMLElement).click();
  }, row);
  await expect(page.getByText('This disc is blank.')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Tracks' })).toBeFocused();
  await expectAccessible(page);
});
