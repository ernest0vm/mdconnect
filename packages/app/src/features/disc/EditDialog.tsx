import type { Disc } from '@mdconnect/netmd';
import { useRef } from 'react';

import { useMessages } from '../language/LanguageContext';
import { DeleteDialog } from './DeleteDialog';
import { TRACKS_REGION_ID } from './DiscAreas';
import {
  deleteTracksPlan,
  groupTracksPlan,
  renameDiscPlan,
  renameGroupPlan,
  renameTrackPlan,
  type EditPlan,
} from './edit-plan';
import type { Selection } from './editing';
import { TitleDialog } from './TitleDialog';
import { trackRow } from './TrackTable';

/** What the editor asks before it changes the disc: a title, or whether to delete. */
export type EditQuestion =
  | { readonly kind: 'rename-disc' }
  /** `fromMenu`: opened from the track's context menu, so focus goes back to its row. */
  | { readonly kind: 'rename-track'; readonly index: number; readonly fromMenu?: boolean }
  | { readonly kind: 'new-group'; readonly tracks: readonly number[] }
  | { readonly kind: 'rename-group'; readonly track: number }
  | { readonly kind: 'delete'; readonly tracks: readonly number[]; readonly fromMenu?: boolean };

/** Runs a plan; `selectAfter` and `afterSave` apply once the device saved it. */
export type RunEdit = (plan: EditPlan, selectAfter?: Selection, afterSave?: () => void) => void;

/** The dialog for a question, which turns its answer into an edit plan. */
export function EditDialog({
  question,
  raw,
  onEdit,
  onClose,
  onEmptied,
}: {
  readonly question: EditQuestion;
  readonly raw: Disc;
  readonly onEdit: RunEdit;
  readonly onClose: () => void;
  /** Called once every track on the disc was deleted. */
  readonly onEmptied: () => void;
}) {
  const m = useMessages();
  /** Whether the deletion was confirmed, which decides where focus goes when its dialog closes. */
  const deleteConfirmed = useRef(false);
  switch (question.kind) {
    case 'rename-disc':
      return (
        <TitleDialog
          disc={raw}
          target={{ kind: 'disc' }}
          heading={m.disc.rename}
          saveLabel={m.tracks.actions.rename}
          onClose={onClose}
          onSave={(form) => {
            onEdit(
              renameDiscPlan(form.halfWidth, form.fullWidthChanged ? form.fullWidth : undefined),
            );
          }}
        />
      );
    case 'rename-track':
      return (
        <TitleDialog
          disc={raw}
          target={{ kind: 'track', index: question.index }}
          heading={m.titles.renameTrack(question.index + 1)}
          saveLabel={m.tracks.actions.rename}
          returnFocus={question.fromMenu === true ? () => trackRow(question.index) : undefined}
          onClose={onClose}
          onSave={(form) => {
            onEdit(
              renameTrackPlan(
                question.index,
                form.halfWidth,
                form.fullWidthChanged ? form.fullWidth : undefined,
              ),
            );
          }}
        />
      );
    case 'new-group':
      return (
        <TitleDialog
          disc={raw}
          target={{ kind: 'new-group', tracks: question.tracks }}
          heading={m.titles.groupTracks(question.tracks.length)}
          saveLabel={m.tracks.actions.group}
          onClose={onClose}
          onSave={(form) => {
            const plan = groupTracksPlan(raw, question.tracks, form.halfWidth, form.fullWidth);
            if (plan.kind === 'plan') onEdit(plan, new Set());
          }}
        />
      );
    case 'rename-group':
      return (
        <TitleDialog
          disc={raw}
          target={{ kind: 'group', track: question.track }}
          heading={m.tracks.renameGroup}
          saveLabel={m.tracks.actions.rename}
          onClose={onClose}
          onSave={(form) => {
            onEdit(
              renameGroupPlan(
                raw,
                question.track,
                form.halfWidth,
                form.fullWidthChanged ? form.fullWidth : undefined,
              ),
            );
          }}
        />
      );
    case 'delete':
      return (
        <DeleteDialog
          count={question.tracks.length}
          returnFocus={
            question.fromMenu === true
              ? () =>
                  // A confirmed delete removes the row, so focus goes to the tracks region.
                  deleteConfirmed.current
                    ? document.getElementById(TRACKS_REGION_ID)
                    : trackRow(question.tracks[0] ?? 0)
              : undefined
          }
          onClose={onClose}
          onConfirm={() => {
            deleteConfirmed.current = true;
            onEdit(deleteTracksPlan(raw, question.tracks), new Set(), () => {
              if (question.tracks.length === raw.trackCount) onEmptied();
            });
          }}
        />
      );
  }
}
