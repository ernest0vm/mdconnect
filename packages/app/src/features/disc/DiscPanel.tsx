import type { DeviceStatus } from '@mdconnect/netmd';
import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassSpinner } from '@mdconnect/ui/components/glassyui/glass-spinner';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import type { PlatformRecordingFolders, UsbDeviceHandle } from '../../platform';
import { useMessages } from '../language/LanguageContext';
import { DiscAreas } from './DiscAreas';
import { csvFileName, formatCsv, importPlan, parseCsv, reviewImport, type CsvRow } from './csv';
import { DiscEditor } from './DiscEditor';
import { DiscMenu, menuTrigger } from './DiscMenu';
import { downloadText } from './download';
import { ImportDialog } from './ImportDialog';
import { menuAvailability } from './menu-view';
import { WipeDialog } from './WipeDialog';
import {
  DiscReader,
  openNetMdSession,
  type DiscReadResult,
  type PlaybackCommand,
} from './disc-reader';
import { discStatus } from './disc-status';
import { wipeDiscPlan, type EditPlan } from './edit-plan';
import { editFailureMessage, planBlocker, type EditFailure } from './editing';
import { isHiMdMode } from './hi-md-mode';
import { PlayerBar } from './PlayerBar';
import { controlFailureMessage, mergeStatus, playerBlocker, playerView } from './player-view';
import { browserClock, documentVisibility, StatusPoller } from './status-poller';
import type { ShazamAsk } from '../recognition/identifiers';
import { useIdentifyFlow } from '../recognition/useIdentifyFlow';
import type { DeckBusy } from './deck-busy';
import type { RecordingSummary } from '../recording/session';
import { useRecordFlow } from '../recording/useRecordFlow';
import { useUploadFlow } from '../upload/useUploadFlow';

type EditState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'saving' }
  | { readonly kind: 'saved' }
  | { readonly kind: 'failed'; readonly reason: EditFailure };

/** What DiscPanel needs: the open device and the header's menu slot and callbacks. */
export interface DiscPanelProps {
  readonly device: UsbDeviceHandle;
  /** Where the More menu goes: a slot in the page header. */
  readonly menuSlot?: HTMLElement | null;
  /** Called when the user chooses About in the menu. */
  readonly onAbout?: () => void;
  /** Called when the user chooses Changelog in the menu. */
  readonly onChangelog?: () => void;
  /** Called once the session with the device has ended after Exit. */
  readonly onExit?: (device: UsbDeviceHandle) => void;
  /** Where recordings are saved; undefined downloads each file. */
  readonly recordingFolders?: PlatformRecordingFolders | undefined;
  /** Receives the summary of a recording ended by unplugging the device, for the Connect screen. */
  readonly onRecordingInterrupted?: (summary: RecordingSummary | null) => void;
  /** Asks Shazam; undefined where Shazam cannot be used (the web app). */
  readonly shazam?: ShazamAsk | undefined;
  /**
   * Called with true when unplugging the device stopped identification, for the Connect screen,
   * and with false when a new identification starts.
   */
  readonly onIdentifyInterrupted?: (interrupted: boolean) => void;
}

/** A stable callback for an optional prop, so effects that depend on it do not rerun. */
const noop = () => undefined;

type MenuDialog =
  | { readonly kind: 'wipe' }
  | {
      readonly kind: 'import';
      readonly fileName: string;
      readonly parsed: { readonly rows: readonly CsvRow[] };
    };

/** Reads the disc in the open device, shows it, and edits it; puts the More menu in the header. */
export function DiscPanel({
  device,
  menuSlot = null,
  onAbout,
  onChangelog,
  onExit,
  recordingFolders,
  onRecordingInterrupted,
  shazam,
  onIdentifyInterrupted = noop,
}: DiscPanelProps) {
  const reader = useMemo(
    () =>
      new DiscReader(() => openNetMdSession(device), {
        hiMdMode: () => isHiMdMode(device),
      }),
    [device],
  );
  const m = useMessages();
  const [result, setResult] = useState<DiscReadResult | 'reading'>('reading');
  const [generation, setGeneration] = useState(0);
  const [editState, setEditState] = useState<EditState>({ kind: 'idle' });
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus | null>(null);
  const [menuDialog, setMenuDialog] = useState<MenuDialog | null>(null);
  /** Why a chosen CSV cannot be imported; kept apart from editState so a save stays locked. */
  const [importError, setImportError] = useState<{
    readonly reason: 'notATitleList' | 'unreadable';
    readonly file: string;
  } | null>(null);
  const [controlError, setControlError] = useState<'rejected' | 'failed' | null>(null);
  const mounted = useRef(true);
  const [deckBusy, setDeckBusy] = useState<DeckBusy>(null);

  // Keep the player current while the app is visible; reads share the device queue. Only a
  // device whose disc could be read (or that has no disc) is polled: one in use, in Hi-MD mode or
  // failing would be reopened every second.
  const pollable = result !== 'reading' && (result.kind === 'disc' || result.kind === 'no-disc');
  // A recording or identification reads the status itself while it starts each track.
  const polling = pollable && deckBusy === null;
  useEffect(() => {
    if (!polling) return;
    const poller = new StatusPoller(
      () => reader.status(),
      (next) => {
        setDeviceStatus((shown) => mergeStatus(shown, next));
      },
      browserClock,
      documentVisibility,
    );
    poller.start();
    return () => {
      poller.stop();
    };
  }, [reader, polling]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      // After an unplug the panel is gone; a late result must not show anything.
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let current = true;
    void reader.read().then((next) => {
      if (current) {
        setResult(next);
        // A read cannot tell that the earlier status belongs to this disc: the next poll sets it.
        setDeviceStatus(null);
      }
    });
    return () => {
      current = false;
    };
  }, [reader, generation]);

  // The disc and reading states render different trees, so the Refresh button is a new element
  // after each transition. When the user pressed it, focus moves to each new one until the read ends.
  const keepRefreshFocus = useRef(false);
  const focusNewRefresh = useCallback((button: HTMLButtonElement | null) => {
    if (button !== null && keepRefreshFocus.current) button.focus();
  }, []);
  useEffect(() => {
    if (result !== 'reading') keepRefreshFocus.current = false;
  }, [result]);

  const refresh = useCallback(() => {
    setResult('reading');
    setEditState({ kind: 'idle' });
    setGeneration((n) => n + 1);
  }, []);

  const runEdit = useCallback(
    async (plan: EditPlan): Promise<boolean> => {
      if (plan.commands.length === 0) return false;
      const blocked = planBlocker(plan);
      if (blocked !== null) {
        setEditState({ kind: 'failed', reason: blocked });
        return false;
      }
      setImportError(null);
      setEditState({ kind: 'saving' });
      return reader.edit(plan).then(({ outcome, result: next }) => {
        if (!mounted.current) return false;
        setResult(next);
        // A read cannot tell that the earlier status belongs to this disc: the next poll sets it.
        setDeviceStatus(null);
        setEditState(
          outcome.kind === 'saved' ? { kind: 'saved' } : { kind: 'failed', reason: outcome.reason },
        );
        return outcome.kind === 'saved';
      });
    },
    [reader],
  );

  const status = useMemo(() => discStatus(result, m), [result, m]);
  const saving = editState.kind === 'saving';
  const upload = useUploadFlow({
    reader,
    device,
    disc: status.kind === 'disc' ? status.raw : null,
    busy: saving || status.kind === 'reading',
    deckBusy,
    onFinished: ({ result: next }) => {
      setResult(next);
      // A read cannot tell that the earlier status belongs to this disc: the next poll sets it.
      setDeviceStatus(null);
    },
  });
  const record = useRecordFlow({
    reader,
    trackCount: status.kind === 'disc' ? status.raw.trackCount : 0,
    folders: recordingFolders,
    onRecordingChange: (recording) => {
      setDeckBusy(recording ? 'recording' : null);
    },
    onInterrupted: onRecordingInterrupted,
  });
  const identify = useIdentifyFlow({
    reader,
    disc: status.kind === 'disc' ? status.raw : null,
    shazam,
    onEdit: runEdit,
    editProblem: editState.kind === 'failed' ? editFailureMessage(editState.reason, m) : null,
    onListeningChange: (listening) => {
      setDeckBusy(listening ? 'identifying' : null);
    },
    onInterrupted: onIdentifyInterrupted,
  });
  const editNotice =
    editState.kind === 'failed' ? (
      <GlassAlert tone="warning" title={m.editing.notSavedTitle}>
        <p>{editFailureMessage(editState.reason, m)}</p>
      </GlassAlert>
    ) : editState.kind === 'saved' ? (
      <p role="status" className="text-xs opacity-80">
        {m.editing.saved}
      </p>
    ) : saving ? (
      <GlassSpinner label={m.editing.saving} size="sm" />
    ) : null;
  const notice = (
    <>
      {importError !== null && (
        <GlassAlert tone="warning" title={m.import.failedTitle}>
          <p>{m.import[importError.reason](importError.file)}</p>
        </GlassAlert>
      )}
      {upload.notice}
      {editNotice}
    </>
  );

  const refreshButton = (
    <GlassButton
      ref={focusNewRefresh}
      onBlur={(event) => {
        // Moving to another control means the user has moved on; a removed button has no target.
        if (event.relatedTarget !== null) keepRefreshFocus.current = false;
      }}
      variant="soft"
      size="sm"
      aria-disabled={status.kind === 'reading' || saving || upload.uploading || deckBusy !== null}
      onClick={(event) => {
        if (status.kind === 'reading' || saving || upload.uploading || deckBusy !== null) return;
        keepRefreshFocus.current = document.activeElement === event.currentTarget;
        refresh();
      }}
    >
      {status.kind === 'disc' || status.kind === 'reading' ? m.disc.refresh : status.action}
    </GlassButton>
  );

  const trackCount = status.kind === 'disc' ? status.raw.trackCount : 0;
  const titles =
    status.kind === 'disc'
      ? status.disc.groups
          .flatMap((group) => group.tracks)
          .sort((a, b) => a.number - b.number)
          .map((track) => (track.untitled ? '' : track.title))
      : [];
  // A failed read (in use, Hi-MD mode, not answering) makes any earlier status stale.
  const readable = result === 'reading' || pollable;
  const shownStatus = readable ? deviceStatus : null;
  const blocker = playerBlocker(
    {
      status: shownStatus,
      reading: status.kind === 'reading',
      // Controls would wait behind the upload and then start playback unexpectedly.
      saving: saving || upload.uploading,
      readable,
      noDisc: result !== 'reading' && result.kind === 'no-disc',
      deckBusy,
    },
    m,
  );
  /** Sends a playback control and shows the status or failure it leads to. */
  const runControl = (command: PlaybackCommand) => {
    setControlError(null);
    void reader
      .control(command, { track: deviceStatus?.track ?? null, trackCount })
      .then(({ outcome, status: next }) => {
        if (!mounted.current) return;
        if (next !== null) setDeviceStatus(next);
        if (outcome.kind === 'failed') setControlError(outcome.reason);
      });
  };
  const player = (
    <PlayerBar
      view={playerView(shownStatus, titles, m)}
      blocker={blocker}
      error={controlError === null ? null : controlFailureMessage(controlError, m)}
      onControl={runControl}
    />
  );

  const raw = status.kind === 'disc' ? status.raw : null;
  const availability = menuAvailability(
    {
      discRead: raw !== null,
      writeProtected: raw?.writeProtected ?? false,
      busy: saving || upload.uploading || deckBusy !== null || status.kind === 'reading',
    },
    m,
  );
  /** Reads a chosen CSV and shows the review, or says why it cannot be used. */
  const startImport = (file: File) => {
    if (raw === null) return;
    setImportError(null);
    void file.text().then(
      (text) => {
        if (!mounted.current) return;
        const parsed = parseCsv(text);
        if ('error' in parsed) {
          setImportError({ reason: 'notATitleList', file: file.name });
          return;
        }
        setMenuDialog({
          kind: 'import',
          fileName: file.name,
          parsed,
        });
      },
      () => {
        // The file was moved, deleted or could not be read; editState is left alone.
        if (mounted.current) setImportError({ reason: 'unreadable', file: file.name });
      },
    );
  };
  const menu = menuSlot
    ? createPortal(
        <DiscMenu
          availability={availability}
          onExport={() => {
            if (raw !== null) downloadText(csvFileName(raw), formatCsv(raw));
          }}
          onImport={startImport}
          onWipe={() => {
            setMenuDialog({ kind: 'wipe' });
          }}
          onAbout={() => onAbout?.()}
          onChangelog={() => onChangelog?.()}
          onExit={() => {
            void reader.close().then(() => onExit?.(device));
          }}
        />,
        menuSlot,
      )
    : null;
  // Reviewed against the disc shown now, which is what the import is applied to. While a change is
  // saving the disc is about to be read again, so the review waits for that read.
  const importReview =
    menuDialog?.kind === 'import' && raw !== null && !saving
      ? reviewImport(menuDialog.parsed, raw, m)
      : null;
  const dialogs = (
    <>
      {menuDialog?.kind === 'wipe' && raw !== null && (
        <WipeDialog
          returnFocus={() => menuTrigger(menuSlot)}
          discName={(status.kind === 'disc' ? status.disc.title : null) ?? m.disc.untitled}
          onClose={() => {
            setMenuDialog(null);
          }}
          onConfirm={() => {
            setMenuDialog(null);
            void runEdit(wipeDiscPlan());
          }}
        />
      )}
      {menuDialog?.kind === 'import' && raw !== null && importReview !== null && (
        <ImportDialog
          // A different review (the disc was read again) starts over, so a ticked mismatch never
          // carries over to another track.
          key={JSON.stringify(importReview)}
          returnFocus={() => menuTrigger(menuSlot)}
          fileName={menuDialog.fileName}
          review={importReview}
          onClose={() => {
            setMenuDialog(null);
          }}
          onConfirm={(skipped) => {
            setMenuDialog(null);
            void runEdit(importPlan(menuDialog.parsed, raw, skipped));
          }}
        />
      )}
    </>
  );

  if (status.kind === 'disc') {
    return (
      <>
        {menu}
        {dialogs}
        {upload.dialogs}
        {record.dialogs}
        {identify.dialogs}
        <DiscEditor
          upload={upload}
          deckBusy={deckBusy}
          onRecord={record.record}
          onIdentify={identify.identify}
          player={player}
          deviceStatus={shownStatus}
          playBlocker={blocker}
          onControl={runControl}
          disc={status.disc}
          raw={status.raw}
          busy={saving || upload.uploading}
          onEdit={runEdit}
          notice={notice}
          refresh={refreshButton}
        />
      </>
    );
  }
  return (
    <>
      {menu}
      {/* The read after an upload may find no disc; the upload summary must still show. */}
      {upload.dialogs}
      {record.dialogs}
      <DiscAreas
        busy={status.kind === 'reading'}
        summary={
          <>
            <h2 className="text-lg font-semibold">{m.disc.region}</h2>
            <div>{refreshButton}</div>
            {player}
          </>
        }
        tracks={
          status.kind === 'reading' ? (
            <GlassSpinner label={status.title} size="sm" />
          ) : (
            <GlassAlert tone={status.kind === 'notice' ? 'info' : 'warning'} title={status.title}>
              <p>{status.message}</p>
            </GlassAlert>
          )
        }
      />
    </>
  );
}
