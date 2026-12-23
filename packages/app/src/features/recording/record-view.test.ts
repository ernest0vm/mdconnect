import { describe, expect, it } from 'vitest';

import { en } from '../language/messages/en';
import { addTracksBlocker } from '../upload/upload-view';
import { editBlocker } from '../disc/editing';
import { playerBlocker } from '../disc/player-view';
import {
  chooseInput,
  inputProblem,
  longTrackWarning,
  progressLabel,
  recordBlocker,
  summaryLines,
} from './record-view';
import { InputLostError, InputProcessingError } from './capture';

const free = { selected: 2, busy: false, playBlocker: null, deckBusy: null } as const;

describe('recordBlocker', () => {
  it('is available with tracks selected and the player usable', () => {
    expect(recordBlocker(free, en)).toBeNull();
  });

  it('asks to select tracks when none are (deck-recording: "Nothing selected")', () => {
    expect(recordBlocker({ ...free, selected: 0 }, en)).toBe('Select tracks to record them.');
  });

  it('does not depend on write protection (deck-recording: "Write-protected disc")', () => {
    // There is no write-protection input at all: recording only reads the disc.
    expect(Object.keys(free)).not.toContain('writeProtected');
  });

  it('waits for a change or upload, and gives the player reason when it cannot play', () => {
    expect(recordBlocker({ ...free, busy: true }, en)).toBe(
      'Wait for the current change or upload to finish.',
    );
    expect(recordBlocker({ ...free, playBlocker: 'Insert a disc to play it.' }, en)).toBe(
      'Insert a disc to play it.',
    );
  });

  it('is unavailable during a recording', () => {
    expect(recordBlocker({ ...free, deckBusy: 'recording' }, en)).toBe(en.blocked.recording);
    expect(recordBlocker({ ...free, deckBusy: 'identifying' }, en)).toBe(en.blocked.identifying);
  });
});

describe('controls during a recording (deck-recording: "Controls blocked")', () => {
  it('say that a recording is in progress, before any other reason', () => {
    expect(editBlocker({ writeProtected: true, busy: true, deckBusy: 'recording' }, en)).toBe(
      en.blocked.recording,
    );
    expect(
      addTracksBlocker({ writeProtected: false, busy: false, deckBusy: 'recording' }, en),
    ).toBe(en.blocked.recording);
    expect(
      playerBlocker(
        {
          status: null,
          reading: false,
          saving: false,
          readable: true,
          deckBusy: 'recording',
        },
        en,
      ),
    ).toBe(en.blocked.recording);
  });
});

describe('chooseInput (deck-recording: "Remembered input")', () => {
  const inputs = [
    { deviceId: 'default', label: 'Default - Built-in Microphone' },
    { deviceId: 'line', label: 'Line In' },
  ];

  it('chooses the remembered input when it is still there', () => {
    expect(chooseInput(inputs, 'line')).toBe('line');
  });

  it('falls back to the system default input, then the first, or none', () => {
    const phoneFirst = [{ deviceId: 'phone', label: 'iPhone Microphone' }, ...inputs];
    expect(chooseInput(phoneFirst, 'gone')).toBe('default');
    expect(chooseInput(phoneFirst, null)).toBe('default');
    expect(chooseInput([{ deviceId: 'line', label: 'Line In' }], null)).toBe('line');
    expect(chooseInput([], 'line')).toBeNull();
  });
});

describe('inputProblem', () => {
  it('explains a refused permission and how to allow it (deck-recording: "Permission refused")', () => {
    const message =
      en.recording.problems[
        inputProblem(Object.assign(new Error('x'), { name: 'NotAllowedError' }))
      ];
    expect(message).toMatch(/cannot hear/u);
    expect(message).toMatch(/Privacy/u);
  });

  it('says when there is no input (deck-recording: "No input")', () => {
    expect(
      en.recording.problems[inputProblem(Object.assign(new Error('x'), { name: 'NotFoundError' }))],
    ).toMatch(/no audio input/u);
  });

  it('describes other failures plainly', () => {
    expect(en.recording.problems[inputProblem(new Error('busy'))]).toMatch(/could not be opened/u);
  });

  it('says when the input stopped, such as an unplugged interface', () => {
    expect(en.recording.problems[inputProblem(new InputLostError())]).toMatch(/input stopped/u);
  });

  it('asks for another input when this one cannot turn off its sound processing (deck-recording: "Processing that cannot be turned off")', () => {
    expect(en.recording.problems[inputProblem(new InputProcessingError())]).toMatch(
      /would change the music/u,
    );
  });
});

describe('progressLabel (deck-recording: "Progress")', () => {
  const progress = { position: 1, total: 3, index: 6, title: '', share: 0 };

  it('names an untitled track by its number on the disc', () => {
    expect(progressLabel(progress, en)).toBe('Track 2 of 3: “Track 7”');
  });

  it('names the track out of how many, with its title', () => {
    expect(progressLabel({ ...progress, title: 'Dawn' }, en)).toBe('Track 2 of 3: “Dawn”');
  });
});

describe('summaryLines (deck-recording: "Summary")', () => {
  it('says when the audio input went away', () => {
    expect(
      summaryLines({ saved: ['01 A.wav'], folder: 'MD', clipped: [], ending: 'input-lost' }, en),
    ).toEqual([
      'The audio input stopped, so recording stopped. 1 file saved to “MD”; the track in progress was not kept. Check the cable or the audio interface, then record the rest again.',
    ]);
  });

  it('says how many files were saved and where', () => {
    expect(
      summaryLines(
        {
          saved: ['01 A.wav', '02 B.wav', '03 C.wav'],
          folder: 'MiniDisc',
          clipped: [],
          ending: 'done',
        },
        en,
      ),
    ).toEqual(['3 files saved to “MiniDisc”.']);
  });

  it('says files were downloaded when there was no folder', () => {
    expect(
      summaryLines({ saved: ['01 A.wav'], folder: null, clipped: [], ending: 'done' }, en),
    ).toEqual(['1 download requested from the browser.']);
  });

  it('explains how the recording ended early, and warns about clipping', () => {
    expect(
      summaryLines(
        {
          saved: ['01 A.wav'],
          folder: 'MD',
          clipped: ['01 A.wav'],
          ending: 'cancelled',
        },
        en,
      ),
    ).toEqual([
      'Recording cancelled. 1 file saved to “MD”.',
      'The input was too loud in 01 A.wav. Lower the deck’s volume or the input gain and record it again.',
    ]);
    expect(
      summaryLines({ saved: [], folder: 'MD', clipped: [], ending: 'refused' }, en)[0],
    ).toMatch(/device refused/u);
    expect(
      summaryLines(
        { saved: ['01 A.wav'], folder: 'MD', clipped: [], ending: 'save-failed' },
        en,
      )[0],
    ).toMatch(/could not be saved/u);
    const failed = summaryLines({ saved: [], folder: 'MD', clipped: [], ending: 'failed' }, en)[0];
    expect(failed).toMatch(/unexpected error/u);
    expect(failed).not.toMatch(/could not be saved|free space/u);
  });
});

describe('longTrackWarning', () => {
  it('warns about tracks longer than an hour', () => {
    expect(longTrackWarning([{ seconds: 3000 }, { seconds: 3700 }], en)).toMatch(
      /longer than an hour/u,
    );
    expect(longTrackWarning([{ seconds: 3000 }], en)).toBeNull();
  });
});
