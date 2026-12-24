import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { useEffect, useRef } from 'react';

import { useMessages } from '../language/LanguageContext';
import { ConvertRow } from './ConvertRow';
import type { ConvertItem } from './upload-view';
import type { TypedTitles } from './useConvertItems';

/** The files to upload, in order, and the button that adds more. */
export function ConvertList({
  items,
  rejected,
  fullWidth,
  onType,
  onMove,
  onRemove,
  onAdd,
}: {
  readonly items: readonly ConvertItem[];
  /** The names of the files picked last that are not audio. */
  readonly rejected: readonly string[];
  readonly fullWidth: boolean;
  readonly onType: (id: number, titles: TypedTitles) => void;
  readonly onMove: (index: number, delta: -1 | 1) => void;
  readonly onRemove: (index: number) => void;
  readonly onAdd: (picked: readonly File[]) => void;
}) {
  const m = useMessages();
  const moreInput = useRef<HTMLInputElement>(null);
  const addMoreButton = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  /** A file being removed, whose button had the focus. */
  const removing = useRef<{ readonly id: number; readonly at: number } | null>(null);

  // The focus goes to the file that took the removed one's place, or to the one before it.
  useEffect(() => {
    const removed = removing.current;
    // A file that finishes loading changes the list too, maybe before the removal shows.
    if (removed === null || items.some((item) => item.id === removed.id)) return;
    removing.current = null;
    const at = Math.min(removed.at, items.length - 1);
    const next = list.current?.children[at]?.querySelector<HTMLElement>('[data-remove]');
    (next ?? addMoreButton.current)?.focus();
  }, [items]);

  return (
    <>
      <ol ref={list} aria-label={m.upload.listLabel} className="flex flex-col gap-2">
        {items.map((item, index) => (
          <ConvertRow
            key={item.id}
            item={item}
            position={index + 1}
            first={index === 0}
            last={index === items.length - 1}
            fullWidth={fullWidth}
            onType={(titles) => {
              onType(item.id, titles);
            }}
            onMove={(delta) => {
              onMove(index, delta);
            }}
            onRemove={() => {
              removing.current = { id: item.id, at: index };
              onRemove(index);
            }}
          />
        ))}
      </ol>
      <div>
        <GlassButton
          ref={addMoreButton}
          type="button"
          variant="soft"
          size="sm"
          onClick={() => moreInput.current?.click()}
        >
          {m.upload.addMore}
        </GlassButton>
        <input
          ref={moreInput}
          type="file"
          multiple
          accept="audio/*,.oma,.at3,.flac,.m4a,.opus"
          className="hidden"
          onChange={(event) => {
            onAdd([...(event.target.files ?? [])]);
            event.target.value = '';
          }}
        />
      </div>
      {rejected.length > 0 && (
        <p role="status" className="text-sm">
          {m.upload.notAudio(rejected)}
        </p>
      )}
    </>
  );
}
