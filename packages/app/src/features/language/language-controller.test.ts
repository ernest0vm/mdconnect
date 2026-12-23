import { describe, expect, it } from 'vitest';

import { createLanguageController } from './language-controller';
import { createLanguageStore, type LanguageChoice, type LanguageStore } from './language-store';
import type { Language } from './languages';
import { en, type Messages } from './messages/en';

/** English marked with another language's tag, to tell the catalogs apart. */
const catalog = (language: Language): Messages => ({
  ...en,
  common: { ...en.common, settings: language },
});

/** A loader whose loads the test ends, in any order. */
function fakeLoader() {
  const pending: { language: Language; done: () => void; fail: () => void }[] = [];
  return {
    pending,
    load: (language: Language) =>
      new Promise<Messages>((resolve, reject) => {
        pending.push({
          language,
          done: () => {
            resolve(catalog(language));
          },
          fail: () => {
            reject(new Error('offline'));
          },
        });
      }),
  };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

function setup(stored: LanguageChoice, preferred: readonly string[] = ['en']) {
  let saved = stored;
  let fromOtherTab: (choice: LanguageChoice) => void = () => undefined;
  const store: LanguageStore = {
    ...createLanguageStore(null),
    load: () => saved,
    save: (choice) => {
      saved = choice;
    },
    subscribe: (listener) => {
      fromOtherTab = listener;
      return () => undefined;
    },
  };
  const loader = fakeLoader();
  const controller = createLanguageController({ store, preferred, load: loader.load });
  const stop = controller.start();
  const shown = () => controller.getState().messages.common.settings;
  return {
    controller,
    pending: loader.pending,
    stop,
    shown,
    stored: () => saved,
    otherTab: (choice: LanguageChoice) => {
      fromOtherTab(choice);
    },
  };
}

describe('at start', () => {
  it('shows English at once, with nothing to load', () => {
    const { controller, pending } = setup('system', ['en-US']);
    expect(controller.getState()).toMatchObject({ ready: true, language: 'en' });
    expect(pending).toEqual([]);
  });

  it('shows nothing until the language is loaded (app-language: "Supported language")', async () => {
    const { controller, pending, shown } = setup('system', ['de-DE']);
    expect(controller.getState().ready).toBe(false);
    pending[0]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ ready: true, language: 'de', failed: null });
    expect(shown()).toBe('de');
  });

  it('shows English and says so when the language cannot be loaded', async () => {
    const { controller, pending } = setup('fr');
    pending[0]?.fail();
    await settle();
    expect(controller.getState()).toMatchObject({
      ready: true,
      language: 'en',
      choice: 'fr',
      failed: 'fr',
    });
  });

  it('works when it is started again after being stopped, as React does in development', async () => {
    const { controller, pending, stop } = setup('fr');
    stop();
    controller.start();
    pending[1]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ ready: true, language: 'fr' });
  });
});

describe('changing the language', () => {
  it('keeps the current one until the new one is loaded (app-language: "Pick a language")', async () => {
    const { controller, pending, shown, stored } = setup('system');
    controller.choose('fr');
    expect(controller.getState()).toMatchObject({ choice: 'fr', language: 'en', ready: true });
    expect(stored()).toBe('fr');
    pending[0]?.done();
    await settle();
    expect(controller.getState().language).toBe('fr');
    expect(shown()).toBe('fr');
  });

  it('goes back to the language of the system (app-language: "Back to the system")', async () => {
    const { controller, pending } = setup('fr', ['de']);
    pending[0]?.done();
    await settle();
    expect(controller.getState().systemLanguage).toBe('de');
    controller.choose('system');
    pending[1]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ choice: 'system', language: 'de' });
  });

  it('shows the last one picked when an earlier one loads later', async () => {
    const { controller, pending, shown } = setup('system');
    controller.choose('fr');
    controller.choose('ja');
    pending[1]?.done();
    await settle();
    pending[0]?.done();
    await settle();
    expect(shown()).toBe('ja');
  });

  it('ignores a language still loading when the current one is picked again', async () => {
    const { controller, pending } = setup('system');
    controller.choose('fr');
    controller.choose('en');
    pending[0]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ choice: 'en', language: 'en', failed: null });
  });

  it('stays in the current one when it cannot be loaded, and can try again (app-language: "Offline web app")', async () => {
    const { controller, pending } = setup('system');
    controller.choose('ko');
    pending[0]?.fail();
    await settle();
    expect(controller.getState()).toMatchObject({ choice: 'ko', language: 'en', failed: 'ko' });
    controller.retry();
    pending[1]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ language: 'ko', failed: null });
  });

  it('follows a choice made in another tab', async () => {
    const { controller, pending, otherTab } = setup('system');
    otherTab('ru');
    pending[0]?.done();
    await settle();
    expect(controller.getState()).toMatchObject({ choice: 'ru', language: 'ru' });
  });

  it('tells its listeners, and not after they leave', async () => {
    const { controller, pending } = setup('system');
    let calls = 0;
    const leave = controller.subscribe(() => {
      calls += 1;
    });
    controller.choose('fr');
    pending[0]?.done();
    await settle();
    expect(calls).toBeGreaterThan(0);
    const before = calls;
    leave();
    controller.choose('en');
    expect(calls).toBe(before);
  });
});
