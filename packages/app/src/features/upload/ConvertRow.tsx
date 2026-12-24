import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassInput } from '@mdconnect/ui/components/glassyui/glass-input';
import { MoveDownIcon, MoveUpIcon, RemoveIcon } from '@mdconnect/ui/components/glassyui/list-icons';

import { useMessages } from '../language/LanguageContext';
import { formatSeconds, modeLabel, type ConvertItem } from './upload-view';
import type { TypedTitles } from './useConvertItems';

/** A file to upload: its titles, the buttons that move and remove it, and what was read from it. */
export function ConvertRow({
  item,
  position,
  first,
  last,
  fullWidth,
  onType,
  onMove,
  onRemove,
}: {
  readonly item: ConvertItem;
  /** Its place in the list, from 1. */
  readonly position: number;
  readonly first: boolean;
  readonly last: boolean;
  readonly fullWidth: boolean;
  readonly onType: (titles: TypedTitles) => void;
  readonly onMove: (delta: -1 | 1) => void;
  readonly onRemove: () => void;
}) {
  const m = useMessages();
  return (
    <li className="flex flex-col gap-1.5 rounded-xl border border-[var(--lg-border)] p-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="w-6 text-end text-sm tabular-nums opacity-80">{position}</span>
        <GlassInput
          aria-label={m.upload.titleOf(position)}
          className="min-w-0 flex-1"
          value={item.title}
          onChange={(event) => {
            onType({ title: event.target.value });
          }}
        />
        <GlassButton
          type="button"
          variant="ghost"
          size="sm"
          aria-label={m.upload.moveUp(position)}
          aria-disabled={first}
          onClick={() => {
            if (!first) onMove(-1);
          }}
        >
          <MoveUpIcon />
        </GlassButton>
        <GlassButton
          type="button"
          variant="ghost"
          size="sm"
          aria-label={m.upload.moveDown(position)}
          aria-disabled={last}
          onClick={() => {
            if (!last) onMove(1);
          }}
        >
          <MoveDownIcon />
        </GlassButton>
        <GlassButton
          type="button"
          variant="ghost"
          size="sm"
          data-remove
          aria-label={m.upload.remove(position)}
          onClick={onRemove}
        >
          <RemoveIcon />
        </GlassButton>
      </div>
      {fullWidth && (
        <div className="ps-8">
          <GlassInput
            aria-label={m.upload.fullWidthTitleOf(position)}
            value={item.fullWidthTitle}
            onChange={(event) => {
              onType({ fullWidthTitle: event.target.value });
            }}
          />
        </div>
      )}
      {/* The badges are not faded: they would not have enough contrast. */}
      <p className="ms-8 flex flex-wrap items-center gap-2 text-xs">
        <bdi className="[overflow-wrap:anywhere] opacity-80">{item.file.name}</bdi>
        {item.durationSeconds !== null && item.problem === null && (
          <span className="opacity-80">{formatSeconds(item.durationSeconds)}</span>
        )}
        {item.durationSeconds === null && <span className="opacity-80">{m.upload.reading}</span>}
        {item.atrac !== null && (
          <GlassBadge tone="blue">{m.upload.already(modeLabel(item.atrac, m))}</GlassBadge>
        )}
        {item.problem !== null && (
          <GlassBadge tone="orange">
            {m.upload.willBeSkipped(m.upload.skipReasons[item.problem])}
          </GlassBadge>
        )}
      </p>
    </li>
  );
}
