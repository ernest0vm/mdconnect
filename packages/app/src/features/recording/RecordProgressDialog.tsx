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
import { progressLabel, summaryLines } from './record-view';
import type { RecordingProgress, RecordingSummary } from './session';

/**
 * Shows the recording while it runs, with Cancel; it cannot be dismissed by accident. Once the
 * recording has ended it shows the summary.
 */
export function RecordProgressDialog({
  progress,
  level,
  summary,
  stopping,
  onCancel,
  onClose,
  returnFocus,
}: {
  readonly progress: RecordingProgress | null;
  readonly level: number;
  readonly summary: RecordingSummary | null;
  readonly stopping: boolean;
  readonly onCancel: () => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes: the control that opened the recording. */
  readonly returnFocus?: () => HTMLElement | null;
}) {
  const m = useMessages();
  const position = progress === null ? m.recording.starting : progressLabel(progress, m);
  const lines = summary === null ? null : summaryLines(summary, m);
  const running = lines === null;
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
        if (summary === null) onCancel();
        else onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={summary === null ? m.recording.cancel : m.common.close}
        returnFocus={returnFocus}
        onInteractOutside={(event) => {
          // A stray click outside must not cancel a recording.
          event.preventDefault();
        }}
        onOpenAutoFocus={(event) => {
          // Focus the message, not Cancel: a stray Space or Enter must not end a long recording.
          event.preventDefault();
          message.current?.focus();
        }}
      >
        <GlassDialogTitle className="text-lg font-semibold">
          {summary === null ? m.recording.recording : m.recording.finishedTitle}
        </GlassDialogTitle>
        <GlassDialogDescription ref={message} tabIndex={-1} className="mt-1 text-sm outline-none">
          {lines === null ? m.recording.keepPlaying(position) : lines[0]}
        </GlassDialogDescription>
        {/* Announces each track and the outcome, not every percentage. */}
        <p className="sr-only" aria-live="polite">
          {lines?.join(' ') ?? (stopping ? m.recording.stopping : position)}
        </p>
        {lines === null ? (
          <>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-sm">{m.recording.recorded(percentText(progress?.share ?? 0))}</p>
                <GlassMeter
                  label={m.recording.trackRecorded}
                  value={progress?.share ?? 0}
                  max={1}
                  valueText={percentText(progress?.share ?? 0)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm">{m.recording.level}</p>
                <GlassMeter
                  label={m.recording.level}
                  value={level}
                  max={1}
                  valueText={percentText(level)}
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <GlassButton
                type="button"
                variant="ghost"
                size="sm"
                aria-disabled={stopping}
                onClick={() => {
                  if (!stopping) onCancel();
                }}
              >
                {stopping ? m.recording.stopping : m.common.cancel}
              </GlassButton>
            </div>
          </>
        ) : (
          <>
            {lines.slice(1).map((line, index) => (
              <p key={index} className="mt-2 text-sm">
                {line}
              </p>
            ))}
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
