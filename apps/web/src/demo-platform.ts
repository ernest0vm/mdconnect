import type { Platform, UsbDeviceHandle } from '@mdconnect/app';
import {
  DEMO_DISCS,
  DEMO_PRODUCT_ID,
  DEMO_VENDOR_ID,
  demoDevice,
  type DemoDisc,
} from '@mdconnect/netmd/demo';

/**
 * Whether the URL asks for the demo device with `?demo`. Callers only load this module in
 * development (`import.meta.env.DEV`), which is what keeps the demo out of production builds.
 */
export function demoRequested(search: string): boolean {
  return new URLSearchParams(search).has('demo');
}

/** The disc in the demo device: `?demo=erasable` or `?demo=blank`, and the recorded one otherwise. */
export function demoDisc(search: string): DemoDisc {
  const asked = new URLSearchParams(search).get('demo');
  return DEMO_DISCS.find((disc) => disc === asked) ?? 'grouped';
}

/**
 * The browser platform with the chooser answered by a demo MZ-NE410 that replays a recorded disc.
 * Edits are rejected, as the recording holds no replies for them, except deletions on `erasable`.
 */
export function withDemoDevice(platform: Platform, disc?: DemoDisc): Platform {
  const device = demoDevice(disc);
  const handle: UsbDeviceHandle = {
    vendorId: DEMO_VENDOR_ID,
    productId: DEMO_PRODUCT_ID,
    serialNumber: 'demo',
    get opened() {
      return device.opened;
    },
    open: () => device.open(),
    close: () => Promise.resolve(),
    selectConfiguration: (value) => device.selectConfiguration(value),
    claimInterface: (number) => device.claimInterface(number),
    controlTransferIn: (setup, length) => device.controlTransferIn(setup, length),
    controlTransferOut: (setup, data) => device.controlTransferOut(setup, data),
    transferOut: (endpoint, data) => device.transferOut(endpoint, data),
  };
  return {
    ...platform,
    usb: {
      requestDevice: () => Promise.resolve(handle),
      getDevices: () => Promise.resolve([]),
      // navigator.usb keeps its methods on the prototype: call them, do not spread them.
      addEventListener: (type, listener) => {
        platform.usb.addEventListener(type, listener);
      },
      removeEventListener: (type, listener) => {
        platform.usb.removeEventListener(type, listener);
      },
    },
  };
}
