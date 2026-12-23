import type { DeviceKind, UsbFailureKind } from '@mdconnect/core';

import type { OperatingSystem, PlatformKind } from '../../platform';
import type { Messages } from '../language/messages/en';
import type { ConnectState } from './connect-state';

/** Community setup guide that upstream webminidisc also points to. */
const SETUP_GUIDE_URL = 'https://www.minidisc.wiki/guides/webminidisc/requirements';
export const WINDOWS_SETUP_URL = `${SETUP_GUIDE_URL}#windows`;
export const LINUX_SETUP_URL = `${SETUP_GUIDE_URL}#linux`;

export interface Guidance {
  readonly title: string;
  readonly message: string;
  readonly link?: { readonly label: string; readonly href: string };
}

/** Why the operating system did not let the device be opened, and what to do. */
function accessDenied(os: OperatingSystem, m: Messages): Guidance {
  const g = m.guidance;
  switch (os) {
    case 'windows':
      return {
        title: g.driverTitle,
        message: g.driver,
        link: { label: g.windowsSteps, href: WINDOWS_SETUP_URL },
      };
    case 'linux':
      return {
        title: g.permissionTitle,
        message: g.permission,
        link: { label: g.linuxSteps, href: LINUX_SETUP_URL },
      };
    case 'macos':
      return { title: g.busyTitle, message: g.busy };
    case 'chromeos':
    case 'other':
      return { title: g.notOpenedTitle, message: g.reconnect };
  }
}

/** What the failed attempt offered: which chooser the user saw and which device kinds it listed. */
export interface GuidanceContext {
  readonly platformKind: PlatformKind;
  readonly deviceKinds: readonly DeviceKind[];
}

/** Whether Hi-MD mode devices are among the kinds the platform offers. */
const offersHimd = (deviceKinds: readonly DeviceKind[]) => deviceKinds.includes('himd');

/** The connect screen's prompt, naming only the device kinds this platform offers. */
export function connectPrompt(deviceKinds: readonly DeviceKind[], m: Messages): string {
  return offersHimd(deviceKinds) ? m.connect.promptAll : m.connect.promptNetMd;
}

/** The no-device message: the chooser hint for this platform, then the supported modes. */
function noDeviceMessage({ platformKind, deviceKinds }: GuidanceContext, m: Messages): string {
  const g = m.guidance;
  return m.sentences([
    g.noDevice,
    platformKind === 'web' ? g.checkCableAndList : g.checkCable,
    offersHimd(deviceKinds) ? g.checkMode : g.noHiMdYet,
  ]);
}

/**
 * Readable guidance for a failed connection attempt; never a raw error. The `no-device` message
 * names the chooser the user saw and only the device kinds the platform offered.
 */
export function guidanceFor(
  kind: UsbFailureKind,
  os: OperatingSystem,
  context: GuidanceContext,
  m: Messages,
): Guidance {
  const g = m.guidance;
  switch (kind) {
    case 'no-device':
      return { title: g.noDeviceTitle, message: noDeviceMessage(context, m) };
    case 'cancelled':
      return { title: g.cancelledTitle, message: g.cancelled };
    case 'access-denied':
      return accessDenied(os, m);
    case 'unknown':
      return { title: g.unknownTitle, message: g.reconnect };
  }
}

/**
 * After an unplug in the web app, a device without a USB serial number cannot reconnect on its
 * own: the browser keeps its grant only while it stays connected. The hint shows only while no
 * device is connected. Desktop and serial-numbered devices reconnect by themselves.
 */
export function replugHint(
  state: ConnectState,
  platformKind: PlatformKind,
  m: Messages,
): string | null {
  const { device, unplugged } = state;
  if (device !== null || unplugged === null || platformKind !== 'web') return null;
  if (unplugged.serialNumber !== undefined) return null;
  return m.connect.unplugged(unplugged.name);
}
