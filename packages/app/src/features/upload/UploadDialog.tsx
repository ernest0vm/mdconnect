import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import { useEffect, useRef } from 'react';

import { percentText } from '../../percent';
import { useMessages } from '../language/LanguageContext';
import type { Messages } from '../language/messages/en';

/** What the upload dialog shows. `finished` holds the closing summary once the upload is over. */
export interface UploadProgress {
  readonly total: number;
  /** Zero-based index of the track being transferred, or converted before the first transfer. */
  readonly index: number;
  readonly title: string;
  /** Conversion of the current or next track, from 0 to 1. */
  readonly converting: number;
  readonly writtenBytes: number;
  readonly totalBytes: number;
  readonly stopping: boolean;
  /** The closing lines, written in the language on screen; null while the upload runs. */
  readonly finished: ((m: Messages) => readonly string[]) | null;
}

/**
 * Shows the upload while it runs. It cannot be dismissed then: closing it asks to cancel, which
 * stops after the track being transferred. Once the upload is over it shows the summary.
 */
export function UploadDialog({
  progress,
  onCancel,
  onClose,
  returnFocus,
}: {
  readonly progress: UploadProgress;
  readonly onCancel: () => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes: the control that starts an upload. */
  readonly returnFocus: () => HTMLElement | null;
}) {
  const m = useMessages();
  const finished = progress.finished === null ? null : progress.finished(m);
  const position = m.tracks.progress(
    progress.index + 1,
    progress.total,
    progress.title || m.tracks.untitled,
  );
  const running = finished === null;
  const message = useRef<HTMLParagraphElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!running) done.current?.focus();
  }, [running]);
  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (open) return;
        if (finished === null) onCancel();
        else onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={finished === null ? m.upload.cancel : m.common.close}
        returnFocus={returnFocus}
        onOpenAutoFocus={(event) => {
          // Focus the message, not Cancel: a stray Space or Enter must not stop the upload.
          event.preventDefault();
          message.current?.focus();
        }}
        onInteractOutside={(event) => {
          // A stray click outside must not cancel an upload.
          event.preventDefault();
        }}
      >
        <GlassDialogTitle className="text-lg font-semibold">
          {finished === null ? m.upload.uploading : m.upload.finishedTitle}
        </GlassDialogTitle>
        <GlassDialogDescription ref={message} tabIndex={-1} className="mt-1 text-sm outline-none">
          {finished === null ? m.upload.keepConnected(position) : finished[0]}
        </GlassDialogDescription>
        {/* Announces each track and the outcome, not every percentage. */}
        <p className="sr-only" aria-live="polite">
          {finished?.join(' ') ?? (progress.stopping ? m.upload.stopping : position)}
        </p>
        {finished === null ? (
          <>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-sm">
                  {m.upload.converting(percentText(progress.converting, 1))}
                </p>
                <GlassMeter
                  label={m.upload.conversion}
                  value={progress.converting}
                  max={1}
                  valueText={percentText(progress.converting, 1)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm">
                  {m.upload.writingShare(percentText(progress.writtenBytes, progress.totalBytes))}
                </p>
                <GlassMeter
                  label={m.upload.writing}
                  value={progress.writtenBytes}
                  max={Math.max(progress.totalBytes, 1)}
                  valueText={percentText(progress.writtenBytes, progress.totalBytes)}
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <GlassButton
                type="button"
                variant="ghost"
                size="sm"
                aria-disabled={progress.stopping}
                onClick={() => {
                  if (!progress.stopping) onCancel();
                }}
              >
                {progress.stopping ? m.upload.stopping : m.common.cancel}
              </GlassButton>
            </div>
          </>
        ) : (
          <>
            {finished.length > 1 && (
              <ul className="mt-3 flex list-disc flex-col gap-1 ps-5 text-sm">
                {finished.slice(1).map((line, index) => (
                  // Lines can repeat (two files with the same title skipped alike).
                  <li key={index}>{line}</li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs opacity-80">{m.upload.saved}</p>
            <div className="mt-4 flex justify-end">
              <GlassButton ref={done} type="button" variant="primary" size="sm" onClick={onClose}>
                {m.common.done}
              </GlassButton>
            </div>
          </>
        )}
      </GlassDialogContent>
    </GlassDialog>
  );
}
