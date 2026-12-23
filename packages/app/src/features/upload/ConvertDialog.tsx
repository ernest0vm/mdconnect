import type { Disc } from '@mdconnect/netmd';
import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';
import { MoveDownIcon, MoveUpIcon, RemoveIcon } from '@mdconnect/ui/components/glassyui/list-icons';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import { useEffect, useId, useRef, useState } from 'react';

import { ConsentPrompt } from '../../ConsentPrompt';
import { useMessages } from '../language/LanguageContext';
import type { Encoder, RecordingMode } from './convert-track';
import { loadItem, loadItemSafely, type LoadedItem } from './item-loader';
import { baseName, titleFromSource, type TitleSource } from './title-source';
import type { UploadPreferences } from './upload-preferences';
import {
  audioFiles,
  ENCODERS,
  fitView,
  formatSeconds,
  initialMode,
  modeLabel,
  moveItem,
  ONLINE_ENCODER_HOST,
  removeItem,
  retitle,
  type ConvertItem,
} from './upload-view';

/** What the user chose in the dialog, ready to upload. */
export interface UploadJob {
  readonly items: readonly ConvertItem[];
  readonly mode: RecordingMode;
  readonly preferences: UploadPreferences;
}

export interface ConvertDialogProps {
  readonly files: readonly File[];
  readonly disc: Disc;
  readonly modes: readonly RecordingMode[];
  readonly preferences: UploadPreferences;
  readonly onUpload: (job: UploadJob) => void;
  /** Saves a shared choice made in the dialog: consent to the online encoder, Full-width titles. */
  readonly onPreferences: (preferences: UploadPreferences) => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes without uploading. */
  readonly returnFocus: () => HTMLElement | null;
  readonly load?: (file: File) => Promise<LoadedItem>;
}

const radioClass =
  'size-4 shrink-0 cursor-pointer accent-indigo-600 dark:accent-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600';

let nextId = 1;

function newItem(file: File): ConvertItem {
  return {
    id: nextId++,
    file,
    tags: null,
    durationSeconds: null,
    atrac: null,
    problem: null,
    title: baseName(file.name),
    fullWidthTitle: '',
    edited: false,
  };
}

function RadioRow<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  readonly legend: string;
  readonly name: string;
  readonly options: readonly { readonly value: T; readonly label: string }[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={name}
              className={radioClass}
              checked={value === option.value}
              onChange={() => {
                onChange(option.value);
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Lists the files to upload with their titles, and the recording options. Shows whether the
 * tracks fit on the disc, and asks before the online encoder is first used.
 */
export function ConvertDialog({
  files,
  disc,
  modes,
  preferences,
  onUpload,
  onPreferences,
  onClose,
  returnFocus,
  load = loadItem,
}: ConvertDialogProps) {
  const m = useMessages();
  const [items, setItems] = useState<readonly ConvertItem[]>(() => files.map(newItem));
  const [mode, setMode] = useState<RecordingMode>(() => initialMode(preferences.mode, modes));
  const [encoder, setEncoder] = useState<Encoder>(preferences.encoder);
  const [titleSource, setTitleSource] = useState<TitleSource>(preferences.titleSource);
  // Shared with Settings and the rename dialogs, so it follows changes made elsewhere.
  const { fullWidth } = preferences;
  const [replayGain, setReplayGain] = useState(preferences.replayGain);
  const [askConsent, setAskConsent] = useState(false);
  const [rejected, setRejected] = useState<readonly string[]>([]);
  const loading = useRef(new Set<number>());
  // A load that finishes after the source changed must title with the current source.
  const sourceRef = useRef(titleSource);
  const moreInput = useRef<HTMLInputElement>(null);
  const addMoreButton = useRef<HTMLButtonElement>(null);
  const uploadButton = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  /** A file being removed, whose button had the focus. */
  const removing = useRef<{ readonly id: number; readonly at: number } | null>(null);
  /** Whether the upload started, which opens a dialog that takes the focus itself. */
  const started = useRef(false);
  const id = useId();

  // The focus goes to the file that took the removed one's place, or to the one before it.
  useEffect(() => {
    const removed = removing.current;
    // A file that finishes loading changes the list too, maybe before the removal shows.
    if (removed === null || items.some((item) => item.id === removed.id)) return;
    removing.current = null;
    const at = Math.min(removed.at, items.length - 1);
    const next = list.current?.children[at]?.querySelector<HTMLElement>('[data-remove]');
    (next ?? addMoreButton.current)?.focus();
  }, [items]);

  // Read each new file once: its tags, length and whether it is pre-encoded ATRAC3.
  useEffect(() => {
    for (const item of items) {
      if (item.tags !== null || loading.current.has(item.id)) continue;
      loading.current.add(item.id);
      // Any loader, the default or one passed in, ends with a result: a failure marks the file.
      void loadItemSafely(item.file, load).then((loaded) => {
        setItems((current) =>
          current.map((entry) =>
            entry.id !== item.id
              ? entry
              : {
                  ...entry,
                  ...loaded,
                  title: entry.edited
                    ? entry.title
                    : titleFromSource(sourceRef.current, loaded.tags ?? {}, entry.file.name),
                },
          ),
        );
      });
    }
  }, [items, load]);

  const lp = mode === 'lp2' || mode === 'lp4';
  const uploadCount = items.filter((item) => item.problem === null).length;
  // Pre-encoded ATRAC3 files are uploaded as they are and never sent to the online encoder.
  const sentCount = items.filter((item) => item.problem === null && item.atrac === null).length;
  const sendsOnline = lp && encoder === 'online' && sentCount > 0;
  // Derived from the current list, so the prompt goes away once nothing would be sent.
  const consentPending = askConsent && sendsOnline;
  const fit = fitView(items, mode, disc, fullWidth, m);
  const chosen: UploadPreferences = {
    mode,
    titleSource,
    fullWidth,
    replayGain,
    encoder,
    onlineConsent: preferences.onlineConsent,
  };

  const upload = (consented: UploadPreferences = chosen) => {
    started.current = true;
    onUpload({ items, mode, preferences: consented });
  };
  const addFiles = (picked: readonly File[]) => {
    const { accepted, rejected: others } = audioFiles(picked);
    setRejected(others);
    setItems((current) => [...current, ...accepted.map(newItem)]);
  };

  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={m.common.cancel}
        className="max-w-2xl"
        returnFocus={returnFocus}
        onCloseAutoFocus={(event) => {
          if (started.current) event.preventDefault();
        }}
      >
        <GlassDialogTitle className="text-lg font-semibold">{m.upload.addTracks}</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.upload.description}
        </GlassDialogDescription>
        <div className="mt-4 flex flex-col gap-4">
          <RadioRow
            legend={m.upload.recordingMode}
            name={`${id}-mode`}
            value={mode}
            options={modes.map((value) => ({ value, label: modeLabel(value, m) }))}
            onChange={(value) => {
              setMode(value);
              // A pending consent prompt is about the choice that opened it.
              setAskConsent(false);
            }}
          />
          {lp && (
            <div className="flex flex-col gap-1.5">
              <RadioRow
                legend={m.upload.lpEncoder}
                name={`${id}-encoder`}
                value={encoder}
                options={ENCODERS.map((value) => ({ value, label: m.upload.encoders[value] }))}
                onChange={(value) => {
                  setEncoder(value);
                  setAskConsent(false);
                }}
              />
              <p className="text-xs opacity-80">
                {encoder === 'built-in'
                  ? m.upload.builtInHint
                  : m.upload.onlineHint(ONLINE_ENCODER_HOST)}
              </p>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-source`} className="text-sm font-semibold">
              {m.upload.titlesFrom}
            </label>
            <select
              id={`${id}-source`}
              className="rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm"
              value={titleSource}
              onChange={(event) => {
                const source = event.target.value as TitleSource;
                setTitleSource(source);
                sourceRef.current = source;
                setItems((current) => retitle(current, source));
              }}
            >
              {Object.entries(m.upload.titleSources).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <label className="flex items-center gap-2 text-sm">
              <GlassCheckbox
                checked={fullWidth}
                onChange={() => {
                  onPreferences({ ...preferences, fullWidth: !fullWidth });
                }}
              />
              {m.upload.fullWidthTitles}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <GlassCheckbox
                checked={replayGain}
                onChange={() => {
                  setReplayGain((value) => !value);
                }}
              />
              {m.upload.replayGain}
            </label>
          </div>

          <ol ref={list} aria-label={m.upload.listLabel} className="flex flex-col gap-2">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="flex flex-col gap-1.5 rounded-xl border border-[var(--lg-border)] p-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-6 text-end text-sm tabular-nums opacity-80">{index + 1}</span>
                  <GlassInput
                    aria-label={m.upload.titleOf(index + 1)}
                    className="min-w-0 flex-1"
                    value={item.title}
                    onChange={(event) => {
                      const title = event.target.value;
                      setItems((current) =>
                        current.map((entry) =>
                          entry.id === item.id ? { ...entry, title, edited: true } : entry,
                        ),
                      );
                    }}
                  />
                  <GlassButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={m.upload.moveUp(index + 1)}
                    aria-disabled={index === 0}
                    onClick={() => {
                      if (index > 0) setItems((current) => moveItem(current, index, -1));
                    }}
                  >
                    <MoveUpIcon />
                  </GlassButton>
                  <GlassButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={m.upload.moveDown(index + 1)}
                    aria-disabled={index === items.length - 1}
                    onClick={() => {
                      if (index < items.length - 1) {
                        setItems((current) => moveItem(current, index, 1));
                      }
                    }}
                  >
                    <MoveDownIcon />
                  </GlassButton>
                  <GlassButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    data-remove
                    aria-label={m.upload.remove(index + 1)}
                    onClick={() => {
                      removing.current = { id: item.id, at: index };
                      setItems((current) => removeItem(current, index));
                    }}
                  >
                    <RemoveIcon />
                  </GlassButton>
                </div>
                {fullWidth && (
                  <div className="ps-8">
                    <GlassInput
                      aria-label={m.upload.fullWidthTitleOf(index + 1)}
                      value={item.fullWidthTitle}
                      onChange={(event) => {
                        const fullWidthTitle = event.target.value;
                        setItems((current) =>
                          current.map((entry) =>
                            entry.id === item.id ? { ...entry, fullWidthTitle } : entry,
                          ),
                        );
                      }}
                    />
                  </div>
                )}
                <p className="ms-8 flex flex-wrap items-center gap-2 text-xs opacity-80">
                  <bdi className="[overflow-wrap:anywhere]">{item.file.name}</bdi>
                  {item.durationSeconds !== null && item.problem === null && (
                    <span>{formatSeconds(item.durationSeconds)}</span>
                  )}
                  {item.durationSeconds === null && <span>{m.upload.reading}</span>}
                  {item.atrac !== null && (
                    <GlassBadge tone="blue">
                      {m.upload.already(modeLabel(item.atrac, m))}
                    </GlassBadge>
                  )}
                  {item.problem !== null && (
                    <GlassBadge tone="orange">
                      {m.upload.willBeSkipped(m.upload.skipReasons[item.problem])}
                    </GlassBadge>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <div>
            <GlassButton
              ref={addMoreButton}
              type="button"
              variant="soft"
              size="sm"
              onClick={() => moreInput.current?.click()}
            >
              {m.upload.addMore}
            </GlassButton>
            <input
              ref={moreInput}
              type="file"
              multiple
              accept="audio/*,.oma,.at3,.flac,.m4a,.opus"
              className="hidden"
              onChange={(event) => {
                addFiles([...(event.target.files ?? [])]);
                event.target.value = '';
              }}
            />
          </div>
          {rejected.length > 0 && (
            <p role="status" className="text-sm">
              {m.upload.notAudio(rejected)}
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <GlassMeter
              label={m.upload.timeNeeded}
              value={fit.neededSeconds}
              max={Math.max(fit.freeSeconds, fit.neededSeconds, 1)}
              valueText={fit.text}
            />
            <p className="text-sm">{m.upload.inSpTime(fit.text)}</p>
            {fit.titlesShortened && <p className="text-sm">{m.upload.titlesShortened}</p>}
            {fit.reason !== null && (
              <p id={`${id}-reason`} role="status" className="text-sm font-semibold">
                {fit.reason}
              </p>
            )}
          </div>

          {consentPending && (
            <ConsentPrompt
              title={m.upload.consentTitle(ONLINE_ENCODER_HOST)}
              body={m.upload.consent(ONLINE_ENCODER_HOST, sentCount)}
              agreeLabel={m.upload.sendAndUpload}
              declineLabel={m.upload.useBuiltIn}
              // The list can change while the prompt is open; it starts only what could upload.
              agreeBlocked={!fit.canUpload}
              onAgree={() => {
                const consented = { ...chosen, onlineConsent: true };
                onPreferences(consented);
                upload(consented);
              }}
              onDecline={() => {
                uploadButton.current?.focus();
                setAskConsent(false);
                setEncoder('built-in');
              }}
            />
          )}

          <div className="flex justify-end gap-2">
            <GlassButton type="button" variant="ghost" size="sm" onClick={onClose}>
              {m.common.cancel}
            </GlassButton>
            <GlassButton
              ref={uploadButton}
              type="button"
              variant="primary"
              size="sm"
              aria-disabled={!fit.canUpload || consentPending}
              aria-describedby={fit.reason === null ? undefined : `${id}-reason`}
              onClick={() => {
                if (!fit.canUpload || consentPending) return;
                if (sendsOnline && !preferences.onlineConsent) setAskConsent(true);
                else upload();
              }}
            >
              {m.upload.upload(uploadCount)}
            </GlassButton>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
