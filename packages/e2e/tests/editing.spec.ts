import type { Page } from '@playwright/test';

import { expectAccessible } from '../src/accessible';
import { connectDemo, expect, selectTrack, test, trackRow } from '../src/test';

// The demo device refuses every edit, so these tests cover the way to a change and its refusal.
// What happens once a change is saved is checked by hand with a real deck.

const HINT = 'Select tracks to edit them, or drag a track to move it.';

function toolbarButton(page: Page, name: string) {
  return page
    .getByRole('toolbar', { name: 'Track actions' })
    .getByRole('button', { name, exact: true });
}

/** The change reached the device, which refused it. */
async function expectRefused(page: Page): Promise<void> {
  await expect(page.getByRole('alert').filter({ hasText: 'Change not saved' })).toContainText(
    'The device refused the change',
  );
}

test.beforeEach(async ({ page }) => {
  await connectDemo(page);
});

test('every track action says why it is unavailable', async ({ page }) => {
  for (const name of ['Rename', 'Move up', 'Move down', 'Group', 'Delete']) {
    await expect(toolbarButton(page, name)).toBeDisabled();
    await expect(toolbarButton(page, name)).toHaveAccessibleDescription(HINT);
  }
  await expect(toolbarButton(page, 'Record')).toBeDisabled();
  await expect(toolbarButton(page, 'Record')).toHaveAccessibleDescription(/record/i);
  await expect(toolbarButton(page, 'Identify')).toBeDisabled();
  await expect(toolbarButton(page, 'Identify')).toHaveAccessibleDescription(/identify/i);
  await expectAccessible(page);
});

test('the track actions follow the selection', async ({ page }) => {
  await selectTrack(page, 1);
  await expect(toolbarButton(page, 'Move up')).toBeDisabled();
  for (const name of ['Rename', 'Move down', 'Delete', 'Record', 'Identify']) {
    await expect(toolbarButton(page, name)).toBeEnabled();
  }
  await expect(toolbarButton(page, 'Group')).toBeDisabled();
  await expect(toolbarButton(page, 'Group')).toHaveAccessibleDescription(
    'Some selected tracks are already in a group.',
  );

  await selectTrack(page, 60);
  await expect(page.getByRole('checkbox', { name: '2 tracks selected' })).toBeChecked({
    indeterminate: true,
  });
  for (const name of ['Rename', 'Move up', 'Move down']) {
    await expect(toolbarButton(page, name)).toBeDisabled();
  }
  await expect(toolbarButton(page, 'Delete')).toBeEnabled();

  await page.getByRole('checkbox', { name: 'Select track 1', exact: true }).uncheck();
  await expect(toolbarButton(page, 'Move up')).toBeEnabled();
  await expect(toolbarButton(page, 'Move down')).toBeDisabled();
  await expectAccessible(page);
});

for (const { action, track } of [
  { action: 'Move up', track: 2 },
  { action: 'Move down', track: 1 },
]) {
  test(`a refused ${action} keeps the track selected`, async ({ page }) => {
    await selectTrack(page, track);
    await toolbarButton(page, action).press('Enter');
    await expectRefused(page);
    await expect(page.getByRole('checkbox', { name: '1 track selected' })).toBeVisible();
    await expect(
      page.getByRole('checkbox', { name: `Select track ${track}`, exact: true }),
    ).toBeChecked();
    await expect(toolbarButton(page, action)).toBeFocused();
    await expectAccessible(page);
  });
}

test('renames the disc from its summary', async ({ page }) => {
  const rename = page.getByRole('button', { name: 'Rename disc' });
  await rename.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Rename disc' });
  await expect(dialog.getByRole('textbox', { name: 'Title', exact: true })).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(rename).toBeFocused();

  await rename.press('Enter');
  await page.keyboard.type('New disc');
  await page.keyboard.press('Enter');
  await expectRefused(page);
  await expectAccessible(page);
});

test('renames and ungroups a group from its heading', async ({ page }) => {
  await page.getByRole('button', { name: 'Rename group' }).first().press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Rename group' });
  await expect(dialog.getByRole('textbox', { name: 'Title', exact: true })).not.toHaveValue('');
  await expectAccessible(page);
  await dialog.getByRole('textbox', { name: 'Title', exact: true }).fill('New group');
  await page.keyboard.press('Enter');
  await expectRefused(page);

  await page.getByRole('button', { name: 'Refresh' }).click();
  await expect(trackRow(page, 60)).toBeAttached();
  await expect(page.getByRole('alert')).toBeHidden();
  await page.getByRole('button', { name: 'Ungroup' }).first().press('Enter');
  await expectRefused(page);
  await expectAccessible(page);
});

test('names a new group of consecutive tracks', async ({ page }) => {
  await selectTrack(page, 3);
  await selectTrack(page, 5);
  const group = toolbarButton(page, 'Group');
  await expect(group).toBeDisabled();
  await expect(group).toHaveAccessibleDescription('Select consecutive tracks to group them.');
  await page.getByRole('checkbox', { name: 'Select track 5', exact: true }).uncheck();
  await selectTrack(page, 4);
  await group.press('Enter');

  const dialog = page.getByRole('dialog', { name: 'Group 2 tracks' });
  await expect(dialog.getByRole('textbox', { name: 'Title', exact: true })).toBeFocused();
  await expect(dialog.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('');
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(group).toBeFocused();

  await group.press('Enter');
  await page.keyboard.type('New group');
  await page.keyboard.press('Enter');
  await expectRefused(page);
  await expect(page.getByRole('checkbox', { name: '2 tracks selected' })).toBeVisible();
  await expectAccessible(page);
});

test('the menu of a track selects it and gives the focus back to its row', async ({ page }) => {
  await selectTrack(page, 5);
  await trackRow(page, 2).press('Shift+F10');
  await expect(page.getByRole('menu', { name: 'Track 2' })).toBeVisible();
  await page.getByRole('menuitem', { name: 'Rename' }).press('Enter');
  await expect(page.getByRole('dialog', { name: 'Rename track 2' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trackRow(page, 2)).toBeFocused();
  await expect(page.getByRole('checkbox', { name: '1 track selected' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Select track 2', exact: true })).toBeChecked();

  await trackRow(page, 2).press('Shift+F10');
  await page.getByRole('menuitem', { name: 'Delete' }).press('Enter');
  await expect(page.getByRole('alertdialog', { name: 'Delete 1 track?' })).toBeVisible();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(trackRow(page, 2)).toBeFocused();
});

test('a refused deletion from the menu leaves the focus on the tracks', async ({ page }) => {
  await trackRow(page, 2).press('Shift+F10');
  await page.getByRole('menuitem', { name: 'Delete' }).press('Enter');
  await page.getByRole('button', { name: 'Delete 1 track' }).press('Enter');
  await expectRefused(page);
  await expect(page.getByRole('region', { name: 'Tracks' })).toBeFocused();
  await expect(trackRow(page, 2)).toBeVisible();
  await expectAccessible(page);
});

test('says that the device refused to play a track', async ({ page }) => {
  await page.getByRole('button', { name: 'Play track 2', exact: true }).press('Enter');
  await expect(page.getByRole('region', { name: 'Player' })).toContainText(
    'The device did not accept the command.',
  );
  await expectAccessible(page);
});
