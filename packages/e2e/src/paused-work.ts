import type { Page } from '@playwright/test';

declare global {
  interface Window {
    continueWork?: () => void;
  }
}

/**
 * Keeps uploads and recordings at their start, where they ask to keep the screen on, so a test can
 * look at their dialog before it finishes. Call it before the page opens; the function it returns
 * lets the work go on.
 */
export async function pauseWork(page: Page): Promise<() => Promise<void>> {
  await page.addInitScript(() => {
    const continued = new Promise<void>((resolve) => {
      window.continueWork = resolve;
    });
    navigator.wakeLock.request = async () => {
      await continued;
      throw new DOMException('Not in a test.', 'NotAllowedError');
    };
  });
  return () => page.evaluate(() => window.continueWork?.());
}
