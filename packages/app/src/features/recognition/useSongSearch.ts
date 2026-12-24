import { useMemo, useRef, useState } from 'react';

import { browserFetch, sleep } from './browser-services';
import { MusicBrainzClient, type SearchResult } from './musicbrainz';

/** The last search for one track. */
export interface Search {
  readonly state: 'searching' | 'done' | 'failed';
  readonly results: readonly SearchResult[];
}

/** Searches MusicBrainz for the rows of the Identify dialog, each with its own results. */
export function useSongSearch(): {
  /** The last search of each row, by its position. */
  readonly searches: ReadonlyMap<number, Search>;
  readonly search: (position: number, text: string) => void;
} {
  const [searches, setSearches] = useState<ReadonlyMap<number, Search>>(new Map());
  const musicBrainz = useMemo(
    () => new MusicBrainzClient({ fetch: browserFetch, sleep, now: Date.now }),
    [],
  );

  /** The latest search of each row; an older search that answers later is ignored. */
  const latestSearch = useRef(new Map<number, number>());
  const search = (position: number, text: string) => {
    const request = (latestSearch.current.get(position) ?? 0) + 1;
    latestSearch.current.set(position, request);
    const show = (found: Search) => {
      if (latestSearch.current.get(position) !== request) return;
      setSearches((current) => new Map(current).set(position, found));
    };
    show({ state: 'searching', results: [] });
    musicBrainz.search(text).then(
      (results) => {
        show({ state: 'done', results });
      },
      () => {
        show({ state: 'failed', results: [] });
      },
    );
  };

  return { searches, search };
}
