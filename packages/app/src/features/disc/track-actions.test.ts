import { describe, expect, it } from 'vitest';

import { TRACK_ACTIONS } from './track-actions';

describe('TRACK_ACTIONS', () => {
  it('lists the track toolbar in its order', () => {
    expect(Object.values(TRACK_ACTIONS)).toEqual([
      'Rename',
      'Move up',
      'Move down',
      'Group',
      'Delete',
      'Record',
      'Identify',
    ]);
  });
});
