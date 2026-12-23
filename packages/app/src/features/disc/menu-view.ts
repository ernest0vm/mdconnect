import { sourceRepositoryUrl } from '@mdconnect/core';

import type { Messages } from '../language/messages/en';

/** For each More menu item, why it is unavailable, or null when it can be used. */
export interface MenuAvailability {
  readonly export: string | null;
  readonly import: string | null;
  readonly wipe: string | null;
  readonly about: string | null;
  readonly exit: string | null;
}

/** Which menu items are available. About and Exit always are; Exit waits for work in progress. */
export function menuAvailability(
  state: {
    discRead: boolean;
    writeProtected: boolean;
    busy: boolean;
  },
  m: Messages,
): MenuAvailability {
  const noDisc = state.discRead ? null : m.menu.noDiscRead;
  const writing =
    noDisc ?? (state.busy ? m.blocked.saving : state.writeProtected ? m.menu.writeProtected : null);
  return { export: noDisc, import: writing, wipe: writing, about: null, exit: null };
}

export interface MenuLink {
  readonly label: string;
  readonly href: string;
}

/** The More menu's links, which open in the default browser. */
export const menuLinks = (m: Messages): readonly MenuLink[] => [
  { label: m.menu.support, href: 'https://www.minidisc.wiki/guides/start' },
  { label: m.menu.source, href: sourceRepositoryUrl },
  { label: m.menu.donate, href: 'https://paypal.me/ernest0vm' },
];
