import type { Disc } from '@mdconnect/netmd';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import { useRef } from 'react';

import { useMessages } from '../language/LanguageContext';
import { Action } from './Action';
import { groupTracksPlan } from './edit-plan';
import { groupBlocker, selectAllState, type Selection } from './editing';

/** What the toolbar shows and what its actions do. Each reason is null when nothing prevents it. */
export interface TrackToolbarProps {
  readonly raw: Disc;
  readonly selection: Selection;
  /** Why the disc cannot be edited now. */
  readonly blocker: string | null;
  readonly recordReason: string | null;
  readonly identifyReason: string | null;
  /** The id for the line that says why editing is unavailable, which other controls point to. */
  readonly reasonId: string;
  readonly onSelect: (selection: Selection) => void;
  readonly onRename: (track: number) => void;
  readonly onMove: (from: number, to: number) => void;
  readonly onGroup: (tracks: readonly number[]) => void;
  readonly onDelete: (tracks: readonly number[]) => void;
  readonly onRecord: () => void;
  readonly onIdentify: () => void;
}

/** The selection and the actions on the selected tracks, with the reason each is unavailable. */
export function TrackToolbar({
  raw,
  selection,
  blocker,
  recordReason,
  identifyReason,
  reasonId,
  onSelect,
  onRename,
  onMove,
  onGroup,
  onDelete,
  onRecord,
  onIdentify,
}: TrackToolbarProps) {
  const m = useMessages();
  const selectAll = useRef<HTMLInputElement>(null);
  const locked = blocker !== null;
  const selected = [...selection];
  const single = selected.length === 1 ? selected[0] : undefined;
  const grouping = groupTracksPlan(raw, selected, 'check');
  const allState = selectAllState(selection, raw.trackCount);
  return (
    <>
      <div
        role="toolbar"
        aria-label={m.tracks.actionsLabel}
        className="flex flex-wrap items-center gap-2"
      >
        <label className="flex items-center gap-2 text-sm">
          <GlassCheckbox
            ref={selectAll}
            checked={allState === 'all'}
            indeterminate={allState === 'some'}
            onChange={() => {
              onSelect(
                allState === 'all'
                  ? new Set()
                  : new Set(Array.from({ length: raw.trackCount }, (_, i) => i)),
              );
            }}
          />
          <span aria-live="polite">{m.tracks.selected(selection.size)}</span>
        </label>
        {selection.size > 0 && (
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={() => {
              // This button goes away with the selection.
              selectAll.current?.focus();
              onSelect(new Set());
            }}
          >
            {m.tracks.clearSelection}
          </GlassButton>
        )}
        <Action
          label={m.tracks.actions.rename}
          blocked={locked || single === undefined}
          describedBy={reasonId}
          onRun={() => {
            if (single !== undefined) onRename(single);
          }}
        />
        <Action
          label={m.tracks.actions.moveUp}
          blocked={locked || single === undefined || single === 0}
          describedBy={reasonId}
          onRun={() => {
            if (single !== undefined) onMove(single, single - 1);
          }}
        />
        <Action
          label={m.tracks.actions.moveDown}
          blocked={locked || single === undefined || single === raw.trackCount - 1}
          describedBy={reasonId}
          onRun={() => {
            if (single !== undefined) onMove(single, single + 1);
          }}
        />
        <Action
          label={m.tracks.actions.group}
          blocked={locked || grouping.kind !== 'plan'}
          describedBy={
            grouping.kind === 'invalid' && selection.size > 0 ? `${reasonId}-group` : reasonId
          }
          onRun={() => {
            onGroup(selected);
          }}
        />
        <Action
          label={m.tracks.actions.delete}
          blocked={locked || selection.size === 0}
          describedBy={reasonId}
          onRun={() => {
            onDelete(selected);
          }}
        />
        <Action
          label={m.tracks.actions.record}
          blocked={recordReason !== null}
          describedBy={`${reasonId}-record`}
          onRun={onRecord}
        />
        <Action
          label={m.tracks.actions.identify}
          blocked={identifyReason !== null}
          describedBy={`${reasonId}-identify`}
          onRun={onIdentify}
        />
      </div>
      {recordReason !== null && (
        <p id={`${reasonId}-record`} className="sr-only">
          {recordReason}
        </p>
      )}
      {identifyReason !== null && (
        <p id={`${reasonId}-identify`} className="sr-only">
          {identifyReason}
        </p>
      )}
      <p id={reasonId} className="text-xs opacity-80">
        {blocker ?? m.tracks.hint}
      </p>
      {grouping.kind === 'invalid' && selection.size > 0 && (
        <p id={`${reasonId}-group`} className="sr-only">
          {groupBlocker(grouping.reason, m)}
        </p>
      )}
    </>
  );
}
