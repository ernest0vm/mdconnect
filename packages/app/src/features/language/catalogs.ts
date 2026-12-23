import type { Language } from './languages';
import { en, type Messages } from './messages/en';

/** Each language's text but English's is a file of its own, loaded when it is first shown. */
const CATALOGS: Readonly<Record<Exclude<Language, 'en'>, () => Promise<Messages>>> = {
  'es-419': async () => (await import('./messages/es-419')).es419,
  'es-ES': async () => (await import('./messages/es-ES')).esES,
  fr: async () => (await import('./messages/fr')).fr,
  'pt-BR': async () => (await import('./messages/pt-BR')).ptBR,
  'pt-PT': async () => (await import('./messages/pt-PT')).ptPT,
  de: async () => (await import('./messages/de')).de,
  ru: async () => (await import('./messages/ru')).ru,
  ar: async () => (await import('./messages/ar')).ar,
  hi: async () => (await import('./messages/hi')).hi,
  'zh-Hans': async () => (await import('./messages/zh-Hans')).zhHans,
  'zh-Hant': async () => (await import('./messages/zh-Hant')).zhHant,
  ja: async () => (await import('./messages/ja')).ja,
  ko: async () => (await import('./messages/ko')).ko,
};

/** The text of a language; rejects when its file cannot be loaded. */
export function loadMessages(language: Language): Promise<Messages> {
  return language === 'en' ? Promise.resolve(en) : CATALOGS[language]();
}
