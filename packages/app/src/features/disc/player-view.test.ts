import type { DeviceStatus } from '@mdconnect/netmd';
import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { mergeStatus, playerBlocker, playerView, trackPlayState } from './player-view';

const titles = ['Intro', '', 'Outro'];
const at = (state: DeviceStatus['state'], track: number | null, second = 0): DeviceStatus => ({
  discPresent: true,
  state,
  track,
  time: track === null ? null : { minute: 1, second, frame: 0 },
});

describe('playerView', () => {
  it('shows the track number, title, time and state while playing (playback: "Playing")', () => {
    expect(playerView(at('playing', 0, 23), titles, en)).toEqual({
      track: '001',
      title: 'Intro',
      time: '1:23',
      state: 'Playing',
      announcement: 'Playing track 1, Intro',
      playing: true,
    });
  });

  it('shows Untitled for a track without a title', () => {
    expect(playerView(at('paused', 1), titles, en)).toMatchObject({
      title: 'Untitled',
      state: 'Paused',
      playing: false,
    });
  });

  it('shows a stopped device and the track it would play (playback: "Stopped")', () => {
    expect(playerView(at('ready', 2), titles, en)).toMatchObject({
      track: '003',
      state: 'Stopped',
    });
  });

  it('shows no disc and no track (playback: "No disc")', () => {
    const view = playerView(
      { discPresent: false, state: 'noDisc', track: null, time: null },
      [],
      en,
    );
    expect(view).toMatchObject({ track: null, title: null, time: null, state: 'No disc' });
  });

  it('keeps the announcement free of the time, so it changes only with the track or state', () => {
    expect(playerView(at('playing', 0, 1), titles, en).announcement).toBe(
      playerView(at('playing', 0, 2), titles, en).announcement,
    );
  });

  it('says when the device gives no status', () => {
    expect(playerView(null, titles, en)).toMatchObject({
      track: null,
      state: 'No status from the device',
    });
  });
});

describe('playerBlocker (playback: "No disc")', () => {
  it('explains why the controls are unavailable', () => {
    expect(
      playerBlocker({ status: at('ready', 0), reading: false, saving: false, readable: true }, en),
    ).toBeNull();
    expect(
      playerBlocker(
        {
          status: { discPresent: false, state: 'noDisc', track: null, time: null },
          reading: false,
          saving: false,
          readable: true,
        },
        en,
      ),
    ).toBe('Insert a disc to play it.');
    expect(
      playerBlocker({ status: at('ready', 0), reading: true, saving: false, readable: true }, en),
    ).toBe('Wait until the disc is read.');
    expect(
      playerBlocker({ status: at('ready', 0), reading: false, saving: true, readable: true }, en),
    ).toBe('Wait for the current change to finish.');
  });
});

describe('playerBlocker when the device cannot be read', () => {
  it('disables the controls whatever status was seen before (device in use, Hi-MD mode, failed read)', () => {
    expect(
      playerBlocker(
        { status: at('playing', 2), reading: false, saving: false, readable: false },
        en,
      ),
    ).toBe('The device cannot be read, so it cannot play.');
    expect(
      playerBlocker({ status: null, reading: false, saving: false, readable: false }, en),
    ).toBe('The device cannot be read, so it cannot play.');
  });
});

describe('playerBlocker after a read found no disc', () => {
  it('blocks playback even when the device gives no status', () => {
    expect(
      playerBlocker(
        { status: null, reading: false, saving: false, readable: true, noDisc: true },
        en,
      ),
    ).toBe('Insert a disc to play it.');
  });

  it('lets a later status showing a disc enable the controls', () => {
    expect(
      playerBlocker(
        {
          status: at('ready', 0),
          reading: false,
          saving: false,
          readable: true,
          noDisc: true,
        },
        en,
      ),
    ).toBeNull();
  });
});

describe('a disc read clears the status', () => {
  it('blocks playback after a no-disc read, and lets a later poll enable it', () => {
    // Playing, then the disc is swapped out and Refresh finds no disc: the panel clears the status.
    const base = { reading: false, saving: false, readable: true, noDisc: true };
    expect(playerBlocker({ ...base, status: null }, en)).toBe('Insert a disc to play it.');
    // A disc goes back in and a poll sees it.
    expect(playerBlocker({ ...base, status: mergeStatus(null, at('ready', 0)) }, en)).toBeNull();
  });
});

describe('mergeStatus', () => {
  it('keeps the same object for an unchanged status, so nothing re-renders', () => {
    const shown = at('playing', 3);
    expect(mergeStatus(shown, at('playing', 3))).toBe(shown);
  });

  it('keeps the shown status when a read fails', () => {
    const shown = at('playing', 3);
    expect(mergeStatus(shown, null)).toBe(shown);
  });

  it('shows a status equal to one cleared by a disc read (reinserted disc)', () => {
    const before = at('ready', 0);
    // A failed poll leaves the cleared status cleared; then the same status as before comes back.
    const afterFailure = mergeStatus(null, null);
    expect(afterFailure).toBeNull();
    expect(mergeStatus(afterFailure, at('ready', 0))).toEqual(before);
  });
});

describe('trackPlayState (playback: "Play a chosen track")', () => {
  it('marks the playing or paused track and nothing else', () => {
    expect(trackPlayState(at('playing', 2), 2)).toBe('playing');
    expect(trackPlayState(at('paused', 2), 2)).toBe('paused');
    expect(trackPlayState(at('playing', 2), 1)).toBe('none');
    expect(trackPlayState(at('ready', 2), 2)).toBe('none');
    expect(trackPlayState(null, 2)).toBe('none');
  });
});
