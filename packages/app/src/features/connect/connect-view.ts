import { playerView, type PlayerView } from '../disc/player-view';
import type { Messages } from '../language/messages/en';
import type { ConnectState } from './connect-state';

/** The player before a device is connected: nothing playing, and no device to report a status. */
export const disconnectedPlayer = (m: Messages): PlayerView => ({
  ...playerView(null, [], m),
  state: m.connect.noDevice,
});

/**
 * What to announce about the connection: the device that is connected, or the one that left with
 * what to do about it. Empty during a request, so connecting another device with the same name is
 * a change too, and after one that failed, whose alert is the news.
 */
export function connectionNews(
  { device, unplugged, requesting, failure }: ConnectState,
  hint: string | null,
  m: Messages,
): string {
  if (requesting || failure !== null) return '';
  if (device !== null) return m.connect.connected(device.name);
  if (unplugged === null) return '';
  return hint ?? m.connect.disconnected(unplugged.name);
}
