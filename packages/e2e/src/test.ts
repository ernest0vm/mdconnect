import { expect, type Page, test as base } from '@playwright/test';

const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

/**
 * Playwright's `test`, which also fails when the app throws or calls a service on the internet that
 * the test didn't answer with `page.route`.
 */
export const test = base.extend<{ guard: undefined }>({
  guard: [
    async ({ context, page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
      await context.route(
        (url) => url.protocol.startsWith('http') && !LOCAL_HOSTS.includes(url.hostname),
        async (route) => {
          problems.push(`unexpected call: ${route.request().url()}`);
          await route.abort();
        },
      );
      await use(undefined);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';

/** The discs the demo device can hold, besides the recorded one (`packages/netmd/src/demo.ts`). */
export type DemoDisc = 'erasable' | 'blank';

/** Opens the app with the demo device plugged in but not connected. */
export async function openApp(page: Page, disc?: DemoDisc): Promise<void> {
  await page.goto(disc === undefined ? '/?demo' : `/?demo=${disc}`);
  await expect(page.getByRole('button', { name: 'Connect device' })).toBeVisible();
}

/** Opens the app and connects the demo device, a 60-track disc in three groups. */
export async function connectDemo(page: Page, disc?: 'erasable'): Promise<void> {
  await openApp(page, disc);
  await page.getByRole('button', { name: 'Connect device' }).click();
  await expect(trackRow(page, 60)).toBeAttached();
}

export function trackRow(page: Page, track: number) {
  return page.getByRole('row', { name: new RegExp(`^Track ${track}:`) });
}

export async function selectTrack(page: Page, track: number): Promise<void> {
  await page.getByRole('checkbox', { name: `Select track ${track}`, exact: true }).check();
}

/** The page never scrolls sideways, whatever its width. */
export async function expectNoSidewaysScroll(page: Page): Promise<void> {
  const [content, screen] = await page
    .locator('html')
    .evaluate((html) => [html.scrollWidth, html.clientWidth]);
  expect(content).toBe(screen);
}
