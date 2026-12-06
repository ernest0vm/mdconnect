/**
 * The track toolbar's actions, in order. The connected toolbar and the one shown unavailable before
 * a device is connected both read it, so they always match.
 */
export const TRACK_ACTIONS = {
  rename: 'Rename',
  moveUp: 'Move up',
  moveDown: 'Move down',
  group: 'Group',
  delete: 'Delete',
  record: 'Record',
  identify: 'Identify',
} as const;
