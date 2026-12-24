import { useEffect, useId } from 'react';

import { useMessages } from '../language/LanguageContext';
import { AudioInputField } from '../recording/AudioInputField';
import type { LiveCapture } from '../recording/capture-source';
import { useLiveInput } from '../recording/useLiveInput';
import { listeningEstimate, methodChoices, needsInput, type IdentifyRow } from './identify-view';
import type { IdentifyMethod } from './recognition-preferences';
import { TITLE_FORMATS, type TitleFormat } from './title-format';

const selectClass =
  'rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm';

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

/** How to find the songs: the method, the input it listens to, and how new titles are written. */
export function IdentifyOptions({
  method,
  format,
  shazamAvailable,
  pending,
  busy,
  asking,
  onMethod,
  onFormat,
  onCapture,
}: {
  readonly method: IdentifyMethod;
  readonly format: TitleFormat;
  readonly shazamAvailable: boolean;
  /** The rows that the next listen is for. */
  readonly pending: readonly IdentifyRow[];
  readonly busy: boolean;
  /** Whether the consent prompt waits for an answer. */
  readonly asking: boolean;
  readonly onMethod: (method: IdentifyMethod) => void;
  readonly onFormat: (format: TitleFormat) => void;
  /** Gets the open input. Keep it the same between renders: a new one closes the capture. */
  readonly onCapture: (capture: LiveCapture | null) => void;
}) {
  const m = useMessages();
  const formatId = useId();
  return (
    <>
      <fieldset className="flex flex-col gap-1" disabled={busy || asking}>
        <legend className="mb-1 font-semibold">{m.identify.method}</legend>
        {methodChoices(shazamAvailable, m).map((choice) => (
          <label key={choice.method} className="flex items-start gap-2">
            <input
              type="radio"
              name="identify-method"
              className="mt-0.5 accent-indigo-600 dark:accent-indigo-300"
              value={choice.method}
              checked={method === choice.method}
              disabled={choice.blocker !== null}
              onChange={() => {
                onMethod(choice.method);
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
          <p>{m.sentences([m.identify.connect, listeningEstimate(pending, method, m)])}</p>
          {/* The input stays put while the consent prompt waits, so the listen uses it. */}
          <ListeningInput locked={busy || asking} onCapture={onCapture} />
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
            onFormat(event.target.value as TitleFormat);
          }}
        >
          {TITLE_FORMATS.map((value) => (
            <option key={value} value={value}>
              {m.upload.titleSources[value]}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
