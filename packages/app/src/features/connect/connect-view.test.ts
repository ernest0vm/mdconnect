import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { initialConnectState } from './connect-state';
import { connectionNews, disconnectedPlayer } from './connect-view';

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

describe('connectionNews (accessibility: "Device connected")', () => {
  const device = { name: 'Sony MZ-NE410', vendorId: 0x054c, productId: 0x00ca };

  it('is empty before anything connects and after Exit', () => {
    expect(connectionNews(initialConnectState, en)).toBe('');
  });

  it('names the device that connected', () => {
    expect(connectionNews({ ...initialConnectState, device }, en)).toBe('Sony MZ-NE410 connected.');
  });

  it('names the device that was unplugged', () => {
    expect(connectionNews({ ...initialConnectState, unplugged: device }, en)).toBe(
      'Sony MZ-NE410 disconnected.',
    );
  });
});
