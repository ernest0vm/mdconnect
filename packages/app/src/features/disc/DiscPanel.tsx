import { FRAMES_PER_SECOND, type DeviceStatus, type Disc } from '@mdconnect/netmd';
import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassBadge } from '@mdconnect/ui/components/glassyui/glass-badge';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import { GlassSpinner } from '@mdconnect/ui/components/glassyui/glass-spinner';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import type { PlatformRecordingFolders, UsbDeviceHandle } from '../../platform';
import { useMessages } from '../language/LanguageContext';
import { Action } from './Action';
import { DiscAreas, TRACKS_REGION_ID } from './DiscAreas';
import { csvFileName, formatCsv, importPlan, parseCsv, reviewImport, type CsvRow } from './csv';
import { DeleteDialog } from './DeleteDialog';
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
import type { DiscView } from './disc-view';
import {
  deleteTracksPlan,
  groupTracksPlan,
  moveTrackPlan,
  renameDiscPlan,
  renameGroupPlan,
  renameTrackPlan,
  ungroupPlan,
  wipeDiscPlan,
  type EditPlan,
} from './edit-plan';
import {
  editBlocker,
  editFailureMessage,
  groupBlocker,
  planBlocker,
  selectAllState,
  type EditFailure,
  toggleTrack,
  type Selection,
} from './editing';
import { isHiMdMode } from './hi-md-mode';
import { PlayerBar } from './PlayerBar';
import {
  controlFailureMessage,
  mergeStatus,
  playerBlocker,
  playerView,
  trackPlayState,
} from './player-view';
import { browserClock, documentVisibility, StatusPoller } from './status-poller';
import { TitleDialog } from './TitleDialog';
import { trackActions, trackAfterAction, type TrackAction } from './track-menu';
import { TrackTable, trackRow } from './TrackTable';
import { recordBlocker } from '../recording/record-view';
import type { ShazamAsk } from '../recognition/identifiers';
import { identifyBlocker } from '../recognition/identify-view';
import { useIdentifyFlow } from '../recognition/useIdentifyFlow';
import type { DeckBusy } from './deck-busy';
import type { RecordingSummary, RecordingTrack } from '../recording/session';
import { useRecordFlow } from '../recording/useRecordFlow';
import { useUploadFlow, type UploadFlow } from '../upload/useUploadFlow';

/** The tracks region, a focus target that outlives the rows in it. */

type Dialog =
  | { readonly kind: 'rename-disc' }
  /** `fromMenu`: opened from the track's context menu, so focus goes back to its row. */
  | { readonly kind: 'rename-track'; readonly index: number; readonly fromMenu?: boolean }
  | { readonly kind: 'new-group'; readonly tracks: readonly number[] }
  | { readonly kind: 'rename-group'; readonly track: number }
  | { readonly kind: 'delete'; readonly tracks: readonly number[]; readonly fromMenu?: boolean };

interface EditorProps {
  readonly disc: DiscView;
  readonly raw: Disc;
  readonly busy: boolean;
  /** Runs a plan; resolves true once the device saved it. */
  readonly onEdit: (plan: EditPlan) => Promise<boolean>;
  readonly notice: ReactNode;
  /** The Refresh button, which belongs in the summary. */
  readonly refresh: ReactNode;
  /** The player bar, at the bottom of the summary. */
  readonly player: ReactNode;
  readonly deviceStatus: DeviceStatus | null;
  /** Why the player controls are unavailable, or null. */
  readonly playBlocker: string | null;
  readonly onControl: (command: PlaybackCommand) => void;
  /** Adding tracks: the button, the drop target and its state. */
  readonly upload: UploadFlow;
  /** What is using the deck (a recording, identification): editing and the player wait for it. */
  readonly deckBusy: DeckBusy;
  /** Opens the recording setup for these tracks. */
  readonly onRecord: (tracks: readonly RecordingTrack[]) => void;
  /** Opens the Identify dialog for these tracks. */
  readonly onIdentify: (tracks: readonly RecordingTrack[]) => void;
}

/** The selected tracks in disc order, as a recording needs them. */
function recordingTracks(raw: Disc, selection: Selection): RecordingTrack[] {
  return raw.groups
    .flatMap((group) => group.tracks)
    .filter((track) => selection.has(track.index))
    .sort((a, b) => a.index - b.index)
    .map((track) => ({
      index: track.index,
      title: track.title,
      fullWidthTitle: track.fullWidthTitle,
      seconds: track.duration / FRAMES_PER_SECOND,
    }));
}

/** The disc with its edit actions, selection and dialogs; it turns user actions into edit plans. */
function DiscEditor({
  disc,
  raw,
  busy,
  onEdit,
  notice,
  refresh,
  player,
  deviceStatus,
  playBlocker,
  onControl,
  upload,
  deckBusy,
  onRecord,
  onIdentify,
}: EditorProps) {
  const m = useMessages();
  const [chosen, setSelection] = useState<Selection>(new Set());
  /** The selection as last rendered, to tell whether the user changed it while a change saved. */
  const latestChoice = useRef(chosen);
  useEffect(() => {
    latestChoice.current = chosen;
  }, [chosen]);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  /** Whether the open delete dialog was confirmed, which decides where focus goes when it closes. */
  const deleteConfirmed = useRef(false);
  /**
   * A row to focus once the table shows the saved change. It is set after the re-read disc is in
   * state, so the effect below runs on the committed, updated table. A new object each time, so
   * the effect runs once per request and not again when the disc is read later.
   */
  const [focusRequest, setFocusRequest] = useState<{ readonly track: number } | null>(null);
  // Runs after React commits the re-read disc, so the row is the one in the updated table.
  useEffect(() => {
    if (focusRequest === null) return;
    // A blank disc has no rows.
    (trackRow(focusRequest.track) ?? document.getElementById(TRACKS_REGION_ID))?.focus();
  }, [focusRequest]);
  const selectAll = useRef<HTMLInputElement>(null);
  const reasonId = useId();
  const blocker = editBlocker({ writeProtected: raw.writeProtected, busy, deckBusy }, m);
  const locked = blocker !== null;
  // Tracks that no longer exist after the disc is read again drop out of the selection.
  const selection = useMemo<Selection>(
    () => new Set([...chosen].filter((index) => index < raw.trackCount)),
    [chosen, raw.trackCount],
  );
  const deckUse = { selected: selection.size, busy, playBlocker, deckBusy };
  const recordReason = recordBlocker(deckUse, m);
  const identifyReason = identifyBlocker(deckUse, m);

  const selected = [...selection];
  const single = selected.length === 1 ? selected[0] : undefined;
  const grouping = groupTracksPlan(raw, selected, 'check');
  const allState = selectAllState(selection, raw.trackCount);

  /**
   * Runs a plan, closes any dialog and, once the device saved the change, moves the selection. A
   * refused change leaves the selection on the tracks the user chose. A selection the user changed
   * while the change was saving is cleared once it is saved: its track numbers were picked on the
   * old order and may now name other tracks.
   */
  const edit = (plan: EditPlan, selectAfter?: Selection, afterSave?: () => void) => {
    setDialog(null);
    const before = chosen;
    void onEdit(plan).then((saved) => {
      // Edits that renumber tracks pass `selectAfter`; renames leave the numbers as they were.
      if (!saved) return;
      if (selectAfter === undefined) {
        afterSave?.();
        return;
      }
      if (latestChoice.current !== before) {
        setSelection(new Set());
        return;
      }
      setSelection(selectAfter);
      afterSave?.();
    });
  };
  /** Moves a track to a valid position and keeps it selected. */
  const move = (from: number, to: number, afterSave?: () => void) => {
    if (from === to || to < 0 || to >= raw.trackCount) return;
    edit(moveTrackPlan(raw, from, to), new Set([to]), afterSave);
  };
  /** Plays a track, or pauses or resumes it when it is the current one. */
  const play = (track: number) => {
    const state = trackPlayState(deviceStatus, track);
    if (state === 'playing') onControl({ kind: 'pause' });
    else if (state === 'paused') onControl({ kind: 'play' });
    else onControl({ kind: 'playTrack', track });
  };
  /** Runs a track's context menu action, the same as the matching player or toolbar action. */
  const runTrackAction = (track: number, action: TrackAction['id']) => {
    switch (action) {
      case 'play':
        play(track);
        return;
      case 'rename':
        setDialog({ kind: 'rename-track', index: track, fromMenu: true });
        return;
      case 'delete':
        deleteConfirmed.current = false;
        setDialog({ kind: 'delete', tracks: [track], fromMenu: true });
        return;
      case 'move-up':
      case 'move-down': {
        // Focus follows the track once the device has saved the move; a refused move leaves it.
        const to = trackAfterAction(track, action);
        move(track, to, () => {
          setFocusRequest({ track: to });
        });
        return;
      }
    }
  };
  const summary = (
    <>
      {/* Disc titles often have no spaces (`A/B/C`); let them wrap anywhere instead of overflowing. */}
      <h2
        className={[
          'min-w-0 [overflow-wrap:anywhere]',
          disc.title === null ? 'text-lg italic' : 'text-lg font-semibold',
        ].join(' ')}
      >
        <bdi>{disc.title ?? m.disc.untitled}</bdi>
      </h2>
      {disc.subtitle !== null && (
        <p className="-mt-2 text-sm opacity-80">
          <bdi>{disc.subtitle}</bdi>
        </p>
      )}
      {disc.writeProtected && (
        <div>
          <GlassBadge tone="orange">{m.disc.writeProtected}</GlassBadge>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <GlassMeter
          label={m.disc.space}
          value={disc.capacityMeter.value}
          max={disc.capacityMeter.max}
          valueText={disc.capacityMeter.text}
        />
        <p className="text-sm">
          {m.disc.capacity(disc.capacity.used, disc.capacity.free, disc.capacity.total)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Action
          label={m.disc.rename}
          blocked={locked}
          describedBy={reasonId}
          onRun={() => {
            setDialog({ kind: 'rename-disc' });
          }}
        />
        {upload.addTracks}
        {refresh}
      </div>
      {notice}
      {player}
    </>
  );

  const tracks =
    disc.groups.length === 0 ? (
      <p className="text-sm opacity-80">{m.disc.blank}</p>
    ) : (
      <>
        <div
          role="toolbar"
          aria-label={m.tracks.actionsLabel}
          className="flex flex-wrap items-center gap-2"
        >
          <label className="flex items-center gap-2 text-sm">
            <GlassCheckbox
              ref={selectAll}
              checked={allState === 'all'}
              indeterminate={allState === 'some'}
              onChange={() => {
                setSelection(
                  allState === 'all'
                    ? new Set()
                    : new Set(Array.from({ length: raw.trackCount }, (_, i) => i)),
                );
              }}
            />
            <span aria-live="polite">{m.tracks.selected(selection.size)}</span>
          </label>
          {selection.size > 0 && (
            <GlassButton
              variant="ghost"
              size="sm"
              onClick={() => {
                // This button goes away with the selection.
                selectAll.current?.focus();
                setSelection(new Set());
              }}
            >
              {m.tracks.clearSelection}
            </GlassButton>
          )}
          <Action
            label={m.tracks.actions.rename}
            blocked={locked || single === undefined}
            describedBy={reasonId}
            onRun={() => {
              if (single !== undefined) setDialog({ kind: 'rename-track', index: single });
            }}
          />
          <Action
            label={m.tracks.actions.moveUp}
            blocked={locked || single === undefined || single === 0}
            describedBy={reasonId}
            onRun={() => {
              if (single !== undefined) move(single, single - 1);
            }}
          />
          <Action
            label={m.tracks.actions.moveDown}
            blocked={locked || single === undefined || single === raw.trackCount - 1}
            describedBy={reasonId}
            onRun={() => {
              if (single !== undefined) move(single, single + 1);
            }}
          />
          <Action
            label={m.tracks.actions.group}
            blocked={locked || grouping.kind !== 'plan'}
            describedBy={
              grouping.kind === 'invalid' && selection.size > 0 ? `${reasonId}-group` : reasonId
            }
            onRun={() => {
              setDialog({ kind: 'new-group', tracks: selected });
            }}
          />
          <Action
            label={m.tracks.actions.delete}
            blocked={locked || selection.size === 0}
            describedBy={reasonId}
            onRun={() => {
              setDialog({ kind: 'delete', tracks: selected });
            }}
          />
          <Action
            label={m.tracks.actions.record}
            blocked={recordReason !== null}
            describedBy={`${reasonId}-record`}
            onRun={() => {
              onRecord(recordingTracks(raw, selection));
            }}
          />
          <Action
            label={m.tracks.actions.identify}
            blocked={identifyReason !== null}
            describedBy={`${reasonId}-identify`}
            onRun={() => {
              onIdentify(recordingTracks(raw, selection));
            }}
          />
        </div>
        {recordReason !== null && (
          <p id={`${reasonId}-record`} className="sr-only">
            {recordReason}
          </p>
        )}
        {identifyReason !== null && (
          <p id={`${reasonId}-identify`} className="sr-only">
            {identifyReason}
          </p>
        )}
        <p id={reasonId} className="text-xs opacity-80">
          {blocker ?? m.tracks.hint}
        </p>
        {grouping.kind === 'invalid' && selection.size > 0 && (
          <p id={`${reasonId}-group`} className="sr-only">
            {groupBlocker(grouping.reason, m)}
          </p>
        )}
        <div
          className="min-h-0 flex-1 overflow-y-auto"
          // Scrollable regions must be reachable by keyboard.
          tabIndex={0}
          role="group"
          aria-label={m.tracks.listLabel}
        >
          <TrackTable
            disc={disc}
            selection={selection}
            locked={locked}
            reasonId={reasonId}
            onToggle={(index) => {
              setSelection((current) => toggleTrack(current, index));
            }}
            onMove={move}
            onRenameGroup={(track) => {
              setDialog({ kind: 'rename-group', track });
            }}
            onUngroup={(track) => {
              // The button goes away with the group; its first track stays.
              edit(ungroupPlan(raw, track), undefined, () => {
                setFocusRequest({ track });
              });
            }}
            playState={(track) => trackPlayState(deviceStatus, track)}
            playBlocked={playBlocker !== null}
            onPlay={play}
            trackMenu={(track) =>
              trackActions(
                track,
                {
                  trackCount: raw.trackCount,
                  editBlocker: blocker,
                  playBlocker,
                  playState: trackPlayState(deviceStatus, track),
                },
                m,
              )
            }
            onMenuOpen={(track) => {
              // The menu acts on the track it was opened on, so that track becomes the selection.
              if (!selection.has(track)) setSelection(new Set([track]));
            }}
            onTrackAction={runTrackAction}
          />
        </div>
      </>
    );

  return (
    <>
      <DiscAreas summary={summary} tracks={tracks} busy={busy} upload={upload} />
      {dialog?.kind === 'rename-disc' && (
        <TitleDialog
          disc={raw}
          target={{ kind: 'disc' }}
          heading={m.disc.rename}
          saveLabel={m.tracks.actions.rename}
          onClose={() => {
            setDialog(null);
          }}
          onSave={(form) => {
            edit(
              renameDiscPlan(form.halfWidth, form.fullWidthChanged ? form.fullWidth : undefined),
            );
          }}
        />
      )}
      {dialog?.kind === 'rename-track' && (
        <TitleDialog
          disc={raw}
          target={{ kind: 'track', index: dialog.index }}
          heading={m.titles.renameTrack(dialog.index + 1)}
          saveLabel={m.tracks.actions.rename}
          returnFocus={dialog.fromMenu === true ? () => trackRow(dialog.index) : undefined}
          onClose={() => {
            setDialog(null);
          }}
          onSave={(form) => {
            edit(
              renameTrackPlan(
                dialog.index,
                form.halfWidth,
                form.fullWidthChanged ? form.fullWidth : undefined,
              ),
            );
          }}
        />
      )}
      {dialog?.kind === 'new-group' && (
        <TitleDialog
          disc={raw}
          target={{ kind: 'new-group', tracks: dialog.tracks }}
          heading={m.titles.groupTracks(dialog.tracks.length)}
          saveLabel={m.tracks.actions.group}
          onClose={() => {
            setDialog(null);
          }}
          onSave={(form) => {
            const plan = groupTracksPlan(raw, dialog.tracks, form.halfWidth, form.fullWidth);
            if (plan.kind === 'plan') edit(plan, new Set());
          }}
        />
      )}
      {dialog?.kind === 'rename-group' && (
        <TitleDialog
          disc={raw}
          target={{ kind: 'group', track: dialog.track }}
          heading={m.tracks.renameGroup}
          saveLabel={m.tracks.actions.rename}
          onClose={() => {
            setDialog(null);
          }}
          onSave={(form) => {
            edit(
              renameGroupPlan(
                raw,
                dialog.track,
                form.halfWidth,
                form.fullWidthChanged ? form.fullWidth : undefined,
              ),
            );
          }}
        />
      )}
      {dialog?.kind === 'delete' && (
        <DeleteDialog
          count={dialog.tracks.length}
          returnFocus={
            dialog.fromMenu === true
              ? () =>
                  // A confirmed delete removes the row, so focus goes to the tracks region.
                  deleteConfirmed.current
                    ? document.getElementById(TRACKS_REGION_ID)
                    : trackRow(dialog.tracks[0] ?? 0)
              : undefined
          }
          onClose={() => {
            setDialog(null);
          }}
          onConfirm={() => {
            deleteConfirmed.current = true;
            edit(deleteTracksPlan(raw, dialog.tracks), new Set(), () => {
              // The toolbar goes away with the last track.
              if (dialog.tracks.length === raw.trackCount) setFocusRequest({ track: 0 });
            });
          }}
        />
      )}
    </>
  );
}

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
