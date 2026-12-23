import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';

import { DEVELOPMENT, PRODUCTION } from './src/servers';

const chromium = devices['Desktop Chrome'];

function theme(colorScheme: 'light' | 'dark') {
  return {
    name: colorScheme,
    testIgnore: 'production.spec.ts',
    use: { ...chromium, colorScheme },
  };
}

function webServer({ command, url }: typeof DEVELOPMENT) {
  // A server that is already there could be running other code: fail instead of testing it.
  return { command, url, reuseExistingServer: false };
}

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: true,
  // A flaky test gets fixed, not repeated.
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: DEVELOPMENT.url,
    locale: 'en-US',
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    theme('light'),
    theme('dark'),
    { name: 'production', testMatch: 'production.spec.ts', use: chromium },
  ],
  webServer: [webServer(DEVELOPMENT), webServer(PRODUCTION)],
} satisfies PlaywrightTestConfig);
