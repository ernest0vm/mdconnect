import { isLanguage, type Language } from './languages';

export const LANGUAGE_STORAGE_KEY = 'mdconnect.language';

/** A language the user picked, or the one of the system or browser. */
export type LanguageChoice = 'system' | Language;

/** The part of `Storage` the store uses. */
export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export interface LanguageStore {
  /** The stored choice, or System when nothing valid is stored or storage is unavailable. */
  load(): LanguageChoice;
  /** Stores the choice; a browser that refuses only gets a console warning. */
  save(choice: LanguageChoice): void;
  /** Reports the stored choice each time another tab of the same app changes it. */
  subscribe(listener: (choice: LanguageChoice) => void): () => void;
}

const parse = (stored: string | null): LanguageChoice => (isLanguage(stored) ? stored : 'system');

/** Remembers the language in `localStorage`. Access is guarded: blocked profiles throw. */
export function createLanguageStore(
  storage: StorageLike | null,
  events: EventTarget | null = null,
): LanguageStore {
  const load = (): LanguageChoice => {
    try {
      return parse(storage?.getItem(LANGUAGE_STORAGE_KEY) ?? null);
    } catch {
      return 'system';
    }
  };
  return {
    load,
    save(choice) {
      try {
        storage?.setItem(LANGUAGE_STORAGE_KEY, choice);
      } catch (error) {
        console.warn('mdconnect: could not remember the language', error);
      }
    },
    subscribe(listener) {
      if (events === null) return () => undefined;
      const onStorage = (event: Event) => {
        const { key } = event as Partial<StorageEvent>;
        // A null key means another tab cleared the whole storage. The event's own value can be older
        // than a choice saved here since, so every tab goes by what is stored now.
        if (key === LANGUAGE_STORAGE_KEY || key === null) listener(load());
      };
      events.addEventListener('storage', onStorage);
      return () => {
        events.removeEventListener('storage', onStorage);
      };
    },
  };
}
