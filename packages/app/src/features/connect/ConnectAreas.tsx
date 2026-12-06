import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { useId, type ReactNode } from 'react';

import { Action } from '../disc/Action';
import { DiscAreas } from '../disc/DiscAreas';
import { PlayerBar } from '../disc/PlayerBar';
import { TRACK_ACTIONS } from '../disc/track-actions';
import { CONNECT_TO_EDIT, CONNECT_TO_PLAY, DISCONNECTED_PLAYER } from './connect-view';

/** Nothing to do: the controls that would call it are unavailable. */
const ignore = () => undefined;

/**
 * The main layout before a device is connected: the connect card where the disc summary goes, with
 * the player shown unavailable below it, and the track toolbar shown unavailable over an empty
 * track area.
 */
export function ConnectAreas({
  prompt,
  device,
  alerts,
  connect,
}: {
  /** What to plug in and how, shown while no device is known. */
  readonly prompt: string;
  /** A device known but not yet shown, with its USB ID. */
  readonly device: { readonly name: string; readonly usbId: string } | null;
  readonly alerts: ReactNode;
  /** The Connect device button and its progress. */
  readonly connect: ReactNode;
}) {
  const reasonId = useId();
  return (
    <DiscAreas
      busy={false}
      summary={
        <>
          <h2 className="text-lg font-semibold">Connect your MiniDisc</h2>
          {device === null ? (
            <p className="text-sm opacity-80">{prompt}</p>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-medium">{device.name}</span>
              <GlassBadge tone="green" className="font-mono">
                {device.usbId}
              </GlassBadge>
            </div>
          )}
          {alerts}
          {connect}
          <PlayerBar
            view={DISCONNECTED_PLAYER}
            blocker={CONNECT_TO_PLAY}
            error={null}
            onControl={ignore}
          />
        </>
      }
      tracks={
        <>
          <div
            role="toolbar"
            aria-label="Track actions"
            className="flex flex-wrap items-center gap-2"
          >
            {Object.values(TRACK_ACTIONS).map((label) => (
              <Action key={label} label={label} blocked describedBy={reasonId} onRun={ignore} />
            ))}
          </div>
          <p id={reasonId} className="text-sm opacity-80">
            {CONNECT_TO_EDIT}
          </p>
        </>
      }
    />
  );
}
