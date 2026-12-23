# Platform setup

mdconnect talks to MiniDisc devices over WebUSB. macOS works out of the box; Windows and Linux need a one-time setup so the app is allowed to open the device. The in-app error messages link to the community guide, which covers the same steps: <https://www.minidisc.wiki/guides/webminidisc/requirements>.

## Power for uploads and edits

Uploading records to the disc, which runs the deck's motor and laser from its own battery or power adapter, not from USB. Plug portable decks into their power adapter, or use a fully charged battery: on a low battery a deck can take all the audio and then stay in **Edit** without finishing, and the upload never completes. Unplug it to recover.

## macOS

No setup is needed. NetMD devices use a vendor-specific USB interface, so no system driver claims them.

The first time a MiniDisc device is plugged in, recent macOS versions ask whether to allow the new accessory to connect. Choose **Allow**. Until then neither the desktop app nor Chrome can see the device, and connecting reports that no device was found. If you dismissed the prompt, unplug the device and plug it back in to get it again. When macOS asks is set under **System Settings → Privacy & Security → Allow accessories to connect**; that setting applies to every accessory, not just this one.

If connecting fails with "Device busy", quit other apps that may be using the device (for example another MiniDisc tool), unplug the device and plug it back in.

The installer is unsigned for now, so Gatekeeper blocks a downloaded copy the first time:

- **macOS 15 and later:** try to open `mdconnect.app`, close the warning, then choose **Open Anyway** under **System Settings → Privacy & Security** and confirm with **Open**.
- **macOS 14 and earlier:** right-click `mdconnect.app` and choose **Open**.

## Windows

Chromium's WebUSB, which Electron uses, can only open devices that use the **WinUSB** driver, and MiniDisc devices do not install it themselves. Install it once per device model:

1. Download [Zadig](https://zadig.akeo.ie/) and run it as an administrator.
2. Connect the MiniDisc device and switch it to NetMD mode if it has one.
3. In Zadig, choose **Options → List All Devices**, then select the MiniDisc device.
4. Select **WinUSB** as the target driver and click **Install Driver** (or **Replace Driver**).
5. Restart mdconnect and connect again.

The installer is unsigned for now, so Windows SmartScreen shows a warning; choose **More info → Run anyway**.

## Linux

To open the AppImage, make it executable first:

```bash
chmod +x mdconnect-*.AppImage
```

To install the Debian package instead:

```bash
sudo apt install ./mdconnect-*.deb
```

Your user needs read/write access to the USB device node. mdconnect ships a udev rule (`60-mdconnect.rules`) that grants it to the logged-in user for every supported device (`uaccess`). Copy it into `/etc/udev/rules.d/` from wherever you have mdconnect:

- **`.deb` package** (installs to `/opt/mdconnect`):

  ```bash
  sudo cp /opt/mdconnect/resources/linux/60-mdconnect.rules /etc/udev/rules.d/
  ```

- **AppImage**: extract just the rule next to the AppImage, then copy it:

  ```bash
  ./mdconnect-*.AppImage --appimage-extract 'resources/linux/60-mdconnect.rules'
  ```

  ```bash
  sudo cp squashfs-root/resources/linux/60-mdconnect.rules /etc/udev/rules.d/
  ```

- **Source checkout**:

  ```bash
  sudo cp apps/desktop/resources/linux/60-mdconnect.rules /etc/udev/rules.d/
  ```

Then reload the rules, and unplug the device and plug it back in:

```bash
sudo udevadm control --reload && sudo udevadm trigger
```

The `.deb` path was verified by inspecting a built package (`/opt/mdconnect/resources/linux/60-mdconnect.rules`). The AppImage extraction command matches the packaged layout but has not yet been run against a built AppImage; that, and installing and connecting on a real Linux machine, is still open in [#8](https://github.com/ernest0vm/mdconnect/issues/8).

The rule file is generated from the supported device table (`packages/core/src/devices.ts`); a unit test fails if the two drift apart.

## Recording and identifying tracks

**Record**, and **Identify** with Shazam or AcoustID, listen to the deck through the computer's audio input; USB carries no audio from the deck. Searching MusicBrainz by name needs none of this.

1. Cable the deck's line-out, or its headphone out, to the computer's line-in, or to a USB audio interface if the computer has none.
2. Allow microphone access when asked. The systems treat every audio input as a microphone.
3. In the dialog, choose that input and set the deck's volume by the level meter.

If access was refused, allow it again:

- **macOS:** **System Settings → Privacy & Security → Microphone**.
- **Windows:** **Settings → Privacy → Microphone**, with **Let desktop apps access your microphone** on.
- **Web app:** the browser's site settings, and the system setting above for the browser itself.

mdconnect refuses an input that keeps echo cancellation, noise suppression or automatic gain on, because they change the music. Use a line-in or a USB audio interface instead.

Tracks play in real time, so recording takes as long as the music. Each file is a WAV about 1.5 seconds longer than its track.

## Web app (browsers)

- **Supported browsers:** Google Chrome, Microsoft Edge, Opera and other Chromium-based browsers. Firefox and Safari do not implement WebUSB; the web app shows an explanation and a link to the desktop app instead.
- **Secure context:** WebUSB only works over HTTPS (or on `localhost`). Opening the app over plain HTTP from another machine shows the unsupported-browser screen.
- **Device permissions:** the browser asks you to pick the device the first time and remembers the grant for this site. Revoke it in the browser's site settings (in Chrome: `chrome://settings/content/usbDevices`).
- **Hi-MD mode:** the web app offers NetMD devices only. Hi-MD devices work when switched to NetMD mode; mdconnect does not support Hi-MD mode yet.
- **Devices without a USB serial number** (for example the MZ-NE410/NF520D): Chrome remembers the grant only while the device stays plugged in. After unplugging it, pick it in the browser's list again. Reloading the page with the device still connected does not need the chooser. The desktop app is not affected.
- **The OS setup above still applies:** the WinUSB driver on Windows and the udev rule on Linux are needed in the browser too.
- **Linux Snap or Flatpak browsers** run sandboxed and may not see USB devices even with the udev rule. Use a browser installed from your distribution's packages, or the desktop app.

## Verified hardware

The tested MZ-NE410 stayed in Edit after disc edits and lost the changes after unplugging. The cause is not confirmed; low battery is suspected (#8).

| OS                           | Device                                    | Result | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ----------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS 27.0.1 (Apple Silicon) | Sony MZ-NE410/NF520D (NetMD, `054c:00ca`) | Works  | Desktop app, development build: connect shows name and IDs; unplug returns to the Connect prompt; replug and relaunch reconnect without the chooser. Packaged `.app`: reconnects on launch, and a Connect request returns and opens the device.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| macOS 27.0.1 (Apple Silicon) | Sony MZ-NE410/NF520D (NetMD, `054c:00ca`) | Works  | Web app in Google Chrome 156 (https://mdconnect.vercel.app): with a SanDisk flash drive (`0781:5595`) also attached, Chrome's chooser lists only the MiniDisc device; picking it shows name and IDs; reload reconnects without the chooser; cancelling the chooser shows the no-device message with the browser-list hint; unplug returns to the Connect prompt. Replug needs the chooser again: this model has no USB serial number, so Chrome's grant ends when it is unplugged.                                                                                                                                                                                                                                                                                          |
| macOS 27.0.1 (Apple Silicon) | Sony MZ-NE410/NF520D (NetMD, `054c:00ca`) | Works  | Disc reading, desktop app and Chrome: a grouped 60-track LP4 disc in about 6 s; no disc; Refresh after inserting a 37-track LP2 disc. The device stores a space where another tool dropped accented letters, and mdconnect shows titles as stored.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| macOS 27 (Apple Silicon)     | Sony MZ-N510/N610 (NetMD, `054c:00c9`)    | Works  | Uploads in the desktop app (2026-11-10): SP, LP2 and LP4 from the built-in encoder, LP2 from Sony's online encoder, three tracks in one upload, cancelling after the current track, and unplugging mid-transfer. The deck's display shows every title and length, and the tracks play. macOS asked to allow the deck as a new accessory; until then Electron and Chrome saw no USB device at all. Uploads also work in the web app in Chrome, on `yarn dev:web` and on mdconnect.vercel.app. A 1:55 MP3 uploaded in SP from the desktop app (82 s), `yarn dev:web` (103 s) and production (90 s), titled from its tags. Its status reply has no trailing byte (#23). On a low battery, uploads hung with the display blinking Edit; on mains power the same uploads worked. |
| macOS 27 (Apple Silicon)     | Sony MZ-NE410/NF520D (NetMD, `054c:00ca`) | Works  | Recording (2026-11-12), with the MacBook's built-in microphone as the input, not a cable: the desktop app and Chrome on `yarn dev:web` saved complete WAV files; in the desktop app, cancelling and unplugging kept the finished tracks. Recording the deck's own output through a cable, and identifying songs by listening, are not checked yet.                                                                                                                                                                                                                                                                                                                                                                                                                          |
