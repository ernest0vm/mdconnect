import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassSpinner } from '@mdconnect/ui/components/glassyui/glass-spinner';
import { useEffect, useMemo, useReducer, useRef, useState } from 'react';

import type { Platform, UsbConnectionEventLike } from '../../platform';
import { Logo } from '../../Logo';
import { PageShell } from '../../PageShell';
import { AboutDialog } from '../about/AboutDialog';
import { ChangelogDialog } from '../changelog/ChangelogDialog';
import { menuTrigger } from '../disc/DiscMenu';
import { DiscPanel } from '../disc/DiscPanel';
import { useMessages } from '../language/LanguageContext';
import { summaryLines } from '../recording/record-view';
import type { RecordingSummary } from '../recording/session';
import { ChooserDialog } from './ChooserDialog';
import { ConnectAreas } from './ConnectAreas';
import { connectionNews } from './connect-view';
import { connectReducer, formatUsbId, initialConnectState } from './connect-state';
import { ConnectionController } from './connection-controller';
import { connectPrompt, guidanceFor, replugHint } from './guidance';

/**
 * The main screen: the player layout, with the connect card in place of the disc summary until a
 * device is connected, then the device's disc. Connection logic lives in ConnectionController;
 * this component renders its state.
 */
export function ConnectScreen({ platform }: { readonly platform: Platform }) {
  const m = useMessages();
  const [state, dispatch] = useReducer(connectReducer, initialConnectState);
  const chooserCancelled = useRef(false);
  const [menuSlot, setMenuSlot] = useState<HTMLElement | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  /** A recording the device's disconnection ended, reported until the next recording starts. */
  const [interruptedRecording, setInterruptedRecording] = useState<RecordingSummary | null>(null);
  /** Identification the device's disconnection stopped, reported until the next one starts. */
  const [identifyInterrupted, setIdentifyInterrupted] = useState(false);
  const [changelogOpen, setChangelogOpen] = useState(false);
  /** The connect button shown now: the card's, or the header's once a device is connected. */
  const connectControl = useRef<HTMLButtonElement>(null);
  const hadDevice = useRef(false);
  /** Whether the card's Connect device had focus when the last request started. */
  const focusAfterConnect = useRef(false);
  const controller = useMemo(
    () => new ConnectionController(platform.usb, platform.deviceKinds, dispatch),
    [platform.usb, platform.deviceKinds],
  );

  /** Opens the platform's device chooser and connects the chosen device. */
  const requestDevice = () => {
    chooserCancelled.current = false;
    void controller.request(() => chooserCancelled.current);
  };

  // Reconnect without prompting: devices the platform already granted, now and when plugged in.
  useEffect(() => {
    let active = true;
    platform.usb
      .getDevices()
      .then((devices) => {
        const first = controller.firstOffered(devices);
        if (active && first !== undefined) void controller.autoConnect(first);
      })
      .catch(() => {
        // Reconnecting on launch is best-effort; the Connect button still works.
      });
    /** Connects a granted device as soon as it is plugged in. */
    const onConnect = ({ device }: UsbConnectionEventLike) => {
      if (active) void controller.autoConnect(device);
    };
    /** Returns to the connect screen when the open device is unplugged. */
    const onDisconnect = ({ device }: UsbConnectionEventLike) => {
      controller.handleDisconnect(device);
    };
    platform.usb.addEventListener('connect', onConnect);
    platform.usb.addEventListener('disconnect', onDisconnect);
    return () => {
      active = false;
      platform.usb.removeEventListener('connect', onConnect);
      platform.usb.removeEventListener('disconnect', onDisconnect);
    };
  }, [platform.usb, controller]);

  const guidance =
    state.failure === null
      ? null
      : guidanceFor(
          state.failure,
          platform.os,
          { platformKind: platform.kind, deviceKinds: platform.deviceKinds },
          m,
        );

  // Once the device is shown, focus moves from the card's button (now gone) to the header's.
  const shownDevice = state.device;
  useEffect(() => {
    if (shownDevice === null || !focusAfterConnect.current) return;
    focusAfterConnect.current = false;
    // Only when focus went away with the card's button: a request that was cancelled leaves the
    // flag set, and a later automatic connect must not pull focus from where the user is.
    if (focusIsNowhere()) connectControl.current?.focus();
  }, [shownDevice]);

  // The disc's screen took the focus with it: Exit, or the device was unplugged.
  useEffect(() => {
    if (shownDevice === null && hadDevice.current && focusIsNowhere()) {
      connectControl.current?.focus();
    }
    hadDevice.current = shownDevice !== null;
  }, [shownDevice]);

  const hint = replugHint(state, platform.kind, m);
  // The controller sets the open device before dispatching `connected`, so it is current here.
  const openDevice = state.device === null ? null : controller.openDevice();

  const alerts = (
    <>
      {interruptedRecording !== null && (
        <GlassAlert tone="warning" title={m.recording.stoppedTitle}>
          {summaryLines(interruptedRecording, m).map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </GlassAlert>
      )}
      {identifyInterrupted && (
        <GlassAlert tone="warning" title={m.identify.stoppedTitle}>
          <p>{m.sentences([m.identify.ending.disconnected, m.identify.notApplied])}</p>
        </GlassAlert>
      )}
      {hint && (
        // A note, not a status: the page's live region announces it.
        <GlassAlert tone="info" role="note" title={m.connect.unpluggedTitle}>
          <p>{hint}</p>
        </GlassAlert>
      )}
      {guidance && (
        <GlassAlert tone="warning" title={guidance.title}>
          <p>{guidance.message}</p>
          {guidance.link && (
            <a className="underline" href={guidance.link.href} target="_blank" rel="noreferrer">
              {guidance.link.label}
            </a>
          )}
        </GlassAlert>
      )}
    </>
  );
  const connected = openDevice !== null && state.device !== null;
  const connectButton = (
    <div className="flex items-center gap-3">
      <GlassButton
        // One key per place, so the ref follows the button that is on the page.
        key={connected ? 'header' : 'card'}
        ref={connectControl}
        variant={connected ? 'soft' : 'primary'}
        size={connected ? 'sm' : 'md'}
        aria-disabled={state.requesting}
        onClick={(event) => {
          if (state.requesting) return;
          // The card's button goes away once the device is shown; focus then follows to the
          // header's Connect another device.
          focusAfterConnect.current = !connected && document.activeElement === event.currentTarget;
          requestDevice();
        }}
        onBlur={(event) => {
          // Focus that leaves the button while it stays on the page went where the user put it
          // (another control, or plain content), so it is not moved later. A button that is
          // removed because the device appeared keeps the intent.
          const button = event.currentTarget;
          queueMicrotask(() => {
            if (button.isConnected) focusAfterConnect.current = false;
          });
        }}
      >
        {connected ? m.connect.connectAnother : m.connect.connect}
      </GlassButton>
      {state.requesting && <GlassSpinner label={m.connect.connecting} size="sm" />}
    </div>
  );
  const chooser = platform.deviceChooser && (
    <ChooserDialog
      chooser={platform.deviceChooser}
      onCancel={() => {
        chooserCancelled.current = true;
      }}
    />
  );

  return (
    <PageShell
      commit={platform.buildCommit}
      layout="app"
      header={
        <>
          <h1 className="shrink-0">
            <Logo className="h-7 w-auto" />
          </h1>
          {connected && (
            <span className="flex min-w-0 items-center gap-2">
              <bdi className="truncate text-base font-medium">{state.device.name}</bdi>
              <GlassBadge tone="green" className="shrink-0 font-mono">
                <span dir="ltr">{formatUsbId(state.device.vendorId, state.device.productId)}</span>
              </GlassBadge>
            </span>
          )}
        </>
      }
      actions={
        connected && (
          <>
            {connectButton}
            <span ref={setMenuSlot} className="contents" />
          </>
        )
      }
    >
      <p className="sr-only" aria-live="polite">
        {connectionNews(state, hint, m)}
      </p>
      <div className="flex h-full min-h-0 flex-col gap-3 pb-2">
        {connected && alerts}
        <div className="flex min-h-0 flex-1 flex-col gap-4 lg:grid lg:grid-cols-[minmax(18rem,22rem)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]">
          {connected ? (
            <DiscPanel
              key={deviceKey(openDevice)}
              device={openDevice}
              menuSlot={menuSlot}
              recordingFolders={platform.recordingFolders}
              onRecordingInterrupted={setInterruptedRecording}
              shazam={platform.recognition?.shazam}
              onIdentifyInterrupted={setIdentifyInterrupted}
              onAbout={() => {
                setAboutOpen(true);
              }}
              onChangelog={() => {
                setChangelogOpen(true);
              }}
              onExit={(device) => {
                controller.exit(device);
              }}
            />
          ) : (
            <ConnectAreas
              prompt={connectPrompt(platform.deviceKinds, m)}
              device={
                state.device === null
                  ? null
                  : {
                      name: state.device.name,
                      usbId: formatUsbId(state.device.vendorId, state.device.productId),
                    }
              }
              alerts={alerts}
              connect={connectButton}
            />
          )}
        </div>
      </div>
      {chooser}
      {aboutOpen && (
        <AboutDialog
          returnFocus={() => menuTrigger(menuSlot)}
          version={platform.version}
          commit={platform.buildCommit}
          onClose={() => {
            setAboutOpen(false);
          }}
        />
      )}
      {changelogOpen && (
        <ChangelogDialog
          title={m.changelog.title}
          returnFocus={() => menuTrigger(menuSlot)}
          onClose={() => {
            setChangelogOpen(false);
          }}
        />
      )}
    </PageShell>
  );
}

/** Whether what had the focus is gone, which leaves it on the page. */
function focusIsNowhere(): boolean {
  return document.activeElement === null || document.activeElement === document.body;
}

const deviceKeys = new WeakMap<object, string>();
let nextDeviceKey = 0;

/** A stable React key per device object, so a different device remounts the disc panel. */
function deviceKey(device: object): string {
  let key = deviceKeys.get(device);
  if (key === undefined) {
    nextDeviceKey += 1;
    key = `device-${String(nextDeviceKey)}`;
    deviceKeys.set(device, key);
  }
  return key;
}
