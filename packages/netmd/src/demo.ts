/**
 * A demo NetMD device for development: it replays an anonymised recording of a Sony MZ-NE410 with
 * a 60-track LP4 disc in three groups. Import it only from development code, so production builds
 * leave the recording out.
 */
import grouped from './fixtures/mz-ne410-grouped-lp4.json';
import { DemoBlankDisc } from './demo-blank-disc';
import { recordedDevice, type RecordedTransfer } from './recorded-device';
import type { NetMdUsbDevice } from './transport';

export { recordedDevice, type RecordedTransfer } from './recorded-device';

export const DEMO_VENDOR_ID = 0x054c;
export const DEMO_PRODUCT_ID = 0x00ca;

const DEMO_TRACKS = 60;

/**
 * `grouped`: the recorded disc, which refuses every edit.
 * `erasable`: the same disc, whose tracks can be deleted; it is blank once they all are.
 * `blank`: a blank, write-protected disc.
 */
export const DEMO_DISCS = ['grouped', 'erasable', 'blank'] as const;
export type DemoDisc = (typeof DEMO_DISCS)[number];

/**
 * A NetMD device that answers the recorded commands of the demo disc. It also takes uploads, with
 * synthetic replies, so the upload screens can be tried; nothing is stored on the demo disc.
 */
export function demoDevice(disc: DemoDisc = 'grouped'): NetMdUsbDevice {
  const transfers = grouped.transfers as RecordedTransfer[];
  if (disc === 'grouped') return recordedDevice(transfers, { uploadsAfterTrack: DEMO_TRACKS });
  const blank = new DemoBlankDisc(disc === 'blank' ? 0 : DEMO_TRACKS, disc === 'blank');
  return recordedDevice(transfers, {
    uploadsAfterTrack: disc === 'blank' ? 0 : DEMO_TRACKS,
    override: (command) => blank.reply(command),
  });
}
