import { expectAccessible } from '../src/accessible';
import { announcements, collectAnnouncements } from '../src/announcements';
import { connectDemo, expect, selectTrack, test } from '../src/test';

const ALLOW_ANY_ORIGIN = {
  'access-control-allow-origin': '*',
  'cross-origin-resource-policy': 'cross-origin',
};

test('asks before it sends a search, then offers the title it finds', async ({ page }) => {
  const searches: string[] = [];
  await page.route('https://musicbrainz.org/**', async (route) => {
    searches.push(new URL(route.request().url()).searchParams.get('query') ?? '');
    await route.fulfill({
      headers: ALLOW_ANY_ORIGIN,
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
  await expect(dialog.getByRole('group', { name: 'Send data to MusicBrainz?' })).toBeFocused();
  expect(searches).toEqual([]);
  await expectAccessible(page);

  const search = dialog.getByRole('button', { name: 'Search', exact: true });
  await dialog.getByRole('button', { name: 'Do not send' }).press('Enter');
  await expect(search).toBeFocused();
  await search.press('Enter');

  await dialog.getByRole('button', { name: 'Agree and continue' }).click();
  await dialog.getByRole('button', { name: /Blue Monday/ }).click();
  await expect(dialog.getByRole('textbox', { name: 'New title for track 1' })).toHaveValue(
    'Blue Monday',
  );
  expect(searches).toEqual(['blue monday']);
  await expectAccessible(page);
});

test('tells that a search found nothing, and keeps the focus on it', async ({ page }) => {
  await collectAnnouncements(page);
  await page.route('https://musicbrainz.org/**', (route) =>
    route.fulfill({ headers: ALLOW_ANY_ORIGIN, json: { recordings: [] } }),
  );
  await connectDemo(page);
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Identify', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Identify track' });
  await dialog.getByRole('radio', { name: 'Search by name' }).check();
  await dialog.getByRole('textbox', { name: 'Search text for track 1' }).fill('nothing like it');
  const search = dialog.getByRole('button', { name: 'Search', exact: true });
  await search.press('Enter');
  await expect(dialog.getByRole('group', { name: 'Send data to MusicBrainz?' })).toBeFocused();
  await expectAccessible(page);
  await dialog.getByRole('button', { name: 'Agree and continue' }).press('Enter');
  await expect(dialog.getByText('No recording was found.')).toBeVisible();
  await expect(search).toBeFocused();
  expect(await announcements(page)).toContain('No recording was found.');
  await expectAccessible(page);
});

test('says in the dialog that the device refused the new titles', async ({ page }) => {
  await collectAnnouncements(page);
  await connectDemo(page);
  await selectTrack(page, 1);
  await page.getByRole('button', { name: 'Identify', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Identify track' });
  await dialog.getByRole('radio', { name: 'Search by name' }).check();
  await dialog.getByRole('textbox', { name: 'New title for track 1' }).fill('Blue Monday');
  const apply = dialog.getByRole('button', { name: 'Apply new titles' });
  await apply.press('Enter');
  await expect(dialog.getByRole('alert')).toContainText('Change not saved');
  await expect(apply).toBeFocused();
  expect(await announcements(page)).toContainEqual(
    expect.stringContaining('The device refused the change'),
  );
  await expectAccessible(page);
});
