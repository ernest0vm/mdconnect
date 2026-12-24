import type { Disc } from '@mdconnect/netmd';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import { useId, useRef, useState } from 'react';

import { ConsentPrompt } from '../../ConsentPrompt';
import { useMessages } from '../language/LanguageContext';
import { ConvertList } from './ConvertList';
import { ConvertOptions } from './ConvertOptions';
import type { Encoder, RecordingMode } from './convert-track';
import { loadItem, type LoadedItem } from './item-loader';
import type { UploadPreferences } from './upload-preferences';
import { fitView, initialMode, ONLINE_ENCODER_HOST, type ConvertItem } from './upload-view';
import { useConvertItems } from './useConvertItems';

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
  const { items, titleSource, rejected, chooseTitleSource, add, setTitles, move, remove } =
    useConvertItems(files, preferences.titleSource, load);
  const [mode, setMode] = useState<RecordingMode>(() => initialMode(preferences.mode, modes));
  const [encoder, setEncoder] = useState<Encoder>(preferences.encoder);
  // Shared with Settings and the rename dialogs, so it follows changes made elsewhere.
  const { fullWidth } = preferences;
  const [replayGain, setReplayGain] = useState(preferences.replayGain);
  const [askConsent, setAskConsent] = useState(false);
  const uploadButton = useRef<HTMLButtonElement>(null);
  /** Whether the upload started, which opens a dialog that takes the focus itself. */
  const started = useRef(false);
  const id = useId();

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
          <ConvertOptions
            modes={modes}
            chosen={chosen}
            offersEncoder={lp}
            onMode={(value) => {
              setMode(value);
              // A pending consent prompt is about the choice that opened it.
              setAskConsent(false);
            }}
            onEncoder={(value) => {
              setEncoder(value);
              setAskConsent(false);
            }}
            onTitleSource={chooseTitleSource}
            onFullWidth={(shown) => {
              onPreferences({ ...preferences, fullWidth: shown });
            }}
            onReplayGain={setReplayGain}
          />

          <ConvertList
            items={items}
            rejected={rejected}
            fullWidth={fullWidth}
            onType={setTitles}
            onMove={move}
            onRemove={remove}
            onAdd={add}
          />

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
