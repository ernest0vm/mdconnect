import { DirectionProvider } from '@mdconnect/ui/components/direction';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { browserStorage } from '../../browser-storage';
import { loadMessages } from './catalogs';
import { createLanguageController } from './language-controller';
import { createLanguageStore } from './language-store';
import { LanguageSettingsContext, MessagesProvider } from './LanguageContext';
import { directionOf } from './languages';
import { en, type Messages } from './messages/en';

/**
 * In development, `?lang=pseudo` replaces the text with pseudo-English, where text left out of the
 * catalog stands out and longer text shows what does not fit. Null in any other case.
 */
function usePseudoMessages(): Messages | null {
  const [messages, setMessages] = useState<Messages | null>(null);
  useEffect(() => {
    // Always false in production builds, so the pseudo-language is left out of them.
    if (!import.meta.env.DEV) return;
    if (new URLSearchParams(window.location.search).get('lang') !== 'pseudo') return;
    void import('./pseudo').then(({ pseudoMessages }) => {
      setMessages(pseudoMessages(en));
    });
  }, []);
  return messages;
}

/**
 * Gives the app its text in the user's language, and sets the page's language and direction.
 * Nothing is shown until the first language is loaded, so there is no flash of English; after
 * that, a change of language re-renders the app without remounting it.
 */
export function LanguageProvider({
  preferred,
  children,
}: {
  /** The languages of the system or browser, most preferred first. Read once. */
  readonly preferred: readonly string[];
  readonly children: ReactNode;
}) {
  const [controller] = useState(() =>
    createLanguageController({
      store: createLanguageStore(browserStorage(), window),
      preferred,
      load: loadMessages,
    }),
  );
  useEffect(() => controller.start(), [controller]);
  const state = useSyncExternalStore(controller.subscribe, controller.getState);
  const pseudo = usePseudoMessages();
  const direction = directionOf(state.language);

  useLayoutEffect(() => {
    document.documentElement.lang = state.language;
    document.documentElement.dir = direction;
  }, [state.language, direction]);

  const settings = useMemo(
    () => ({ state, choose: controller.choose, retry: controller.retry }),
    [state, controller],
  );
  if (!state.ready) return null;
  return (
    <LanguageSettingsContext.Provider value={settings}>
      <DirectionProvider dir={direction}>
        <MessagesProvider messages={pseudo ?? state.messages}>{children}</MessagesProvider>
      </DirectionProvider>
    </LanguageSettingsContext.Provider>
  );
}
