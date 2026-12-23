import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { useState } from 'react';

import { useMessages } from '../language/LanguageContext';
import type { ImportReview } from './csv';

/**
 * Shows what an import would change before anything is written: a different track count, and
 * tracks that do not match the file. Mismatched tracks are skipped unless the user ticks them.
 */
export function ImportDialog({
  fileName,
  review,
  onConfirm,
  onClose,
  returnFocus,
}: {
  readonly fileName: string;
  readonly review: ImportReview;
  /** Called with the 1-based tracks to leave as they are. */
  readonly onConfirm: (skipped: ReadonlySet<number>) => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes. */
  readonly returnFocus?: () => HTMLElement | null;
}) {
  const [labelled, setLabelled] = useState<ReadonlySet<number>>(new Set());
  const skipped = new Set(review.mismatches.map((m) => m.track).filter((t) => !labelled.has(t)));
  const m = useMessages();
  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent closeLabel={m.common.cancel} returnFocus={returnFocus}>
        <GlassDialogTitle className="text-lg font-semibold">{m.import.title}</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.import.from(fileName)}
        </GlassDialogDescription>
        <div className="mt-4 flex flex-col gap-3 text-sm">
          {review.fileTracks !== review.discTracks && (
            <p>
              {m.sentences([
                m.import.counts(review.fileTracks, review.discTracks),
                ...(review.outside.length > 0 ? [m.import.ignored(review.outside)] : []),
              ])}
            </p>
          )}
          {review.mismatches.length === 0 ? (
            <p>{m.import.allMatch}</p>
          ) : (
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-1 font-semibold">{m.import.mismatches}</legend>
              {review.mismatches.map(({ track, file, disc }) => (
                <label key={track} className="flex items-start gap-2">
                  <GlassCheckbox
                    className="mt-0.5"
                    checked={labelled.has(track)}
                    onChange={() => {
                      setLabelled((current) => {
                        const next = new Set(current);
                        if (next.has(track)) next.delete(track);
                        else next.add(track);
                        return next;
                      });
                    }}
                  />
                  <span>{m.import.mismatch(track, file, disc)}</span>
                </label>
              ))}
            </fieldset>
          )}
          <div className="flex justify-end gap-2">
            <GlassButton type="button" variant="ghost" size="sm" onClick={onClose}>
              {m.common.cancel}
            </GlassButton>
            <GlassButton
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                onConfirm(skipped);
              }}
            >
              {m.import.title}
            </GlassButton>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
