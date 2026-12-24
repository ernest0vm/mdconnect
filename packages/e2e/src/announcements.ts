import type { Page } from '@playwright/test';

declare global {
  interface Window {
    announced?: string[];
  }
}

/**
 * Collects what a screen reader would announce from now on: a new text in a live region that was
 * already there, or an alert that appears, unless it is hidden from assistive technology. Call it
 * before the page opens.
 */
export async function collectAnnouncements(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const announced: string[] = [];
    window.announced = announced;
    const say = (element: Element) => {
      const text = element.textContent.trim();
      if (text !== '' && element.closest('[aria-hidden="true"]') === null) announced.push(text);
    };
    new MutationObserver((mutations) => {
      const regions = new Set<Element>();
      for (const { target, addedNodes } of mutations) {
        const element = target instanceof Element ? target : target.parentElement;
        const region = element?.closest('[aria-live="polite"]');
        if (region) regions.add(region);
        for (const node of addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches('[role="alert"]')) regions.add(node);
          for (const alert of node.querySelectorAll('[role="alert"]')) regions.add(alert);
        }
      }
      regions.forEach(say);
    }).observe(document, { childList: true, characterData: true, subtree: true });
  });
}

/** Everything announced so far, oldest first. */
export async function announcements(page: Page): Promise<string[]> {
  return page.evaluate(() => window.announced ?? []);
}
