import type { LanguageChoice, LanguageStore } from './language-store';
import { matchLanguage, type Language } from './languages';
import { en, type Messages } from './messages/en';

export interface LanguageState {
  /** What the user picked, or System. */
  readonly choice: LanguageChoice;
  /** The language System gives. */
  readonly systemLanguage: Language;
  /** The language on screen, which can differ from the choice while that one loads or fails. */
  readonly language: Language;
  readonly messages: Messages;
  /** False only at start, until the first language is known. */
  readonly ready: boolean;
  /** The language that could not be loaded, if the last change failed. */
  readonly failed: Language | null;
}

export interface LanguageController {
  readonly getState: () => LanguageState;
  readonly subscribe: (listener: () => void) => () => void;
  /** Loads the first language and follows other tabs, until the returned function is called. */
  readonly start: () => () => void;
  readonly choose: (choice: LanguageChoice) => void;
  /** Loads the chosen language again after a failure. */
  readonly retry: () => void;
}

export interface LanguageControllerOptions {
  readonly store: LanguageStore;
  /** The languages of the system or browser, most preferred first. */
  readonly preferred: readonly string[];
  readonly load: (language: Language) => Promise<Messages>;
}

/**
 * Keeps the language on screen in step with the user's choice. A new language is shown only once
 * its text is loaded; when it cannot be, the current one stays.
 */
export function createLanguageController({
  store,
  preferred,
  load,
}: LanguageControllerOptions): LanguageController {
  const systemLanguage = matchLanguage(preferred);
  const wantedFor = (choice: LanguageChoice) => (choice === 'system' ? systemLanguage : choice);
  const listeners = new Set<() => void>();
  const choice = store.load();
  let state: LanguageState = {
    choice,
    systemLanguage,
    language: 'en',
    messages: en,
    ready: wantedFor(choice) === 'en',
    failed: null,
  };
  /** Counts the changes, so a language that loads after a newer change is ignored. */
  let latest = 0;

  const update = (change: Partial<LanguageState>) => {
    state = { ...state, ...change };
    for (const listener of listeners) listener();
  };

  const show = async () => {
    latest += 1;
    const request = latest;
    const wanted = wantedFor(state.choice);
    if (wanted === state.language) {
      update({ ready: true, failed: null });
      return;
    }
    try {
      const messages = wanted === 'en' ? en : await load(wanted);
      if (request === latest) update({ language: wanted, messages, ready: true, failed: null });
    } catch (error) {
      console.warn(`mdconnect: could not load the language ${wanted}`, error);
      if (request === latest) update({ ready: true, failed: wanted });
    }
  };

  const follow = (next: LanguageChoice) => {
    update({ choice: next });
    void show();
  };

  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    start: () => {
      const unsubscribe = store.subscribe(follow);
      void show();
      return () => {
        unsubscribe();
        // Whatever is still loading must not change a stopped controller.
        latest += 1;
      };
    },
    choose: (next) => {
      store.save(next);
      follow(next);
    },
    retry: () => {
      void show();
    },
  };
}
