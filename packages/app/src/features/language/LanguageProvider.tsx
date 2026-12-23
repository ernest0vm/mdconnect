import { useEffect, useState, type ReactNode } from 'react';

import { MessagesProvider } from './LanguageContext';
import { en, type Messages } from './messages/en';

/**
 * Gives the app its text, in English. In development, `?lang=pseudo` shows pseudo-English instead,
 * where text left out of the catalog stands out and longer text shows what does not fit.
 */
export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [messages, setMessages] = useState<Messages>(en);
  useEffect(() => {
    // Always false in production builds, so the pseudo-language is left out of them.
    if (!import.meta.env.DEV) return;
    if (new URLSearchParams(window.location.search).get('lang') !== 'pseudo') return;
    void import('./pseudo').then(({ pseudoMessages }) => {
      setMessages(pseudoMessages(en));
    });
  }, []);
  return <MessagesProvider messages={messages}>{children}</MessagesProvider>;
}
