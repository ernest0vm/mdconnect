import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';
import { useId } from 'react';

import { useMessages } from '../language/LanguageContext';
import type { Messages } from '../language/messages/en';
import { resultLine, searchBlocker, type IdentifyRow } from './identify-view';
import type { SearchResult } from './musicbrainz';
import type { Search } from './useSongSearch';

/** What the last search came to, when it has no results to show; empty before the first one. */
function searchNews(state: Search['state'] | undefined, { identify: m }: Messages): string {
  switch (state) {
    case undefined:
      return '';
    case 'searching':
      return m.searching;
    case 'failed':
      return m.searchFailed;
    case 'done':
      return m.noResults;
  }
}

/** Search by name for one track: the text, Search, and the results to pick from. */
export function SearchRow({
  row,
  search,
  busy,
  onText,
  onSearch,
  onPick,
}: {
  readonly row: IdentifyRow;
  readonly search: Search | undefined;
  readonly busy: boolean;
  readonly onText: (text: string) => void;
  readonly onSearch: () => void;
  readonly onPick: (result: SearchResult) => void;
}) {
  const messages = useMessages();
  const m = messages.identify;
  const hasResults = search?.state === 'done' && search.results.length > 0;
  const blocker = searchBlocker(row.searchText, messages);
  const unavailable = blocker !== null || busy || search?.state === 'searching';
  const blockerId = useId();
  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2">
        <GlassInput
          aria-label={m.searchTextFor(row.number)}
          value={row.searchText}
          disabled={busy}
          onChange={(event) => {
            onText(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !unavailable) onSearch();
          }}
        />
        <GlassButton
          type="button"
          variant="soft"
          size="sm"
          aria-disabled={unavailable}
          aria-describedby={blocker === null ? undefined : blockerId}
          onClick={() => {
            if (!unavailable) onSearch();
          }}
        >
          {m.search}
        </GlassButton>
      </div>
      {blocker !== null && (
        <span id={blockerId} className="text-xs opacity-80">
          {blocker}
        </span>
      )}
      {/* Always there, so its changes are announced; results have their own list on screen. */}
      <span className={hasResults ? 'sr-only' : 'text-xs'} aria-live="polite">
        {hasResults ? m.resultsFor(row.number) : searchNews(search?.state, messages)}
      </span>
      {hasResults && (
        <ul className="flex flex-col gap-1" aria-label={m.resultsFor(row.number)}>
          {search.results.map((result) => (
            <li key={result.id}>
              <GlassButton
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto w-full justify-start text-start whitespace-normal"
                disabled={busy}
                onClick={() => {
                  onPick(result);
                }}
              >
                <bdi>{resultLine(result)}</bdi>
              </GlassButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
