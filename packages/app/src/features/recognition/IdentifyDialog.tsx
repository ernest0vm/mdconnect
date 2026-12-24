import type { Disc } from '@mdconnect/netmd';
import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { useEffect, useId, useRef, useState } from 'react';

import { ConsentPrompt } from '../../ConsentPrompt';
import type { EditPlan } from '../disc/edit-plan';
import { useMessages } from '../language/LanguageContext';
import type { LiveCapture } from '../recording/capture-source';
import type { RecordingDeck, RecordingTrack } from '../recording/session';
import { useUploadPreferences } from '../upload/UploadPreferencesContext';
import { reviewNewTitles } from './apply-titles';
import type { ShazamAsk } from './identifiers';
import {
  consentNeeded,
  consentNotice,
  endingNotice,
  foundCount,
  identifyProgressLabel,
  initialRows,
  needsInput,
  rowsToListen,
  searchBlocker,
  titlesToApply,
  withResult,
  type IdentifyRow,
} from './identify-view';
import { IdentifyOptions } from './IdentifyOptions';
import { NewTitlesTable } from './NewTitlesTable';
import {
  availableMethod,
  withConsent,
  type IdentifyMethod,
  type RecognitionService,
} from './recognition-preferences';
import { useRecognitionPreferences } from './RecognitionPreferencesContext';
import { useListening } from './useListening';
import { useSongSearch } from './useSongSearch';

/** What waits for the user to agree. It keeps no title or text, since they can change meanwhile. */
type Request =
  | { readonly kind: 'listen'; readonly method: IdentifyMethod }
  /** The search of the row at this position. */
  | { readonly kind: 'search'; readonly method: 'search'; readonly position: number };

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
  const blockerId = useId();
  const { preferences, setPreferences } = useRecognitionPreferences();
  const fullWidthTitles = useUploadPreferences().preferences.fullWidth;
  const method = availableMethod(preferences.method, shazam !== undefined);
  const format = preferences.titleFormat;
  const [rows, setRows] = useState<IdentifyRow[]>(() => initialRows(tracks));
  const { searches, search } = useSongSearch();
  const [capture, setCapture] = useState<LiveCapture | null>(null);
  const { listening, stopping, progress, ended, heard, listen, stop, forgetHeard } = useListening({
    deck,
    shazam,
    onResult: (track, result) => {
      setRows((current) =>
        withResult(
          current,
          current.findIndex((row) => row.index === track),
          result,
        ),
      );
    },
    onListeningChange,
    onInterrupted,
  });
  const [applying, setApplying] = useState(false);
  /** Whether the titles were not saved, which the panel can't tell from behind the dialog. */
  const [refused, setRefused] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);
  const listenButton = useRef<HTMLButtonElement>(null);
  /** A consent the user must answer before the request sends anything to the service. */
  const [asking, setAsking] = useState<{
    readonly service: RecognitionService;
    readonly request: Request;
    /** The control that had the focus, which gets it back. */
    readonly asker: HTMLElement | null;
  } | null>(null);
  const wasListening = useRef(false);
  // Listening swaps the buttons. The focus goes to the message, not to Cancel, where a stray Space
  // or Enter would stop it, and back to the button that listens once it ends.
  useEffect(() => {
    if (listening) status.current?.focus();
    else if (wasListening.current) listenButton.current?.focus();
    wasListening.current = listening;
  }, [listening]);

  const updateRow = (position: number, change: Partial<IdentifyRow>) => {
    setRows((current) => current.map((row, at) => (at === position ? { ...row, ...change } : row)));
  };

  const review = reviewNewTitles(
    disc,
    titlesToApply(rows, format),
    { fullWidth: fullWidthTitles },
    m,
  );
  const busy = listening || applying;
  const pending = rowsToListen(rows);
  const cannotListen = capture === null || pending.length === 0 || applying || asking !== null;
  const cannotApply = review.blocker !== null || applying;

  /** Listens or searches with the rows as they are now; does nothing when they need neither. */
  const carryOut = (request: Request) => {
    if (request.kind === 'listen') {
      if (capture === null || pending.length === 0) return;
      setRefused(false);
      void listen(request.method, capture, pending);
      return;
    }
    const text = rows[request.position]?.searchText ?? '';
    if (searchBlocker(text, m) === null) search(request.position, text);
  };

  /** Carries out the request, once the user agreed to send data to its service. */
  const withServiceConsent = (request: Request) => {
    const service = consentNeeded(preferences, request.method);
    if (service === null) {
      carryOut(request);
      return;
    }
    const { activeElement } = document;
    setAsking({
      service,
      request,
      asker: activeElement instanceof HTMLElement ? activeElement : null,
    });
  };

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
          <IdentifyOptions
            method={method}
            format={format}
            shazamAvailable={shazam !== undefined}
            pending={pending}
            busy={busy}
            asking={asking !== null}
            onMethod={(chosen) => {
              setPreferences({ ...preferences, method: chosen });
            }}
            onFormat={(titleFormat) => {
              setPreferences({ ...preferences, titleFormat });
            }}
            onCapture={setCapture}
          />

          {asking !== null && (
            <ConsentPrompt
              title={consentNotice(asking.service, m).title}
              body={consentNotice(asking.service, m).body}
              agreeLabel={m.identify.agree}
              declineLabel={m.identify.decline}
              agreeBlocked={applying}
              onAgree={() => {
                setPreferences(withConsent(preferences, asking.service));
                asking.asker?.focus();
                setAsking(null);
                carryOut(asking.request);
              }}
              onDecline={() => {
                asking.asker?.focus();
                setAsking(null);
              }}
            />
          )}

          <NewTitlesTable
            rows={rows}
            method={method}
            format={format}
            titles={review.titles}
            searches={searches}
            busy={busy}
            onChange={updateRow}
            onSearch={(position) => {
              withServiceConsent({ kind: 'search', method: 'search', position });
            }}
            onPick={(position, { song }) => {
              setRows((current) => withResult(current, position, { kind: 'found', song }));
            }}
          />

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
                onClick={stop}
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
                      withServiceConsent({ kind: 'listen', method });
                    }}
                  >
                    {pending.length === count
                      ? m.identify.listen
                      : m.identify.listenRemaining(pending.length)}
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
                    forgetHeard();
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
