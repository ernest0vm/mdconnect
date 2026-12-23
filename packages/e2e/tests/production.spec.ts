import { readFileSync } from 'node:fs';

import { PRODUCTION } from '../src/servers';
import { expect, test } from '../src/test';

interface VercelConfig {
  readonly headers: readonly {
    readonly headers: readonly { readonly key: string; readonly value: string }[];
  }[];
}

const VERCEL_CONFIG = new URL('../../../apps/web/vercel.json', import.meta.url);

/** The headers that Vercel adds to every response. */
function vercelHeaders(): Record<string, string> {
  const { headers } = JSON.parse(readFileSync(VERCEL_CONFIG, 'utf8')) as VercelConfig;
  return Object.fromEntries(
    headers.flatMap((rule) => rule.headers.map(({ key, value }) => [key.toLowerCase(), value])),
  );
}

test('the production build starts under its content policy and has no demo device', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.route(`${PRODUCTION.url}/**`, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...vercelHeaders() } });
  });
  // The browser's own chooser, closed without a choice.
  await page.addInitScript(() => {
    navigator.usb.requestDevice = () => {
      document.documentElement.dataset.askedTheBrowser = 'yes';
      return Promise.reject(new DOMException('No device selected.', 'NotFoundError'));
    };
  });

  const answer = await page.goto(`${PRODUCTION.url}/?demo`);
  expect(answer?.headers()['content-security-policy']).toContain("default-src 'self'");
  await page.getByRole('button', { name: 'Connect device' }).click();

  await expect(page.locator('html')).toHaveAttribute('data-asked-the-browser', 'yes');
  await expect(page.getByRole('button', { name: 'Connect another device' })).toHaveCount(0);
  expect(await page.evaluate(() => crossOriginIsolated)).toBe(true);
  expect(errors).toEqual([]);
});
