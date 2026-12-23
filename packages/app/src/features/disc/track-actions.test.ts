import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { TRACK_ACTIONS } from './track-actions';

describe('TRACK_ACTIONS', () => {
  it('lists the track toolbar in its order', () => {
    expect(TRACK_ACTIONS.map((action) => en.tracks.actions[action])).toEqual([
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
