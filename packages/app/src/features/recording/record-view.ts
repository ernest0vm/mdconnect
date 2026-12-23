import { type DeckBusy, deckBusyReason } from '../disc/deck-busy';
import type { Messages } from '../language/messages/en';
import type { RecordingProgress, RecordingSummary } from './session';

/**
 * Why Record is unavailable, or null. Recording only reads the disc, so a write-protected disc
 * does not block it.
 */
export function recordBlocker(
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
  if (state.selected === 0) return m.recording.selectTracks;
  return null;
}

/** An audio input as the setup dialog lists it. */
export interface AudioInput {
  readonly deviceId: string;
  readonly label: string;
}

/** Chromium's id for the input the operating system uses by default. */
const SYSTEM_DEFAULT_INPUT = 'default';

/**
 * The input to start with: the remembered one if it is still there, else the system's default
 * input (not whatever the browser happens to list first, such as a phone's microphone), else the
 * first.
 */
export function chooseInput(
  inputs: readonly AudioInput[],
  remembered: string | null,
): string | null {
  const present = (id: string | null) => inputs.find((input) => input.deviceId === id)?.deviceId;
  return present(remembered) ?? present(SYSTEM_DEFAULT_INPUT) ?? inputs[0]?.deviceId ?? null;
}

/** Why the chosen input cannot be used, or the folder for the recordings could not be opened. */
export type InputProblem = keyof Messages['recording']['problems'];

/** Why the chosen input cannot be used, from the error opening it. */
export function inputProblem(error: unknown): InputProblem {
  switch (error instanceof Error ? error.name : '') {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'refused';
    case 'InputLostError':
      return 'stopped';
    case 'InputProcessingError':
      return 'processing';
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'missing';
    default:
      return 'not-opened';
  }
}

/** The progress dialog's line for the track being recorded, named by its number when untitled. */
export function progressLabel(
  { position, total, title, index }: RecordingProgress,
  m: Messages,
): string {
  return m.tracks.progress(position + 1, total, title || m.tracks.name(index + 1));
}

/** What the summary says: how many files were saved and where, how it ended, and any clipping. */
export function summaryLines(summary: RecordingSummary, m: Messages): string[] {
  const count = summary.saved.length;
  const where =
    summary.folder === null
      ? m.recording.downloads(count)
      : m.recording.savedTo(count, summary.folder);
  const lines = [m.recording.ending[summary.ending](where)];
  if (summary.clipped.length > 0) lines.push(m.recording.tooLoud(summary.clipped));
  return lines;
}

const AN_HOUR = 3600;

/** A warning when a track is longer than an hour, which needs a lot of memory to record. */
export function longTrackWarning(
  tracks: readonly { readonly seconds: number }[],
  m: Messages,
): string | null {
  return tracks.some((track) => track.seconds > AN_HOUR) ? m.recording.longTrack : null;
}
