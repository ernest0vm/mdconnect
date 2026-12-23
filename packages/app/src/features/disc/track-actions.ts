/**
 * The track toolbar's actions, in order. The connected toolbar and the one shown unavailable before
 * a device is connected both follow it, so they always match.
 */
export const TRACK_ACTIONS = [
  'rename',
  'moveUp',
  'moveDown',
  'group',
  'delete',
  'record',
  'identify',
] as const;
