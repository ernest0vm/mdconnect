import { describe, expect, it } from 'vitest';

import { editBlocker } from '../disc/editing';
import { playerBlocker } from '../disc/player-view';
import { en } from '../language/messages/en';
import { recordBlocker } from '../recording/record-view';
import { addTracksBlocker } from '../upload/upload-view';
import {
  consentNeeded,
  consentNotice,
  endingNotice,
  foundCount,
  identifyBlocker,
  identifyProgressLabel,
  initialRows,
  listeningEstimate,
  methodChoices,
  needsInput,
  newTitleOf,
  resultLabel,
  resultLine,
  rowsToListen,
  searchBlocker,
  titlesToApply,
  withResult,
} from './identify-view';
import { DEFAULT_RECOGNITION_PREFERENCES, withConsent } from './recognition-preferences';

const free = { selected: 2, busy: false, playBlocker: null, deckBusy: null } as const;

describe('identifyBlocker', () => {
  it('is available with tracks selected and the player usable', () => {
    expect(identifyBlocker(free, en)).toBeNull();
  });

  it('asks to select tracks when none are (song-recognition: "Nothing selected")', () => {
    expect(identifyBlocker({ ...free, selected: 0 }, en)).toBe('Select tracks to identify them.');
  });

  it('says a recording is in progress (song-recognition: "During a recording")', () => {
    expect(identifyBlocker({ ...free, deckBusy: 'recording' }, en)).toBe(en.blocked.recording);
  });

  it('waits for a change or upload and gives the player reason', () => {
    expect(identifyBlocker({ ...free, busy: true }, en)).toBe(
      'Wait for the current change or upload to finish.',
    );
    expect(identifyBlocker({ ...free, playBlocker: 'Insert a disc to play it.' }, en)).toBe(
      'Insert a disc to play it.',
    );
  });
});

describe('controls while identifying (song-recognition: "Blocked controls")', () => {
  it('say that identification is in progress', () => {
    const deckBusy = 'identifying';
    expect(editBlocker({ writeProtected: false, busy: false, deckBusy }, en)).toBe(
      en.blocked.identifying,
    );
    expect(addTracksBlocker({ writeProtected: false, busy: false, deckBusy }, en)).toBe(
      en.blocked.identifying,
    );
    expect(recordBlocker({ ...free, deckBusy }, en)).toBe(en.blocked.identifying);
    expect(identifyBlocker({ ...free, deckBusy }, en)).toBe(en.blocked.identifying);
    expect(
      playerBlocker({ status: null, reading: false, saving: false, readable: true, deckBusy }, en),
    ).toBe(en.blocked.identifying);
    expect(en.blocked.identifying).toBe('Wait for identification to finish.');
  });
});

const dawn = { title: 'Dawn', artist: 'Eleni Karaindrou', album: null, year: null };
const tracks = [
  { index: 1, title: 'Two', fullWidthTitle: '', seconds: 200 },
  { index: 6, title: '', fullWidthTitle: '', seconds: 90 },
];

describe('the Identify dialog rows', () => {
  it('start ticked, with the current title as search text (song-recognition: "Untitled track")', () => {
    const rows = initialRows(tracks);
    expect(rows.map((row) => [row.number, row.current, row.ticked, row.searchText])).toEqual([
      [2, 'Two', true, 'Two'],
      [7, '', true, ''],
    ]);
    expect(searchBlocker(rows[1]?.searchText ?? '', en)).toBe(
      'Type a title or an artist to search.',
    );
    expect(searchBlocker('Dawn', en)).toBeNull();
  });

  it('show and search the full-width title first, as the disc view does', () => {
    const [row] = initialRows([
      { index: 0, title: 'Yoake', fullWidthTitle: '夜明け', seconds: 60 },
    ]);
    expect([row?.current, row?.searchText]).toEqual(['夜明け', '夜明け']);
  });

  it('format the song found, and let an edit replace it (song-recognition: "Edit a new title")', () => {
    const [row] = withResult(initialRows(tracks), 0, { kind: 'found', song: dawn });
    if (row === undefined) throw new Error('no row');
    expect(newTitleOf(row, 'artist-title')).toBe('Eleni Karaindrou - Dawn');
    expect(newTitleOf({ ...row, edited: 'Dawn' }, 'artist-title')).toBe('Dawn');
  });

  it('treat a cleared new title as none, so the track keeps its title', () => {
    const [row] = withResult(initialRows(tracks), 0, { kind: 'found', song: dawn });
    if (row === undefined) throw new Error('no row');
    expect(newTitleOf({ ...row, edited: '  ' }, 'title')).toBeNull();
    expect(titlesToApply([{ ...row, edited: '' }], 'title')).toEqual([]);
  });

  it('apply only ticked rows with a new title (song-recognition: "Leave a track out")', () => {
    const rows = withResult(withResult(initialRows(tracks), 0, { kind: 'found', song: dawn }), 1, {
      kind: 'found',
      song: dawn,
    });
    const unticked = rows.map((row) => (row.number === 7 ? { ...row, ticked: false } : row));
    expect(titlesToApply(unticked, 'title')).toEqual([{ index: 1, raw: 'Dawn' }]);
  });

  it('listen again only to ticked tracks still without a title (song-recognition: "Try the rest another way")', () => {
    const rows = withResult(initialRows(tracks), 0, { kind: 'found', song: dawn });
    expect(rowsToListen(rows).map((row) => row.number)).toEqual([7]);
  });

  it('say why a track has no new title', () => {
    const [row] = initialRows(tracks);
    if (row === undefined) throw new Error('no row');
    expect(resultLabel({ ...row, result: { kind: 'not-found' } }, en)).toBe('Not recognised');
    expect(resultLabel({ ...row, result: { kind: 'too-short' } }, en)).toBe(
      'Too short to identify',
    );
    expect(resultLabel({ ...row, result: { kind: 'unreachable' } }, en)).toBe(
      'The service could not be reached',
    );
    expect(resultLabel(row, en)).toBe('');
  });
});

describe('the methods', () => {
  it('offer Shazam only where it can be used (song-recognition: "Shazam in the web app")', () => {
    expect(methodChoices(false, en).find((choice) => choice.method === 'shazam')?.blocker).toBe(
      'Shazam works only in the desktop app.',
    );
    expect(methodChoices(true, en).every((choice) => choice.blocker === null)).toBe(true);
  });

  it('need an audio input only to listen (song-recognition: "Search needs no input")', () => {
    expect(needsInput('shazam')).toBe(true);
    expect(needsInput('acoustid')).toBe(true);
    expect(needsInput('search')).toBe(false);
  });

  it('say how long listening takes', () => {
    expect(listeningEstimate(initialRows(tracks), 'acoustid', en)).toBe('About 4 minutes.');
    expect(listeningEstimate(initialRows(tracks), 'shazam', en)).toBe('Up to about 2 minutes.');
  });
});

describe('consent (song-recognition: "First use of AcoustID", "Declined")', () => {
  it('is asked before the first use of each service', () => {
    const none = DEFAULT_RECOGNITION_PREFERENCES;
    expect(consentNeeded(none, 'acoustid')).toBe('acoustid');
    expect(consentNeeded(withConsent(none, 'acoustid'), 'acoustid')).toBeNull();
    expect(consentNeeded(withConsent(none, 'acoustid'), 'search')).toBe('musicbrainz');
  });

  it('says what is sent to whom', () => {
    for (const word of [/fingerprint/u, /length/u, /AcoustID/u]) {
      expect(consentNotice('acoustid', en).body).toMatch(word);
    }
    expect(consentNotice('shazam', en).body).toMatch(/unofficial/u);
    for (const word of [/search text/u, /MusicBrainz/u]) {
      expect(consentNotice('musicbrainz', en).body).toMatch(word);
    }
    for (const service of ['shazam', 'acoustid', 'musicbrainz'] as const) {
      expect(consentNotice(service, en).body).toMatch(/No audio/u);
    }
  });
});

describe('identifyProgressLabel (song-recognition: "Progress")', () => {
  it('names the track out of how many and what the app is doing', () => {
    expect(
      identifyProgressLabel(
        { position: 1, total: 3, title: 'Dawn', stage: 'listening' },
        'shazam',
        en,
      ),
    ).toBe('Track 2 of 3: “Dawn” — listening');
    expect(
      identifyProgressLabel(
        { position: 1, total: 3, title: 'Dawn', stage: 'asking' },
        'acoustid',
        en,
      ),
    ).toBe('Track 2 of 3: “Dawn” — asking AcoustID');
  });

  it('explains how listening ended early', () => {
    expect(endingNotice('done', en)).toBeNull();
    expect(endingNotice('cancelled', en)).toBe(
      'Identification cancelled. The results found so far are kept.',
    );
    expect(endingNotice('disconnected', en)).toMatch(/disconnected/u);
    expect(endingNotice('input-lost', en)).toMatch(/input stopped/u);
    expect(endingNotice('refused', en)).toMatch(/refused/u);
    expect(endingNotice('failed', en)).toMatch(/unexpected/u);
  });
});

describe('resultLine (song-recognition: "Pick a result")', () => {
  it('shows title, artist, album, year and length', () => {
    expect(
      resultLine({
        id: 'r1',
        song: {
          title: 'Dawn',
          artist: 'Eleni Karaindrou',
          album: 'Eternity and a Day',
          year: '1998',
        },
        seconds: 221,
      }),
    ).toBe('Dawn — Eleni Karaindrou, Eternity and a Day, 1998, 3:41');
    expect(
      resultLine({
        id: 'r2',
        song: { title: 'Dawn', artist: '', album: null, year: null },
        seconds: null,
      }),
    ).toBe('Dawn');
  });
});

describe('foundCount', () => {
  it('counts only the tracks with a song', () => {
    expect(foundCount(initialRows(tracks))).toBe(0);
    expect(foundCount(withResult(initialRows(tracks), 0, { kind: 'found', song: dawn }))).toBe(1);
  });
});
