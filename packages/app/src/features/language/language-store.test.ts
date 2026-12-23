import { describe, expect, it, vi } from 'vitest';

import { createLanguageStore, LANGUAGE_STORAGE_KEY, type StorageLike } from './language-store';

function memoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('createLanguageStore (app-language: "Pick a language")', () => {
  it('saves a choice that a new store reads back, as after a restart', () => {
    const storage = memoryStorage();
    createLanguageStore(storage).save('fr');
    expect(createLanguageStore(storage).load()).toBe('fr');
  });

  it.each<Record<string, string>>([
    {},
    { [LANGUAGE_STORAGE_KEY]: 'xx' },
    { [LANGUAGE_STORAGE_KEY]: 'toString' },
  ])('follows the system when nothing valid is stored (%o)', (stored) => {
    expect(createLanguageStore(memoryStorage(stored)).load()).toBe('system');
  });

  it('follows the system when storage is missing or throws', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const refuse = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
    const store = createLanguageStore({ getItem: refuse, setItem: refuse });
    expect(store.load()).toBe('system');
    expect(() => {
      store.save('fr');
    }).not.toThrow();
    expect(warn).toHaveBeenCalled();
    expect(createLanguageStore(null).load()).toBe('system');
    warn.mockRestore();
  });

  it('reports a choice saved by another tab, and ignores other keys', () => {
    const tab = new EventTarget();
    const fire = (key: string | null, newValue: string | null) =>
      tab.dispatchEvent(Object.assign(new Event('storage'), { key, newValue }));
    const seen: string[] = [];
    const stop = createLanguageStore(memoryStorage(), tab).subscribe((choice) => {
      seen.push(choice);
    });
    fire('something-else', 'fr');
    fire(LANGUAGE_STORAGE_KEY, 'ja');
    fire(null, null);
    stop();
    fire(LANGUAGE_STORAGE_KEY, 'de');
    expect(seen).toEqual(['ja', 'system']);
  });
});
