import type { Messages } from '../language/messages/en';
import type { EditOutcome } from './disc-reader';
import type { EditPlan, GroupTracksResult, LayoutPlan } from './edit-plan';
import { type DeckBusy, deckBusyReason } from './deck-busy';

export type Selection = ReadonlySet<number>;

/** Adds or removes a track from the selection, keeping it sorted. */
export function toggleTrack(selection: Selection, track: number): Selection {
  const next = new Set(selection);
  if (next.has(track)) next.delete(track);
  else next.add(track);
  return new Set([...next].sort((a, b) => a - b));
}

/** Whether none, some or all tracks are selected, for the select-all box. */
export function selectAllState(selection: Selection, trackCount: number): 'none' | 'some' | 'all' {
  if (selection.size === 0) return 'none';
  return selection.size >= trackCount ? 'all' : 'some';
}

/**
 * The final position of a track dragged from `from` and dropped before or after the row at
 * `over`. Positions after `from` shift up by one once the track is taken out.
 */
export function moveDestination(from: number, over: number, side: 'before' | 'after'): number {
  if (side === 'before') return over > from ? over - 1 : over;
  return over >= from ? over : over + 1;
}

/** Why editing is unavailable right now, or null when it is available. */
export function editBlocker(
  state: {
    writeProtected: boolean;
    busy: boolean;
    deckBusy?: DeckBusy;
  },
  m: Messages,
): string | null {
  const deckReason = deckBusyReason(state.deckBusy, m);
  if (deckReason !== null) return deckReason;
  if (state.writeProtected) return m.blocked.protectedEdit;
  if (state.busy) return m.blocked.saving;
  return null;
}

type GroupProblem = Extract<GroupTracksResult, { kind: 'invalid' }>['reason'];

/** Why the selected tracks cannot be grouped, in words. */
export function groupBlocker(reason: GroupProblem, m: Messages): string {
  switch (reason) {
    case 'empty':
      return m.editing.groupEmpty;
    case 'not-consecutive':
      return m.editing.groupNotConsecutive;
    case 'already-grouped':
      return m.editing.groupAlready;
  }
}

/** Why a change was not saved: the device's answer, or `no-room` when it was never sent. */
export type EditFailure = Extract<EditOutcome, { kind: 'failed' }>['reason'] | 'no-room';

/** A readable message for a failed edit; never a raw error. */
export function editFailureMessage(reason: EditFailure, m: Messages): string {
  switch (reason) {
    case 'rejected':
      return m.editing.refused;
    case 'unsupported-title':
      return m.editing.unsupportedTitle;
    case 'failed':
      return m.editing.failed;
    case 'no-room':
      return m.editing.noRoom;
  }
}

/** Why a plan must not run, or null. A plan that would lose groups from the disc title field must not. */
export function planBlocker(plan: EditPlan | LayoutPlan): 'no-room' | null {
  return 'fits' in plan && !plan.fits ? 'no-room' : null;
}
