import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { useId, type ReactNode } from 'react';

import { Action } from '../disc/Action';
import { DiscAreas } from '../disc/DiscAreas';
import { PlayerBar } from '../disc/PlayerBar';
import { TRACK_ACTIONS } from '../disc/track-actions';
import { useMessages } from '../language/LanguageContext';
import { disconnectedPlayer } from './connect-view';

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
  const m = useMessages();
  const reasonId = useId();
  return (
    <DiscAreas
      busy={false}
      summary={
        <>
          <h2 className="text-lg font-semibold">{m.connect.title}</h2>
          {device === null ? (
            <p className="text-sm opacity-80">{prompt}</p>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <bdi className="text-base font-medium">{device.name}</bdi>
              <GlassBadge tone="green" className="font-mono">
                <span dir="ltr">{device.usbId}</span>
              </GlassBadge>
            </div>
          )}
          {alerts}
          {connect}
          <PlayerBar
            view={disconnectedPlayer(m)}
            blocker={m.connect.toPlay}
            error={null}
            onControl={ignore}
          />
        </>
      }
      tracks={
        <>
          <div
            role="toolbar"
            aria-label={m.tracks.actionsLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {TRACK_ACTIONS.map((action) => (
              <Action
                key={action}
                label={m.tracks.actions[action]}
                blocked
                describedBy={reasonId}
                onRun={ignore}
              />
            ))}
          </div>
          <p id={reasonId} className="text-sm opacity-80">
            {m.connect.toEdit}
          </p>
        </>
      }
    />
  );
}
