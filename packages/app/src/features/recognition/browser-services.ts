/** What the recognition services need from the browser, which their tests replace. */

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export const browserFetch = (url: string, init: RequestInit) => fetch(url, init);
