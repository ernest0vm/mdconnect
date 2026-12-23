import { playerView, type PlayerView } from '../disc/player-view';
import type { Messages } from '../language/messages/en';

/** The player before a device is connected: nothing playing, and no device to report a status. */
export const disconnectedPlayer = (m: Messages): PlayerView => ({
  ...playerView(null, [], m),
  state: m.connect.noDevice,
});
