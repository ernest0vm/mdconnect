import type { Disc } from '@mdconnect/netmd';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';
import { useId, useMemo, useState } from 'react';

import { useMessages } from '../language/LanguageContext';
import { rich } from '../language/rich';
import { useUploadPreferences } from '../upload/UploadPreferencesContext';
import { currentTitles, titleForm, type TitleForm, type TitleTarget } from './title-form';

export interface TitleDialogProps {
  readonly disc: Disc;
  readonly target: TitleTarget;
  readonly heading: string;
  readonly saveLabel: string;
  readonly onSave: (form: TitleForm) => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes, for a dialog opened from a menu. */
  readonly returnFocus?: (() => HTMLElement | null) | undefined;
}

/** One title input with what will be stored and the space left. */
function TitleField({
  label,
  value,
  stored,
  remaining,
  error,
  onChange,
}: {
  label: string;
  value: string;
  stored: string;
  remaining: string;
  /** What is wrong with the title and how to fix it, or null. */
  error: string | null;
  onChange: (value: string) => void;
}) {
  const m = useMessages();
  const id = useId();
  const hint = `${id}-hint`;
  const problem = `${id}-problem`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <GlassInput
        id={id}
        value={value}
        aria-invalid={error !== null}
        aria-describedby={error === null ? hint : `${problem} ${hint}`}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
      <p id={hint} className="text-xs opacity-80">
        {stored !== value && value !== '' ? (
          <>
            {rich(m.titles.savedAs, {
              stored: () => (
                <bdi key="stored" className="font-mono">
                  {stored}
                </bdi>
              ),
            })}{' '}
          </>
        ) : null}
        {remaining}
      </p>
      {error !== null && (
        <p
          id={problem}
          role="alert"
          className="text-sm font-semibold text-red-800 dark:text-red-200"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/** Edits a half-width and a full-width title, showing what will be stored and the space left. */
export function TitleDialog({
  disc,
  target,
  heading,
  saveLabel,
  onSave,
  onClose,
  returnFocus,
}: TitleDialogProps) {
  const m = useMessages();
  // With Full-width titles off, the stored full-width title is kept exactly as it is.
  const showFullWidth = useUploadPreferences().preferences.fullWidth;
  const [input, setInput] = useState(() => currentTitles(disc, target));
  const form = useMemo(
    () => titleForm(disc, target, input, { editFullWidth: showFullWidth }),
    [disc, target, input, showFullWidth],
  );
  const changed = form.halfWidthChanged || form.fullWidthChanged || target.kind === 'new-group';
  const problem = form.fits ? null : m.titles.doesNotFit;
  // Told on the title being changed.
  const fullWidthProblem = form.fullWidthChanged && !form.halfWidthChanged;
  const left = m.titles.left(form.remaining.halfWidth);
  const canSave = form.fits && changed && !form.missingTitle;

  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent closeLabel={m.common.cancel} returnFocus={returnFocus}>
        <GlassDialogTitle className="text-lg font-semibold">{heading}</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.sentences([m.titles.stores, ...(showFullWidth ? [m.titles.storesFullWidth] : [])])}
        </GlassDialogDescription>
        <form
          className="mt-4 flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canSave) onSave(form);
          }}
        >
          <TitleField
            label={m.titles.title}
            value={input.halfWidth}
            stored={form.halfWidth}
            remaining={form.missingTitle ? m.sentences([m.titles.groupNeedsTitle, left]) : left}
            error={fullWidthProblem ? null : problem}
            onChange={(halfWidth) => {
              setInput((current) => ({ ...current, halfWidth }));
            }}
          />
          {showFullWidth && (
            <TitleField
              label={m.titles.fullWidth}
              value={input.fullWidth}
              stored={form.fullWidth}
              remaining={m.titles.fullWidthLeft(Math.floor(form.remaining.fullWidth / 2))}
              error={fullWidthProblem ? problem : null}
              onChange={(fullWidth) => {
                setInput((current) => ({ ...current, fullWidth }));
              }}
            />
          )}
          <div className="flex justify-end gap-2">
            <GlassButton type="button" variant="ghost" size="sm" onClick={onClose}>
              {m.common.cancel}
            </GlassButton>
            <GlassButton type="submit" variant="primary" size="sm" disabled={!canSave}>
              {saveLabel}
            </GlassButton>
          </div>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  );
}
