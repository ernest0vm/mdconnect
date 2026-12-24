/**
 * Synthetic replies that turn the recorded demo disc into a blank one, at once or when its last
 * track is erased. For development only, like the recording it changes: it is not a protocol
 * implementation.
 */

const ACCEPTED = '09';
const DISC_FLAGS = '180601101000ff000001000b';
const TRACK_COUNT = '18060210100130001000ff0000000000';
const DISC_TITLE = '180602201801';
const WRITE_DISC_TITLE = '180702201801';
const OPEN_DISC_TITLE_TO_WRITE = '180810180103';
const ERASE_TRACK = '1840ff0100201001';
const WRITE_PROTECTED = '40';

export class DemoBlankDisc {
  constructor(
    private tracksLeft: number,
    private readonly writeProtected: boolean,
  ) {}

  /** The reply (status byte included) that replaces the recorded one, or undefined to keep it. */
  reply(command: string): string | undefined {
    const body = command.slice(2);
    if (!this.writeProtected) {
      if (body.startsWith(ERASE_TRACK)) {
        this.tracksLeft = Math.max(0, this.tracksLeft - 1);
        return ACCEPTED + body;
      }
      // The titles are not stored: the disc reads as untitled afterwards.
      if (body.startsWith(OPEN_DISC_TITLE_TO_WRITE)) return ACCEPTED + body;
      if (body.startsWith(WRITE_DISC_TITLE)) return ACCEPTED + body.slice(0, 40);
    }
    if (this.tracksLeft > 0) return undefined;
    if (this.writeProtected && body === DISC_FLAGS) {
      return `${ACCEPTED}18060110100010000001000b${WRITE_PROTECTED}`;
    }
    if (body === TRACK_COUNT) return `${ACCEPTED}180602101001300010001000000800000006001000020000`;
    if (body.startsWith(DISC_TITLE)) {
      const field = body.slice(DISC_TITLE.length, DISC_TITLE.length + 4);
      return `${ACCEPTED}${DISC_TITLE}${field}30000a001000000600000004000a0000`;
    }
    return undefined;
  }
}
