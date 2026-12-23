import type { Disc } from '@mdconnect/netmd';
import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

import { ConsentPrompt } from '../../ConsentPrompt';
import type { EditPlan } from '../disc/edit-plan';
import { useMessages } from '../language/LanguageContext';
import type { Messages } from '../language/messages/en';
import { AudioInputField } from '../recording/AudioInputField';
import type { LiveCapture } from '../recording/capture-source';
import type { RecordingDeck, RecordingTrack } from '../recording/session';
import { useLiveInput } from '../recording/useLiveInput';
import { useUploadPreferences } from '../upload/UploadPreferencesContext';
import { reviewNewTitles } from './apply-titles';
import { chromaprintFingerprinter, loadChromaprint } from './fingerprint';
import {
  acoustIdIdentifier,
  offlineResampler,
  shazamIdentifier,
  type ShazamAsk,
} from './identifiers';
import { identifyTracks, type IdentifyEnding, type IdentifyProgress } from './identify-session';
import {
  consentNeeded,
  consentNotice,
  endingNotice,
  foundCount,
  identifyProgressLabel,
  initialRows,
  listeningEstimate,
  methodChoices,
  needsInput,
  newTitleOf,
  resultLabel,
  resultLine,
  rowsToListen,
  searchBlocker,
  titlesToApply,
  withResult,
  type IdentifyRow,
} from './identify-view';
import { MusicBrainzClient, type SearchResult } from './musicbrainz';
import {
  availableMethod,
  withConsent,
  type IdentifyMethod,
  type RecognitionService,
} from './recognition-preferences';
import { useRecognitionPreferences } from './RecognitionPreferencesContext';
import { TITLE_FORMATS, type TitleFormat } from './title-format';

const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const browserFetch = (url: string, init: RequestInit) => fetch(url, init);

/** Chromaprint is loaded once, on the first AcoustID listen, and kept for the session. */
const fingerprinter = chromaprintFingerprinter(loadChromaprint);

const selectClass =
  'rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm';

interface Search {
  readonly state: 'searching' | 'done' | 'failed';
  readonly results: readonly SearchResult[];
}

/** Opens the chosen input for as long as a listening method is chosen, and reports its capture. */
function ListeningInput({
  locked,
  onCapture,
}: {
  readonly locked: boolean;
  readonly onCapture: (capture: LiveCapture | null) => void;
}) {
  const live = useLiveInput();
  useEffect(() => {
    onCapture(live.capture);
  }, [live.capture, onCapture]);
  useEffect(
    () => () => {
      onCapture(null);
    },
    [onCapture],
  );
  return <AudioInputField live={live} locked={locked} />;
}

/**
 * Finds the songs on the selected tracks by listening to the deck (Shazam or AcoustID) or by
 * searching MusicBrainz, then writes the titles the user keeps to the disc.
 */
export function IdentifyDialog({
  tracks,
  disc,
  deck,
  shazam,
  onApply,
  applyProblem,
  onListeningChange,
  onInterrupted,
  onClose,
  returnFocus,
}: {
  readonly tracks: readonly RecordingTrack[];
  readonly disc: Disc;
  readonly deck: RecordingDeck;
  /** Asks Shazam; undefined where Shazam cannot be used (the web app). */
  readonly shazam: ShazamAsk | undefined;
  /** Runs the title plan; resolves true once the device saved it. */
  readonly onApply: (plan: EditPlan) => Promise<boolean>;
  /** Why the last change to the disc was not saved, or null. */
  readonly applyProblem: string | null;
  /** Called when listening starts and ends, so the panel blocks the deck meanwhile. */
  readonly onListeningChange: (listening: boolean) => void;
  /** Called with true when the dialog goes away (the device was unplugged) while listening, and
   * with false when a listen starts. */
  readonly onInterrupted: (interrupted: boolean) => void;
  readonly onClose: () => void;
  readonly returnFocus?: () => HTMLElement | null;
}) {
  const m = useMessages();
  const formatId = useId();
  const blockerId = useId();
  const { preferences, setPreferences } = useRecognitionPreferences();
  const fullWidthTitles = useUploadPreferences().preferences.fullWidth;
  const method = availableMethod(preferences.method, shazam !== undefined);
  const format = preferences.titleFormat;
  const [rows, setRows] = useState<IdentifyRow[]>(() => initialRows(tracks));
  const [searches, setSearches] = useState<ReadonlyMap<number, Search>>(new Map());
  const [capture, setCapture] = useState<LiveCapture | null>(null);
  /** The capture as it is now, for a listen that starts after the consent prompt. */
  const currentCapture = useRef<LiveCapture | null>(null);
  useEffect(() => {
    currentCapture.current = capture;
  }, [capture]);
  const [progress, setProgress] = useState<IdentifyProgress | null>(null);
  const [listening, setListening] = useState(false);
  const [stopping, setStopping] = useState(false);
  /** How the last listen ended, unless it tried every track. */
  const [ended, setEnded] = useState<IdentifyEnding>('done');
  const [applying, setApplying] = useState(false);
  /** Whether the titles were not saved, which the panel can't tell from behind the dialog. */
  const [refused, setRefused] = useState(false);
  /** Whether every track was tried since the dialog opened, for the closing line. */
  const [heard, setHeard] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);
  const listenButton = useRef<HTMLButtonElement>(null);
  /** A consent the user must answer before `then` sends anything to the service. */
  const [asking, setAsking] = useState<{
    readonly service: RecognitionService;
    readonly then: () => void;
    /** The control that had the focus, which gets it back. */
    readonly asker: HTMLElement | null;
  } | null>(null);
  const controller = useRef<AbortController | null>(null);
  const wasListening = useRef(false);
  // Listening swaps the buttons. The focus goes to the message, not to Cancel, where a stray Space
  // or Enter would stop it, and back to the button that listens once it ends.
  useEffect(() => {
    if (listening) status.current?.focus();
    else if (wasListening.current) listenButton.current?.focus();
    wasListening.current = listening;
  }, [listening]);
  const musicBrainz = useMemo(
    () => new MusicBrainzClient({ fetch: browserFetch, sleep, now: Date.now }),
    [],
  );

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

  /** Runs `action` once the user agreed to send data to the method's service. */
  const withServiceConsent = (chosen: IdentifyMethod, action: () => void) => {
    const service = consentNeeded(preferences, chosen);
    if (service === null) action();
    else {
      const { activeElement } = document;
      setAsking({
        service,
        then: action,
        asker: activeElement instanceof HTMLElement ? activeElement : null,
      });
    }
  };

  const listen = async (chosen: IdentifyMethod, live: LiveCapture) => {
    const pending = rowsToListen(rows);
    if (pending.length === 0) return;
    const abort = new AbortController();
    controller.current = abort;
    setEnded('done');
    setHeard(false);
    setRefused(false);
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
            setRows((current) =>
              withResult(
                current,
                current.findIndex((row) => row.index === index),
                result,
              ),
            );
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

  /** The latest search of each row; an older search that answers later is ignored. */
  const latestSearch = useRef(new Map<number, number>());
  const search = (position: number, text: string) => {
    const request = (latestSearch.current.get(position) ?? 0) + 1;
    latestSearch.current.set(position, request);
    const show = (found: Search) => {
      if (latestSearch.current.get(position) !== request) return;
      setSearches((current) => new Map(current).set(position, found));
    };
    show({ state: 'searching', results: [] });
    musicBrainz.search(text).then(
      (results) => {
        show({ state: 'done', results });
      },
      () => {
        show({ state: 'failed', results: [] });
      },
    );
  };

  const updateRow = (position: number, change: Partial<IdentifyRow>) => {
    setRows((current) => current.map((row, at) => (at === position ? { ...row, ...change } : row)));
  };

  const review = reviewNewTitles(
    disc,
    titlesToApply(rows, format),
    { fullWidth: fullWidthTitles },
    m,
  );
  const stored = new Map(review.titles.map((title) => [title.index, title]));
  const busy = listening || applying;
  const pendingCount = rowsToListen(rows).length;
  const cannotListen = capture === null || pendingCount === 0 || applying || asking !== null;
  const cannotApply = review.blocker !== null || applying;
  const count = tracks.length;
  const notice = endingNotice(ended, m);
  const news = listening
    ? progress === null
      ? m.identify.starting
      : identifyProgressLabel(progress, method, m)
    : applying
      ? m.editing.saving
      : heard
        ? m.identify.finished(foundCount(rows), count)
        : '';

  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={m.common.close}
        className="max-w-3xl"
        returnFocus={returnFocus}
      >
        <GlassDialogTitle className="text-lg font-semibold">
          {m.identify.title(count)}
        </GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.identify.description}
        </GlassDialogDescription>
        <div className="mt-4 -me-2 flex max-h-[calc(100dvh-12rem)] flex-col gap-4 overflow-y-auto pe-2 text-sm">
          <fieldset className="flex flex-col gap-1" disabled={busy || asking !== null}>
            <legend className="mb-1 font-semibold">{m.identify.method}</legend>
            {methodChoices(shazam !== undefined, m).map((choice) => (
              <label key={choice.method} className="flex items-start gap-2">
                <input
                  type="radio"
                  name="identify-method"
                  className="mt-0.5 accent-indigo-600 dark:accent-indigo-300"
                  value={choice.method}
                  checked={method === choice.method}
                  disabled={choice.blocker !== null}
                  onChange={() => {
                    setPreferences({ ...preferences, method: choice.method });
                  }}
                />
                <span>
                  {choice.label}
                  {choice.blocker !== null && (
                    <span className="block text-xs opacity-80">{choice.blocker}</span>
                  )}
                </span>
              </label>
            ))}
          </fieldset>

          {needsInput(method) && (
            <div className="flex flex-col gap-3">
              <p>
                {m.sentences([
                  m.identify.connect,
                  listeningEstimate(rowsToListen(rows), method, m),
                ])}
              </p>
              {/* The input stays put while the consent prompt waits, so the listen uses it. */}
              <ListeningInput locked={busy || asking !== null} onCapture={setCapture} />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label htmlFor={formatId} className="font-semibold">
              {m.identify.format}
            </label>
            <select
              id={formatId}
              className={selectClass}
              value={format}
              disabled={busy}
              onChange={(event) => {
                setPreferences({ ...preferences, titleFormat: event.target.value as TitleFormat });
              }}
            >
              {TITLE_FORMATS.map((value) => (
                <option key={value} value={value}>
                  {m.upload.titleSources[value]}
                </option>
              ))}
            </select>
          </div>

          {asking !== null && (
            <ConsentPrompt
              title={consentNotice(asking.service, m).title}
              body={consentNotice(asking.service, m).body}
              agreeLabel={m.identify.agree}
              declineLabel={m.identify.decline}
              onAgree={() => {
                setPreferences(withConsent(preferences, asking.service));
                asking.asker?.focus();
                setAsking(null);
                asking.then();
              }}
              onDecline={() => {
                asking.asker?.focus();
                setAsking(null);
              }}
            />
          )}

          <table className="w-full border-collapse">
            <caption className="sr-only">{m.identify.tableCaption}</caption>
            <thead>
              <tr className="border-b border-[var(--lg-border)]">
                <th scope="col" className="w-8 py-1 text-start">
                  <span className="sr-only">{m.identify.apply}</span>
                </th>
                <th scope="col" className="w-10 py-1 text-start">
                  #
                </th>
                <th scope="col" className="py-1 text-start">
                  {m.identify.currentTitle}
                </th>
                <th scope="col" className="py-1 text-start">
                  {m.identify.newTitle}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, position) => {
                const title = newTitleOf(row, format);
                const saved = stored.get(row.index);
                const found = searches.get(position);
                return (
                  <tr key={row.index} className="border-b border-[var(--lg-border)] align-top">
                    <td className="py-2">
                      <GlassCheckbox
                        aria-label={m.identify.applyTo(row.number)}
                        checked={row.ticked}
                        disabled={busy}
                        onChange={() => {
                          updateRow(position, { ticked: !row.ticked });
                        }}
                      />
                    </td>
                    <td className="py-2">{row.number}</td>
                    <td className="py-2">
                      <bdi>{row.current || m.tracks.untitled}</bdi>
                    </td>
                    <td className="flex flex-col gap-1 py-2">
                      <GlassInput
                        aria-label={m.identify.newTitleFor(row.number)}
                        value={title ?? ''}
                        placeholder={resultLabel(row, m)}
                        disabled={busy}
                        onChange={(event) => {
                          updateRow(position, { edited: event.target.value });
                        }}
                      />
                      {saved !== undefined && title !== null && saved.halfWidth !== title && (
                        <span className="text-xs opacity-80">
                          {saved.fullWidth === ''
                            ? m.identify.savedAs(saved.halfWidth)
                            : m.identify.savedAsBoth(saved.halfWidth, saved.fullWidth)}
                        </span>
                      )}
                      {method === 'search' && (
                        <SearchRow
                          row={row}
                          search={found}
                          busy={busy}
                          onText={(searchText) => {
                            updateRow(position, { searchText });
                          }}
                          onSearch={() => {
                            withServiceConsent('search', () => {
                              search(position, row.searchText);
                            });
                          }}
                          onPick={(result) => {
                            setRows((current) =>
                              withResult(current, position, { kind: 'found', song: result.song }),
                            );
                          }}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Always there, so its changes are announced; out of the layout while it is empty. */}
          <p
            ref={status}
            tabIndex={-1}
            aria-live="polite"
            className={news === '' ? 'sr-only' : 'font-semibold outline-none'}
          >
            {news}
          </p>
          {notice !== null && (
            <GlassAlert tone="warning" title={m.identify.stoppedTitle}>
              <p>{notice}</p>
            </GlassAlert>
          )}
          {refused && !applying && applyProblem !== null && (
            <GlassAlert tone="warning" title={m.editing.notSavedTitle}>
              <p>{applyProblem}</p>
            </GlassAlert>
          )}
          {review.blocker !== null && !listening && (
            <p id={blockerId} className="text-xs opacity-80">
              {review.blocker}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-2">
            {listening ? (
              <GlassButton
                type="button"
                variant="soft"
                size="sm"
                aria-disabled={stopping}
                onClick={() => {
                  if (stopping) return;
                  setStopping(true);
                  controller.current?.abort('cancelled');
                }}
              >
                {stopping ? m.identify.stopping : m.common.cancel}
              </GlassButton>
            ) : (
              <>
                <GlassButton
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={applying}
                  onClick={onClose}
                >
                  {m.common.close}
                </GlassButton>
                {needsInput(method) && (
                  <GlassButton
                    ref={listenButton}
                    type="button"
                    variant="soft"
                    size="sm"
                    aria-disabled={cannotListen}
                    onClick={() => {
                      if (cannotListen) return;
                      withServiceConsent(method, () => {
                        const live = currentCapture.current;
                        if (live !== null) void listen(method, live);
                      });
                    }}
                  >
                    {pendingCount === count
                      ? m.identify.listen
                      : m.identify.listenRemaining(pendingCount)}
                  </GlassButton>
                )}
                <GlassButton
                  type="button"
                  variant="primary"
                  size="sm"
                  aria-disabled={cannotApply}
                  aria-describedby={review.blocker === null ? undefined : blockerId}
                  onClick={() => {
                    if (cannotApply) return;
                    setHeard(false);
                    setApplying(true);
                    void onApply(review.plan).then((saved) => {
                      setApplying(false);
                      setRefused(!saved);
                      if (saved) onClose();
                    });
                  }}
                >
                  {m.identify.applyTitles}
                </GlassButton>
              </>
            )}
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}

/** What the last search came to, when it has no results to show; empty before the first one. */
function searchNews(state: Search['state'] | undefined, { identify: m }: Messages): string {
  switch (state) {
    case undefined:
      return '';
    case 'searching':
      return m.searching;
    case 'failed':
      return m.searchFailed;
    case 'done':
      return m.noResults;
  }
}

/** Search by name for one track: the text, Search, and the results to pick from. */
function SearchRow({
  row,
  search,
  busy,
  onText,
  onSearch,
  onPick,
}: {
  readonly row: IdentifyRow;
  readonly search: Search | undefined;
  readonly busy: boolean;
  readonly onText: (text: string) => void;
  readonly onSearch: () => void;
  readonly onPick: (result: SearchResult) => void;
}) {
  const messages = useMessages();
  const m = messages.identify;
  const hasResults = search?.state === 'done' && search.results.length > 0;
  const blocker = searchBlocker(row.searchText, messages);
  const unavailable = blocker !== null || busy || search?.state === 'searching';
  const blockerId = useId();
  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2">
        <GlassInput
          aria-label={m.searchTextFor(row.number)}
          value={row.searchText}
          disabled={busy}
          onChange={(event) => {
            onText(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !unavailable) onSearch();
          }}
        />
        <GlassButton
          type="button"
          variant="soft"
          size="sm"
          aria-disabled={unavailable}
          aria-describedby={blocker === null ? undefined : blockerId}
          onClick={() => {
            if (!unavailable) onSearch();
          }}
        >
          {m.search}
        </GlassButton>
      </div>
      {blocker !== null && (
        <span id={blockerId} className="text-xs opacity-80">
          {blocker}
        </span>
      )}
      {/* Always there, so its changes are announced; results have their own list on screen. */}
      <span className={hasResults ? 'sr-only' : 'text-xs'} aria-live="polite">
        {hasResults ? m.resultsFor(row.number) : searchNews(search?.state, messages)}
      </span>
      {hasResults && (
        <ul className="flex flex-col gap-1" aria-label={m.resultsFor(row.number)}>
          {search.results.map((result) => (
            <li key={result.id}>
              <GlassButton
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto w-full justify-start text-start whitespace-normal"
                disabled={busy}
                onClick={() => {
                  onPick(result);
                }}
              >
                <bdi>{resultLine(result)}</bdi>
              </GlassButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
