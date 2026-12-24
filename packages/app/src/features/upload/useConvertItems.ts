import { useEffect, useRef, useState } from 'react';

import { loadItemSafely, type LoadedItem } from './item-loader';
import { baseName, titleFromSource, type TitleSource } from './title-source';
import { audioFiles, moveItem, removeItem, retitle, type ConvertItem } from './upload-view';

let nextId = 1;

function newItem(file: File): ConvertItem {
  return {
    id: nextId++,
    file,
    tags: null,
    durationSeconds: null,
    atrac: null,
    problem: null,
    title: baseName(file.name),
    fullWidthTitle: '',
    edited: false,
  };
}

export interface ConvertItems {
  readonly items: readonly ConvertItem[];
  readonly titleSource: TitleSource;
  /** The names of the files picked last that are not audio. */
  readonly rejected: readonly string[];
  /** Titles every file from this source, except the titles the user typed. */
  readonly chooseTitleSource: (source: TitleSource) => void;
  readonly add: (picked: readonly File[]) => void;
  readonly setTitles: (id: number, titles: TypedTitles) => void;
  readonly move: (index: number, delta: -1 | 1) => void;
  readonly remove: (index: number) => void;
}

/** What the user typed in a file's fields. */
export type TypedTitles = Partial<Pick<ConvertItem, 'title' | 'fullWidthTitle'>>;

/** The files to upload, in order, with their titles. Reads each new file with `load`. */
export function useConvertItems(
  files: readonly File[],
  firstSource: TitleSource,
  load: (file: File) => Promise<LoadedItem>,
): ConvertItems {
  const [items, setItems] = useState<readonly ConvertItem[]>(() => files.map(newItem));
  const [titleSource, setTitleSource] = useState(firstSource);
  const [rejected, setRejected] = useState<readonly string[]>([]);
  const loading = useRef(new Set<number>());
  // A load that finishes after the source changed must title with the current source.
  const sourceRef = useRef(titleSource);

  // Read each new file once: its tags, length and whether it is pre-encoded ATRAC3.
  useEffect(() => {
    for (const item of items) {
      if (item.tags !== null || loading.current.has(item.id)) continue;
      loading.current.add(item.id);
      // Any loader, the default or one passed in, ends with a result: a failure marks the file.
      void loadItemSafely(item.file, load).then((loaded) => {
        setItems((current) =>
          current.map((entry) =>
            entry.id !== item.id
              ? entry
              : {
                  ...entry,
                  ...loaded,
                  title: entry.edited
                    ? entry.title
                    : titleFromSource(sourceRef.current, loaded.tags ?? {}, entry.file.name),
                },
          ),
        );
      });
    }
  }, [items, load]);

  return {
    items,
    titleSource,
    rejected,
    chooseTitleSource: (source) => {
      setTitleSource(source);
      sourceRef.current = source;
      setItems((current) => retitle(current, source));
    },
    add: (picked) => {
      const { accepted, rejected: others } = audioFiles(picked);
      setRejected(others);
      setItems((current) => [...current, ...accepted.map(newItem)]);
    },
    setTitles: (id, titles) => {
      const edited = titles.title !== undefined;
      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, ...titles, edited: item.edited || edited } : item,
        ),
      );
    },
    move: (index, delta) => {
      setItems((current) => moveItem(current, index, delta));
    },
    remove: (index) => {
      setItems((current) => removeItem(current, index));
    },
  };
}
