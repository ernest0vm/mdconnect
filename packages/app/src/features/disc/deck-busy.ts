import type { Messages } from '../language/messages/en';

/** What is using the deck's playback, which every other control waits for. */
export type DeckBusy = 'recording' | 'identifying' | null;

/** Why the deck cannot be used for anything else now, or null. */
export function deckBusyReason(deckBusy: DeckBusy | undefined, m: Messages): string | null {
  if (deckBusy === 'recording') return m.blocked.recording;
  if (deckBusy === 'identifying') return m.blocked.identifying;
  return null;
}
