import { describe, expect, it } from 'vitest';

import type { OperatingSystem } from '../../platform';
import { en } from '../language/messages/en';
import { initialConnectState, type ConnectedDevice } from './connect-state';
import {
  connectPrompt,
  guidanceFor,
  replugHint,
  LINUX_SETUP_URL,
  WINDOWS_SETUP_URL,
  type GuidanceContext,
} from './guidance';

const ALL_OS: OperatingSystem[] = ['macos', 'windows', 'linux', 'chromeos', 'other'];
const DESKTOP: GuidanceContext = { platformKind: 'desktop', deviceKinds: ['netmd', 'himd'] };
const WEB: GuidanceContext = { platformKind: 'web', deviceKinds: ['netmd'] };

describe('guidanceFor', () => {
  describe('no-device (usb-device-access: "Connect screen" failure message)', () => {
    it.each(ALL_OS)('on %s suggests checking the cable and NetMD/Hi-MD mode', (os) => {
      const { message } = guidanceFor('no-device', os, DESKTOP, en);
      expect(message).toMatch(/no supported MiniDisc device/i);
      expect(message).toMatch(/cable/i);
      expect(message).toMatch(/NetMD or Hi-MD mode/);
    });
  });

  describe('access-denied (usb-device-access: "OS-specific access guidance")', () => {
    it('on Windows explains the USB driver and links to the Windows setup steps', () => {
      const guidance = guidanceFor('access-denied', 'windows', DESKTOP, en);
      expect(guidance.message).toMatch(/USB driver/i);
      expect(guidance.link?.href).toBe(WINDOWS_SETUP_URL);
    });

    it('on Linux explains the device permission and links to the udev setup steps', () => {
      const guidance = guidanceFor('access-denied', 'linux', DESKTOP, en);
      expect(guidance.message).toMatch(/permission/i);
      expect(guidance.link?.href).toBe(LINUX_SETUP_URL);
    });

    it('on macOS suggests closing other apps and reconnecting, without a link', () => {
      const guidance = guidanceFor('access-denied', 'macos', DESKTOP, en);
      expect(guidance.message).toMatch(/other apps/i);
      expect(guidance.message).toMatch(/reconnect/i);
      expect(guidance.link).toBeUndefined();
    });

    it.each(['chromeos', 'other'] as const)('on %s asks to reconnect and retry', (os) => {
      expect(guidanceFor('access-denied', os, DESKTOP, en).message).toMatch(/reconnect/i);
    });
  });

  describe('no-device on the web (usb-device-access: "Web device selection")', () => {
    it.each(ALL_OS)('on %s adds the browser-list hint and the Hi-MD note', (os) => {
      const { message } = guidanceFor('no-device', os, WEB, en);
      expect(message).toMatch(/browser's list/i);
      expect(message).toMatch(/does not support Hi-MD mode yet/i);
      expect(message).toMatch(/NetMD mode/);
      expect(message).not.toMatch(/desktop app/i);
      expect(message).not.toMatch(/cannot be used in a browser/i);
    });

    it('bases the Hi-MD note on the offered device kinds, not on the platform', () => {
      const webWithHimd: GuidanceContext = { platformKind: 'web', deviceKinds: ['netmd', 'himd'] };
      const { message } = guidanceFor('no-device', 'macos', webWithHimd, en);
      expect(message).toMatch(/browser's list/i);
      expect(message).toMatch(/NetMD or Hi-MD mode/);
      expect(message).not.toMatch(/does not support Hi-MD/i);
    });

    it('leaves the desktop message without the web hints', () => {
      expect(guidanceFor('no-device', 'macos', DESKTOP, en).message).not.toMatch(/browser/i);
    });

    it('keeps every other kind identical between web and desktop', () => {
      for (const os of ALL_OS) {
        for (const kind of ['cancelled', 'access-denied', 'unknown'] as const) {
          expect(guidanceFor(kind, os, WEB, en)).toEqual(guidanceFor(kind, os, DESKTOP, en));
        }
      }
    });
  });

  it.each(ALL_OS)('cancelled on %s says no device was chosen', (os) => {
    expect(guidanceFor('cancelled', os, DESKTOP, en).message).toMatch(/no device was chosen/i);
  });

  it.each(ALL_OS)('unknown on %s asks to reconnect and retry', (os) => {
    expect(guidanceFor('unknown', os, DESKTOP, en).message).toMatch(/reconnect/i);
  });

  it('never shows a raw error, only titled guidance', () => {
    for (const os of ALL_OS) {
      for (const kind of ['no-device', 'cancelled', 'access-denied', 'unknown'] as const) {
        expect(guidanceFor(kind, os, DESKTOP, en).title.length).toBeGreaterThan(0);
      }
    }
  });
});

describe('connectPrompt (usb-device-access: "Connect screen")', () => {
  it('names NetMD and Hi-MD when both are offered', () => {
    expect(connectPrompt(['netmd', 'himd'], en)).toBe(
      'Plug in a NetMD or Hi-MD device over USB, then connect to it.',
    );
  });

  it('names NetMD mode only when Hi-MD is not offered (web)', () => {
    const prompt = connectPrompt(['netmd'], en);
    expect(prompt).toMatch(/NetMD/);
    expect(prompt).not.toMatch(/or Hi-MD device/);
  });
});

describe('replugHint (usb-device-access: "Replug of a device without a USB serial number")', () => {
  const device = (serialNumber?: string): ConnectedDevice => ({
    name: 'Sony MZ-NE410/NF520D',
    vendorId: 0x054c,
    productId: 0x00ca,
    serialNumber,
  });
  const afterUnplug = (unplugged: ConnectedDevice) => ({ ...initialConnectState, unplugged });

  it('on the web, for a device without a serial number, names it and asks to pick it again', () => {
    const hint = replugHint(afterUnplug(device()), 'web', en);
    expect(hint).toMatch(/Sony MZ-NE410\/NF520D/);
    expect(hint).toMatch(/Connect device/);
    expect(hint).toMatch(/browser's list again/);
  });

  it('shows nothing when the device has a serial number, since the browser keeps the grant', () => {
    expect(replugHint(afterUnplug(device('A1')), 'web', en)).toBeNull();
  });

  it('shows nothing on desktop, which reconnects on its own', () => {
    expect(replugHint(afterUnplug(device()), 'desktop', en)).toBeNull();
  });

  it('shows nothing when no device was unplugged', () => {
    expect(replugHint(initialConnectState, 'web', en)).toBeNull();
  });

  it('shows nothing once a device is connected again, even before the unplug is forgotten', () => {
    expect(replugHint({ ...afterUnplug(device()), device: device() }, 'web', en)).toBeNull();
  });
});
