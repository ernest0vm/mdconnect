import { GlassPanel } from '@mdconnect/ui/components/glassyui/glass-panel';
import type { ReactNode } from 'react';

import { useMessages } from '../language/LanguageContext';
import type { UploadFlow } from '../upload/useUploadFlow';

/** The track area's id, where focus goes after the tracks it was on are deleted. */
export const TRACKS_REGION_ID = 'disc-tracks';

/**
 * The two grid areas of the main layout: the disc summary (or, before a device is connected, the
 * connect card) and the tracks.
 */
export function DiscAreas({
  summary,
  tracks,
  busy,
  upload,
}: {
  readonly summary: ReactNode;
  readonly tracks: ReactNode;
  readonly busy: boolean;
  /** Makes both areas a drop target for audio files. */
  readonly upload?: Pick<UploadFlow, 'dropZone' | 'dragging'>;
}) {
  const m = useMessages();
  // Outlines both areas while files are dragged over them.
  const dropTarget =
    upload?.dragging === true
      ? 'outline-2 outline-dashed outline-indigo-600 dark:outline-indigo-300'
      : '';
  return (
    <>
      <GlassPanel
        role="region"
        aria-label={m.disc.region}
        // It scrolls on its own in two columns; scrollable regions must be reachable by keyboard.
        tabIndex={0}
        className={`flex shrink-0 flex-col gap-3 p-4 lg:min-h-0 lg:overflow-y-auto ${dropTarget}`}
        {...upload?.dropZone}
      >
        {summary}
      </GlassPanel>
      <GlassPanel
        role="region"
        aria-label={m.tracks.region}
        id={TRACKS_REGION_ID}
        // Where focus goes after the tracks it was on are deleted.
        tabIndex={-1}
        aria-busy={busy}
        className={`flex min-h-96 flex-1 flex-col gap-3 p-4 lg:min-h-0 ${dropTarget}`}
        {...upload?.dropZone}
      >
        {tracks}
      </GlassPanel>
    </>
  );
}
