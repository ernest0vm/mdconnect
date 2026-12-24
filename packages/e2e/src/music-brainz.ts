import type { Page, Route } from '@playwright/test';

const ALLOW_ANY_ORIGIN = {
  'access-control-allow-origin': '*',
  'cross-origin-resource-policy': 'cross-origin',
};

/** Answers a search with one recording of this title, by New Order. */
export function foundSong(route: Route, title: string): Promise<void> {
  return route.fulfill({
    headers: ALLOW_ANY_ORIGIN,
    json: { recordings: [{ id: title, title, 'artist-credit': [{ name: 'New Order' }] }] },
  });
}

/** Answers each MusicBrainz search with `answer`, which gets the text searched for. */
export async function answerSearches(
  page: Page,
  answer: (route: Route, text: string) => Promise<void>,
): Promise<void> {
  await page.route('https://musicbrainz.org/**', (route) =>
    answer(route, new URL(route.request().url()).searchParams.get('query') ?? ''),
  );
}
