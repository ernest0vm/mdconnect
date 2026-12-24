import type { Locator, Page } from '@playwright/test';

import { expectAccessible } from '../src/accessible';
import { answerSearches, foundSong } from '../src/music-brainz';
import { connectDemo, expect, selectTrack, test } from '../src/test';

/** Opens Identify for these tracks, with Search by name chosen. */
async function openSearch(page: Page, ...tracks: number[]): Promise<Locator> {
  await connectDemo(page);
  for (const track of tracks) await selectTrack(page, track);
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Identify', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: /^Identify/ });
  await dialog.getByRole('radio', { name: 'Search by name' }).check();
  await expectAccessible(page);
  return dialog;
}

const searchText = (dialog: Locator, track: number) =>
  dialog.getByRole('textbox', { name: `Search text for track ${track}`, exact: true });
const newTitle = (dialog: Locator, track: number) =>
  dialog.getByRole('textbox', { name: `New title for track ${track}`, exact: true });

/** Searches for a track with the Enter key. */
async function search(dialog: Locator, track: number, text: string): Promise<void> {
  await searchText(dialog, track).fill(text);
  await searchText(dialog, track).press('Enter');
}

/** An answer that waits until the test lets it go. */
function heldAnswer(): { readonly released: Promise<void>; readonly release: () => void } {
  let release: () => void = () => undefined;
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  return { released, release };
}

const agree = (dialog: Locator) => dialog.getByRole('button', { name: 'Agree and continue' });

test('Shazam says why the web app cannot use it', async ({ page }) => {
  const dialog = await openSearch(page, 1);
  await expect(dialog.getByRole('radio', { name: 'Shazam' })).toBeDisabled();
  await expect(dialog.getByText('Shazam works only in the desktop app.')).toBeVisible();
});

test('typing in a row keeps the focus and what was typed', async ({ page }) => {
  const dialog = await openSearch(page, 1, 2);
  await newTitle(dialog, 2).pressSequentially('Dawn');
  await expect(newTitle(dialog, 2)).toBeFocused();
  await expect(newTitle(dialog, 2)).toHaveValue('Dawn');
  await expect(newTitle(dialog, 1)).toHaveValue('');
  await searchText(dialog, 1).fill('');
  await searchText(dialog, 1).pressSequentially('Dusk');
  await expect(searchText(dialog, 1)).toBeFocused();
  await expect(searchText(dialog, 1)).toHaveValue('Dusk');
  await expectAccessible(page);
});

test('each track keeps its own results, also after another method was looked at', async ({
  page,
}) => {
  await answerSearches(page, foundSong);
  const dialog = await openSearch(page, 1, 2);
  await search(dialog, 1, 'Dawn');
  await agree(dialog).click();
  await search(dialog, 2, 'Dusk');
  const first = dialog.getByRole('list', { name: 'Results for track 1' });
  const second = dialog.getByRole('list', { name: 'Results for track 2' });
  await expect(first.getByRole('button')).toHaveText(['Dawn — New Order']);
  await expect(second.getByRole('button')).toHaveText(['Dusk — New Order']);
  await expectAccessible(page);

  await second.getByRole('button').click();
  await newTitle(dialog, 1).fill('Mine');
  await dialog.getByRole('radio', { name: 'AcoustID' }).check();
  await expect(first).toBeHidden();
  await expect(newTitle(dialog, 1)).toHaveValue('Mine');
  await expect(newTitle(dialog, 2)).toHaveValue('Dusk');
  await dialog.getByRole('radio', { name: 'Search by name' }).check();
  await expect(first).toBeVisible();
  await expect(second).toBeVisible();
});

test('the format changes the titles found, not the ones typed', async ({ page }) => {
  await answerSearches(page, foundSong);
  const dialog = await openSearch(page, 1, 2);
  await search(dialog, 1, 'Dawn');
  await agree(dialog).click();
  await dialog.getByRole('button', { name: 'Dawn — New Order' }).click();
  await newTitle(dialog, 2).fill('Mine');
  await expect(newTitle(dialog, 1)).toHaveValue('Dawn');

  const format = dialog.getByRole('combobox', { name: 'New titles as' });
  await format.selectOption({ label: 'Artist – Title' });
  await expect(newTitle(dialog, 1)).toHaveValue('New Order - Dawn');
  await expect(newTitle(dialog, 2)).toHaveValue('Mine');
});

test('says how the disc will store a title', async ({ page }) => {
  const dialog = await openSearch(page, 1);
  await newTitle(dialog, 1).fill('Café');
  await expect(dialog.getByText('Saved as “Cafe”')).toBeVisible();
  await newTitle(dialog, 1).fill('Cafe');
  await expect(dialog.getByText(/^Saved as/)).toBeHidden();
});

test('an unavailable action says why', async ({ page }) => {
  const dialog = await openSearch(page, 1);
  const apply = dialog.getByRole('button', { name: 'Apply new titles' });
  await expect(apply).toBeDisabled();
  await expect(apply).toHaveAccessibleDescription('Tick a track that has a new title.');
  await newTitle(dialog, 1).fill('Dawn');
  await expect(apply).toBeEnabled();
  await expect(apply).toHaveAccessibleDescription('');
  await dialog.getByRole('checkbox', { name: 'Apply a new title to track 1' }).uncheck();
  await expect(apply).toHaveAccessibleDescription('Tick a track that has a new title.');

  await searchText(dialog, 1).fill('');
  const searchButton = dialog.getByRole('button', { name: 'Search', exact: true });
  await expect(searchButton).toBeDisabled();
  await expect(searchButton).toHaveAccessibleDescription('Type a title or an artist to search.');
  await searchText(dialog, 1).press('Enter');
  await expect(agree(dialog)).toBeHidden();
  await expectAccessible(page);
});

test('two tracks can be searched for at once', async ({ page }) => {
  const dawn = heldAnswer();
  const dusk = heldAnswer();
  await answerSearches(page, async (route, text) => {
    await (text === 'Dawn' ? dawn : dusk).released;
    await foundSong(route, text);
  });
  const dialog = await openSearch(page, 1, 2);
  await search(dialog, 1, 'Dawn');
  await agree(dialog).click();
  await expect(dialog.getByText('Searching…')).toBeVisible();
  await search(dialog, 2, 'Dusk');
  await expect(dialog.getByText('Searching…')).toHaveCount(2);
  dusk.release();
  await expect(dialog.getByRole('button', { name: 'Dusk — New Order' })).toBeVisible();
  await expect(dialog.getByText('Searching…')).toHaveCount(1);
  dawn.release();
  await expect(dialog.getByRole('button', { name: 'Dawn — New Order' })).toBeVisible();
});

test('a search uses the text as it is when the user agrees', async ({ page }) => {
  const searches: string[] = [];
  await answerSearches(page, async (route, text) => {
    searches.push(text);
    await foundSong(route, text);
  });
  const dialog = await openSearch(page, 1);
  await search(dialog, 1, 'Dawn');
  await searchText(dialog, 1).fill('Dusk');
  await agree(dialog).click();
  await expect(dialog.getByRole('button', { name: 'Dusk — New Order' })).toBeVisible();
  expect(searches).toEqual(['Dusk']);
});

test('a search whose text was cleared before the user agrees sends nothing', async ({ page }) => {
  const dialog = await openSearch(page, 1);
  await search(dialog, 1, 'Dawn');
  await searchText(dialog, 1).fill('');
  await agree(dialog).click();
  await expect(agree(dialog)).toBeHidden();
  await expect(searchText(dialog, 1)).toBeFocused();
  await expect(dialog.getByText('Searching…')).toBeHidden();
});

test('the user cannot agree while the titles are being saved', async ({ page }) => {
  const dialog = await openSearch(page, 1);
  await search(dialog, 1, 'Dawn');
  await newTitle(dialog, 1).fill('Mine');
  await expect(agree(dialog)).toBeEnabled();
  // The demo device refuses the titles at once, so the page itself notes that the button was off.
  await agree(dialog).evaluate((button) => {
    new MutationObserver(() => {
      if (button.matches(':disabled')) document.body.dataset.agreeWasOff = 'true';
    }).observe(button, { attributeFilter: ['disabled'] });
  });
  await dialog.getByRole('button', { name: 'Apply new titles' }).click();
  await expect(dialog.getByRole('alert')).toContainText('Change not saved');
  await expect(page.locator('body')).toHaveAttribute('data-agree-was-off', 'true');
  await expect(agree(dialog)).toBeEnabled();
  await expectAccessible(page);
});

test('says that a search failed', async ({ page }) => {
  await answerSearches(page, (route) => route.abort());
  const dialog = await openSearch(page, 1);
  await search(dialog, 1, 'Dawn');
  await agree(dialog).click();
  await expect(dialog.getByText('The service could not be reached.')).toBeVisible({
    timeout: 20_000,
  });
  await expectAccessible(page);
});
