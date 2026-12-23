import { createContext, useContext, type ReactNode } from 'react';

import { en, type Messages } from './messages/en';

const MessagesContext = createContext<Messages>(en);

/** Gives the app its text. A change of messages re-renders what uses them and nothing else. */
export function MessagesProvider({
  messages,
  children,
}: {
  readonly messages: Messages;
  readonly children: ReactNode;
}) {
  return <MessagesContext.Provider value={messages}>{children}</MessagesContext.Provider>;
}

/** Everything the app says, in the language on screen. */
export function useMessages(): Messages {
  return useContext(MessagesContext);
}

/**
 * A sentence kept in state: it is written out when it is shown, so a message already on screen
 * changes with the language.
 */
export type Text = (messages: Messages) => string;
