import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';

import { useMessages } from '../language/LanguageContext';
import type { StoredTitle } from './apply-titles';
import { newTitleOf, resultLabel, type IdentifyRow } from './identify-view';
import type { SearchResult } from './musicbrainz';
import type { IdentifyMethod } from './recognition-preferences';
import { SearchRow } from './SearchRow';
import type { TitleFormat } from './title-format';
import type { Search } from './useSongSearch';

/** The selected tracks with their current and new titles, and a search for each one. */
export function NewTitlesTable({
  rows,
  method,
  format,
  titles,
  searches,
  busy,
  onChange,
  onSearch,
  onPick,
}: {
  readonly rows: readonly IdentifyRow[];
  readonly method: IdentifyMethod;
  readonly format: TitleFormat;
  /** The new titles as the disc will store them. */
  readonly titles: readonly StoredTitle[];
  readonly searches: ReadonlyMap<number, Search>;
  readonly busy: boolean;
  readonly onChange: (position: number, change: Partial<IdentifyRow>) => void;
  readonly onSearch: (position: number, text: string) => void;
  readonly onPick: (position: number, result: SearchResult) => void;
}) {
  const m = useMessages();
  const stored = new Map(titles.map((title) => [title.index, title]));
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">{m.identify.tableCaption}</caption>
      <thead>
        <tr className="border-b border-[var(--lg-border)]">
          <th scope="col" className="w-8 py-1 text-start">
            <span className="sr-only">{m.identify.apply}</span>
          </th>
          <th scope="col" className="w-10 py-1 text-start">
            #
          </th>
          <th scope="col" className="py-1 text-start">
            {m.identify.currentTitle}
          </th>
          <th scope="col" className="py-1 text-start">
            {m.identify.newTitle}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, position) => {
          const title = newTitleOf(row, format);
          const saved = stored.get(row.index);
          const found = searches.get(position);
          return (
            <tr key={row.index} className="border-b border-[var(--lg-border)] align-top">
              <td className="py-2">
                <GlassCheckbox
                  aria-label={m.identify.applyTo(row.number)}
                  checked={row.ticked}
                  disabled={busy}
                  onChange={() => {
                    onChange(position, { ticked: !row.ticked });
                  }}
                />
              </td>
              <td className="py-2">{row.number}</td>
              <td className="py-2">
                <bdi>{row.current || m.tracks.untitled}</bdi>
              </td>
              <td className="flex flex-col gap-1 py-2">
                <GlassInput
                  aria-label={m.identify.newTitleFor(row.number)}
                  value={title ?? ''}
                  placeholder={resultLabel(row, m)}
                  disabled={busy}
                  onChange={(event) => {
                    onChange(position, { edited: event.target.value });
                  }}
                />
                {saved !== undefined && title !== null && saved.halfWidth !== title && (
                  <span className="text-xs opacity-80">
                    {saved.fullWidth === ''
                      ? m.identify.savedAs(saved.halfWidth)
                      : m.identify.savedAsBoth(saved.halfWidth, saved.fullWidth)}
                  </span>
                )}
                {method === 'search' && (
                  <SearchRow
                    row={row}
                    search={found}
                    busy={busy}
                    onText={(searchText) => {
                      onChange(position, { searchText });
                    }}
                    onSearch={() => {
                      onSearch(position, row.searchText);
                    }}
                    onPick={(result) => {
                      onPick(position, result);
                    }}
                  />
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
