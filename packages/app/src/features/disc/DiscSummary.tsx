import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import type { ReactNode } from 'react';

import { useMessages } from '../language/LanguageContext';
import { Action } from './Action';
import type { DiscView } from './disc-view';

/** The disc's title, space and actions, the notices, and the player below them. */
export function DiscSummary({
  disc,
  locked,
  reasonId,
  onRename,
  addTracks,
  refresh,
  notice,
  player,
}: {
  readonly disc: DiscView;
  /** Whether the disc cannot be edited now. */
  readonly locked: boolean;
  /** The element that says why, which the track area shows. */
  readonly reasonId: string;
  readonly onRename: () => void;
  readonly addTracks: ReactNode;
  readonly refresh: ReactNode;
  readonly notice: ReactNode;
  readonly player: ReactNode;
}) {
  const m = useMessages();
  return (
    <>
      {/* Disc titles often have no spaces (`A/B/C`); let them wrap anywhere instead of overflowing. */}
      <h2
        className={[
          'min-w-0 [overflow-wrap:anywhere]',
          disc.title === null ? 'text-lg italic' : 'text-lg font-semibold',
        ].join(' ')}
      >
        <bdi>{disc.title ?? m.disc.untitled}</bdi>
      </h2>
      {disc.subtitle !== null && (
        <p className="-mt-2 text-sm opacity-80">
          <bdi>{disc.subtitle}</bdi>
        </p>
      )}
      {disc.writeProtected && (
        <div>
          <GlassBadge tone="orange">{m.disc.writeProtected}</GlassBadge>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <GlassMeter
          label={m.disc.space}
          value={disc.capacityMeter.value}
          max={disc.capacityMeter.max}
          valueText={disc.capacityMeter.text}
        />
        <p className="text-sm">
          {m.disc.capacity(disc.capacity.used, disc.capacity.free, disc.capacity.total)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Action label={m.disc.rename} blocked={locked} describedBy={reasonId} onRun={onRename} />
        {addTracks}
        {refresh}
      </div>
      {notice}
      {player}
    </>
  );
}
