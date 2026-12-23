import type { Messages } from '../language/messages/en';

/** An item of a track's context menu. */
export interface TrackAction {
  readonly id: 'play' | 'rename' | 'delete' | 'move-up' | 'move-down';
  readonly label: string;
  /** Why the action cannot run now, or null when it can. */
  readonly reason: string | null;
}

export interface TrackMenuState {
  readonly trackCount: number;
  /** Why editing is unavailable (`editBlocker`), or null. */
  readonly editBlocker: string | null;
  /** Why the player cannot be used (`playerBlocker`), or null. */
  readonly playBlocker: string | null;
  readonly playState: 'playing' | 'paused' | 'none';
}

/**
 * The context menu of a zero-based track: the same actions and reasons as the player and the
 * toolbar, for that track alone.
 */
export function trackActions(track: number, state: TrackMenuState, m: Messages): TrackAction[] {
  const edit = state.editBlocker;
  const labels = m.tracks.actions;
  return [
    {
      id: 'play',
      label: state.playState === 'playing' ? m.player.pause : m.player.play,
      reason: state.playBlocker,
    },
    { id: 'rename', label: labels.rename, reason: edit },
    { id: 'delete', label: labels.delete, reason: edit },
    {
      id: 'move-up',
      label: labels.moveUp,
      reason: edit ?? (track === 0 ? m.tracks.first : null),
    },
    {
      id: 'move-down',
      label: labels.moveDown,
      reason: edit ?? (track === state.trackCount - 1 ? m.tracks.last : null),
    },
  ];
}

/** The track that holds focus after a menu action: the moved track follows its new position. */
export function trackAfterAction(track: number, action: TrackAction['id']): number {
  if (action === 'move-up') return track - 1;
  if (action === 'move-down') return track + 1;
  return track;
}
