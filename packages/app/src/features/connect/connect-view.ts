import { playerView, type PlayerView } from '../disc/player-view';

/** Why the player is unavailable before a device is connected. */
export const CONNECT_TO_PLAY = 'Connect a device to play.';

/** Why the track area is empty and its toolbar unavailable before a device is connected. */
export const CONNECT_TO_EDIT = 'Connect a device to see and edit its tracks.';

/** The player before a device is connected: nothing playing, and no device to report a status. */
export const DISCONNECTED_PLAYER: PlayerView = {
  ...playerView(null, []),
  state: 'No device connected',
};
