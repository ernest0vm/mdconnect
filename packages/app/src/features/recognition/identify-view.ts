import { FRAMES_PER_SECOND } from '@mdconnect/netmd';

import { type DeckBusy, deckBusyReason } from '../disc/deck-busy';
import { formatDuration } from '../disc/disc-view';
import type { Messages } from '../language/messages/en';
import type { RecordingTrack } from '../recording/session';
import type { NewTitle } from './apply-titles';
import type { SearchResult } from './musicbrainz';
import {
  acoustIdPlan,
  shazamPlan,
  type IdentifyEnding,
  type IdentifyProgress,
  type TrackResult,
} from './identify-session';
import {
  SERVICE_NAMES,
  SERVICE_OF,
  type IdentifyMethod,
  type RecognitionPreferences,
  type RecognitionService,
} from './recognition-preferences';
import { formatTitle, type TitleFormat } from './title-format';

/**
 * Why Identify is unavailable, or null. Identifying only reads the disc, so a write-protected
 * disc does not block it.
 */
export function identifyBlocker(
  state: {
    readonly selected: number;
    readonly busy: boolean;
    readonly playBlocker: string | null;
    readonly deckBusy: DeckBusy;
  },
  m: Messages,
): string | null {
  const deckReason = deckBusyReason(state.deckBusy, m);
  if (deckReason !== null) return deckReason;
  if (state.busy) return m.blocked.changing;
  if (state.playBlocker !== null) return state.playBlocker;
  if (state.selected === 0) return m.identify.selectTracks;
  return null;
}

/** One selected track in the Identify dialog. */
export interface IdentifyRow {
  /** Zero-based track index. */
  readonly index: number;
  /** One-based track number, as shown. */
  readonly number: number;
  /** The current title, empty for an untitled track. */
  readonly current: string;
  readonly seconds: number;
  readonly ticked: boolean;
  readonly result: TrackResult;
  /** A title the user typed, which replaces the formatted one; null when not edited. */
  readonly edited: string | null;
  /** What Search by name looks for. */
  readonly searchText: string;
}

/** The selected tracks as rows: ticked, not yet identified, searched by their current title. */
export function initialRows(tracks: readonly RecordingTrack[]): IdentifyRow[] {
  return tracks.map((track) => {
    // The full-width title first, as the disc view shows it.
    const title = track.fullWidthTitle || track.title;
    return {
      index: track.index,
      number: track.index + 1,
      current: title,
      seconds: track.seconds,
      ticked: true,
      result: { kind: 'none' },
      edited: null,
      searchText: title,
    };
  });
}

/** The rows with one row's result replaced; a new result drops an earlier edit. */
export function withResult(
  rows: readonly IdentifyRow[],
  position: number,
  result: TrackResult,
): IdentifyRow[] {
  return rows.map((row, at) => (at === position ? { ...row, result, edited: null } : row));
}

/**
 * The new title of a row: the edited one, else the song found in the chosen format, else null. An
 * edit cleared to nothing means no new title, so the track keeps its own.
 */
export function newTitleOf(row: IdentifyRow, format: TitleFormat): string | null {
  if (row.edited !== null) return row.edited.trim() === '' ? null : row.edited;
  return row.result.kind === 'found' ? formatTitle(row.result.song, format) : null;
}

/** Why a row has no new title, or empty when it has one or was not tried. */
export function resultLabel(row: IdentifyRow, m: Messages): string {
  switch (row.result.kind) {
    case 'not-found':
      return m.identify.notFound;
    case 'too-short':
      return m.identify.tooShort;
    case 'unreachable':
      return m.identify.unreachable;
    case 'found':
    case 'none':
      return '';
  }
}

/** How many tracks have a song by now. */
export function foundCount(rows: readonly IdentifyRow[]): number {
  return rows.filter((row) => row.result.kind === 'found').length;
}

/** The ticked rows still without a new title, which the next listen is for. */
export function rowsToListen(rows: readonly IdentifyRow[]): IdentifyRow[] {
  return rows.filter(
    (row) => row.ticked && (row.edited ?? '').trim() === '' && row.result.kind !== 'found',
  );
}

/** The ticked rows' new titles, to convert and apply. */
export function titlesToApply(rows: readonly IdentifyRow[], format: TitleFormat): NewTitle[] {
  return rows.flatMap((row) => {
    const raw = row.ticked ? newTitleOf(row, format) : null;
    return raw === null ? [] : [{ index: row.index, raw }];
  });
}

/** Why Search cannot run for this text, or null. */
export function searchBlocker(text: string, m: Messages): string | null {
  return text.trim() === '' ? m.identify.needsSearchText : null;
}

/** The three methods, each with why it is unavailable or null. */
export function methodChoices(
  shazamAvailable: boolean,
  m: Messages,
): { readonly method: IdentifyMethod; readonly label: string; readonly blocker: string | null }[] {
  return [
    {
      method: 'shazam',
      label: SERVICE_NAMES.shazam,
      blocker: shazamAvailable ? null : m.identify.desktopOnly,
    },
    { method: 'acoustid', label: SERVICE_NAMES.acoustid, blocker: null },
    { method: 'search', label: m.identify.searchByName, blocker: null },
  ];
}

/** Whether the method listens to the deck, and so needs an audio input. */
export const needsInput = (method: IdentifyMethod): boolean => method !== 'search';

/** How long listening to these rows takes at most, for the dialog to say before it starts. */
export function listeningEstimate(
  rows: readonly IdentifyRow[],
  method: IdentifyMethod,
  m: Messages,
): string {
  const plan = method === 'acoustid' ? acoustIdPlan : shazamPlan;
  const seconds = rows.reduce((total, row) => {
    const excerpts = plan(row.seconds);
    return excerpts === 'too-short' ? total : total + excerpts.excerptSeconds * excerpts.attempts;
  }, 0);
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return method === 'acoustid' ? m.identify.about(minutes) : m.identify.upToAbout(minutes);
}

/** The service a method needs consent for, or null when the user already agreed. */
export function consentNeeded(
  preferences: RecognitionPreferences,
  method: IdentifyMethod,
): RecognitionService | null {
  const service = SERVICE_OF[method];
  return preferences.consent[service] ? null : service;
}

/** What the consent notice says for a service. */
export function consentNotice(
  service: RecognitionService,
  m: Messages,
): { title: string; body: string } {
  return {
    title: m.identify.consentTitle(SERVICE_NAMES[service]),
    body: m.identify.consent[service],
  };
}

/** The progress line: the track out of how many, and whether the app listens or asks. */
export function identifyProgressLabel(
  { position, total, title, stage }: IdentifyProgress,
  method: IdentifyMethod,
  m: Messages,
): string {
  const track = m.tracks.progress(position + 1, total, title || m.tracks.untitled);
  return stage === 'listening'
    ? m.identify.listening(track)
    : m.identify.asking(track, SERVICE_NAMES[SERVICE_OF[method]]);
}

/** What to say when listening ended before every track was tried, or null. */
export function endingNotice(ending: IdentifyEnding, m: Messages): string | null {
  return ending === 'done' ? null : m.identify.ending[ending];
}

/** A search result as one line: "Dawn — Eleni Karaindrou, Eternity and a Day, 1998, 3:41". */
export function resultLine({ song, seconds }: SearchResult): string {
  const details = [
    song.artist,
    song.album,
    song.year,
    seconds === null ? null : formatDuration(seconds * FRAMES_PER_SECOND),
  ].filter((part): part is string => part !== null && part !== '');
  return details.length === 0 ? song.title : `${song.title} — ${details.join(', ')}`;
}
