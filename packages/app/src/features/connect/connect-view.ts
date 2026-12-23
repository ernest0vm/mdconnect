import { playerView, type PlayerView } from '../disc/player-view';
import type { Messages } from '../language/messages/en';
import type { ConnectState } from './connect-state';

/** The player before a device is connected: nothing playing, and no device to report a status. */
export const disconnectedPlayer = (m: Messages): PlayerView => ({
  ...playerView(null, [], m),
  state: m.connect.noDevice,
});

/** What to announce about the connection: the device that is connected, or the one that left. */
export function connectionNews({ device, unplugged }: ConnectState, m: Messages): string {
  if (device !== null) return m.connect.connected(device.name);
  return unplugged === null ? '' : m.connect.disconnected(unplugged.name);
}
