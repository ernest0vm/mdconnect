import { useEffect, useRef, useState } from 'react';

import type { LiveCapture } from '../recording/capture-source';
import type { RecordingDeck } from '../recording/session';
import { browserFetch, sleep } from './browser-services';
import { chromaprintFingerprinter, loadChromaprint } from './fingerprint';
import {
  acoustIdIdentifier,
  offlineResampler,
  shazamIdentifier,
  type ShazamAsk,
} from './identifiers';
import {
  identifyTracks,
  type IdentifyEnding,
  type IdentifyProgress,
  type TrackResult,
} from './identify-session';
import type { IdentifyRow } from './identify-view';
import type { IdentifyMethod } from './recognition-preferences';

/** Chromaprint is loaded once, on the first AcoustID listen, and kept for the session. */
const fingerprinter = chromaprintFingerprinter(loadChromaprint);

export interface ListeningOptions {
  readonly deck: RecordingDeck;
  /** Asks Shazam; undefined where Shazam cannot be used (the web app). */
  readonly shazam: ShazamAsk | undefined;
  /** Called with a track's zero-based index as soon as its result is known. */
  readonly onResult: (track: number, result: TrackResult) => void;
  /** Called when listening starts and ends. */
  readonly onListeningChange: (listening: boolean) => void;
  /**
   * Called with true when the component goes away while listening, and with false when a listen
   * starts. Keep it the same between renders: a new one would stop the listen.
   */
  readonly onInterrupted: (interrupted: boolean) => void;
}

export interface Listening {
  readonly listening: boolean;
  /** Whether it was asked to stop and has not stopped yet. */
  readonly stopping: boolean;
  /** Null until the first track starts. */
  readonly progress: IdentifyProgress | null;
  /** How the last listen ended, unless it tried every track. */
  readonly ended: IdentifyEnding;
  /** Whether the last listen tried every track, for the closing line. */
  readonly heard: boolean;
  readonly listen: (
    method: IdentifyMethod,
    capture: LiveCapture,
    pending: readonly IdentifyRow[],
  ) => Promise<void>;
  readonly stop: () => void;
  /** Takes the closing line away, once something else happens. */
  readonly forgetHeard: () => void;
}

/** Listens to the deck while it plays tracks, and tells the song found on each. */
export function useListening({
  deck,
  shazam,
  onResult,
  onListeningChange,
  onInterrupted,
}: ListeningOptions): Listening {
  const [progress, setProgress] = useState<IdentifyProgress | null>(null);
  const [listening, setListening] = useState(false);
  const [stopping, setStopping] = useState(false);
  const [ended, setEnded] = useState<IdentifyEnding>('done');
  const [heard, setHeard] = useState(false);
  const controller = useRef<AbortController | null>(null);

  // A dialog that goes away while listening (the device was unplugged) stops as disconnected.
  useEffect(
    () => () => {
      if (controller.current !== null) {
        controller.current.abort('disconnected');
        onInterrupted(true);
      }
    },
    [onInterrupted],
  );

  const listen = async (
    chosen: IdentifyMethod,
    live: LiveCapture,
    pending: readonly IdentifyRow[],
  ) => {
    const abort = new AbortController();
    controller.current = abort;
    setEnded('done');
    setHeard(false);
    setStopping(false);
    setListening(true);
    onInterrupted(false);
    onListeningChange(true);
    try {
      const identifier =
        chosen === 'shazam' && shazam !== undefined
          ? shazamIdentifier(shazam, offlineResampler(), sleep)
          : acoustIdIdentifier(fingerprinter, browserFetch, sleep);
      const outcome = await identifyTracks(
        pending.map((row) => ({
          index: row.index,
          title: row.current,
          fullWidthTitle: '',
          seconds: row.seconds,
        })),
        {
          deck,
          capture: live,
          identifier,
          sleep,
          signal: abort.signal,
          onProgress: setProgress,
          onResult: (position, result) => {
            const index = pending[position]?.index;
            if (index !== undefined) onResult(index, result);
          },
        },
      );
      if (outcome.ending !== 'disconnected') setEnded(outcome.ending);
      setHeard(outcome.ending === 'done');
    } finally {
      controller.current = null;
      setProgress(null);
      setListening(false);
      onListeningChange(false);
    }
  };

  return {
    listening,
    stopping,
    progress,
    ended,
    heard,
    listen,
    stop: () => {
      if (stopping) return;
      setStopping(true);
      controller.current?.abort('cancelled');
    },
    forgetHeard: () => {
      setHeard(false);
    },
  };
}
