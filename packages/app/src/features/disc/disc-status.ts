import type { Disc } from '@mdconnect/netmd';

import type { Messages } from '../language/messages/en';
import type { DiscReadResult } from './disc-reader';
import { toDiscView, type DiscView } from './disc-view';

export type DiscStatus =
  | { readonly kind: 'reading'; readonly title: string }
  | { readonly kind: 'disc'; readonly disc: DiscView; readonly raw: Disc }
  | {
      readonly kind: 'notice' | 'warning';
      readonly title: string;
      readonly message: string;
      /** The label of the button that reads the disc again. */
      readonly action: string;
    };

/** What the disc panel shows for a read in progress or a read result; never a raw error. */
export function discStatus(result: DiscReadResult | 'reading', m: Messages): DiscStatus {
  const d = m.disc;
  if (result === 'reading') return { kind: 'reading', title: d.reading };
  switch (result.kind) {
    case 'disc':
      return { kind: 'disc', disc: toDiscView(result.raw, m), raw: result.raw };
    case 'no-disc':
      return { kind: 'notice', title: d.noDiscTitle, message: d.noDisc, action: d.refresh };
    case 'failed':
      return { kind: 'warning', ...failure(result.reason, m), action: d.retry };
  }
}

type ReadFailure = Extract<DiscReadResult, { kind: 'failed' }>['reason'];

function failure(reason: ReadFailure, m: Messages): { title: string; message: string } {
  const d = m.disc;
  switch (reason) {
    case 'unavailable':
      return { title: d.inUseTitle, message: d.inUse };
    case 'not-netmd':
      return { title: d.hiMdTitle, message: d.hiMd };
    case 'read-failed':
      return { title: d.readFailedTitle, message: d.readFailed };
  }
}
