import { describe, expect, it } from 'vitest';

import { CONNECT_TO_EDIT, CONNECT_TO_PLAY, DISCONNECTED_PLAYER } from './connect-view';

describe('texts before connecting', () => {
  it('say why the player is unavailable (app-layout: "Controls before connecting")', () => {
    expect(CONNECT_TO_PLAY).toBe('Connect a device to play.');
  });

  it('say why the tracks are empty and cannot be edited (app-layout: "First open")', () => {
    expect(CONNECT_TO_EDIT).toBe('Connect a device to see and edit its tracks.');
  });
});

describe('DISCONNECTED_PLAYER', () => {
  it('says no device is connected instead of a device status', () => {
    expect(DISCONNECTED_PLAYER.state).toBe('No device connected');
    expect(DISCONNECTED_PLAYER.playing).toBe(false);
    expect(DISCONNECTED_PLAYER.track).toBeNull();
  });
});
