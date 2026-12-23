import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { disconnectedPlayer } from './connect-view';

describe('texts before connecting', () => {
  it('say why the player is unavailable (app-layout: "Controls before connecting")', () => {
    expect(en.connect.toPlay).toBe('Connect a device to play.');
  });

  it('say why the tracks are empty and cannot be edited (app-layout: "First open")', () => {
    expect(en.connect.toEdit).toBe('Connect a device to see and edit its tracks.');
  });
});

describe('disconnectedPlayer', () => {
  it('says no device is connected instead of a device status', () => {
    const player = disconnectedPlayer(en);
    expect(player.state).toBe('No device connected');
    expect(player.playing).toBe(false);
    expect(player.track).toBeNull();
  });
});
