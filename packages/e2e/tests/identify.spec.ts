import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, selectTrack, test } from '../src/test';

test('asks before it sends a search, then offers the title it finds', async ({ page }) => {
  const searches: string[] = [];
  await page.route('https://musicbrainz.org/**', async (route) => {
    searches.push(new URL(route.request().url()).searchParams.get('query') ?? '');
    await route.fulfill({
      headers: {
        'access-control-allow-origin': '*',
        'cross-origin-resource-policy': 'cross-origin',
      },
      json: {
        recordings: [
          {
            id: '1',
            title: 'Blue Monday',
            length: 448_000,
            'artist-credit': [{ name: 'New Order' }],
          },
        ],
      },
    });
  });
  await connectDemo(page);
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Identify', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Identify track' });
  await dialog.getByRole('radio', { name: 'Search by name' }).check();
  await expectAccessible(page);

  await dialog.getByRole('textbox', { name: 'Search text for track 1' }).fill('blue monday');
  await dialog.getByRole('button', { name: /^Search/ }).click();
  await expect(dialog.getByText('Send data to MusicBrainz?')).toBeVisible();
  expect(searches).toEqual([]);
  await expectAccessible(page);

  await dialog.getByRole('button', { name: 'Agree and continue' }).click();
  await dialog.getByRole('button', { name: /Blue Monday/ }).click();
  await expect(dialog.getByRole('textbox', { name: 'New title for track 1' })).toHaveValue(
    'Blue Monday',
  );
  expect(searches).toEqual(['blue monday']);
  await expectAccessible(page);
});
