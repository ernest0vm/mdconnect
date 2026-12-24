import { FRAMES_PER_SECOND, type DeviceStatus, type Disc } from '@mdconnect/netmd';
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';

import { useMessages } from '../language/LanguageContext';
import { DiscAreas, TRACKS_REGION_ID } from './DiscAreas';
import type { PlaybackCommand } from './disc-reader';
import { DiscSummary } from './DiscSummary';
import type { DiscView } from './disc-view';
import { moveTrackPlan, ungroupPlan, type EditPlan } from './edit-plan';
import { EditDialog, type EditQuestion, type RunEdit } from './EditDialog';
import { editBlocker, toggleTrack, type Selection } from './editing';
import { trackPlayState } from './player-view';
import { trackActions, trackAfterAction, type TrackAction } from './track-menu';
import { TrackTable, trackRow } from './TrackTable';
import { TrackToolbar } from './TrackToolbar';
import { recordBlocker } from '../recording/record-view';
import { identifyBlocker } from '../recognition/identify-view';
import type { DeckBusy } from './deck-busy';
import type { RecordingTrack } from '../recording/session';
import type { UploadFlow } from '../upload/useUploadFlow';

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
export function DiscEditor({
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
  const [question, setQuestion] = useState<EditQuestion | null>(null);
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
  /** The track count last shown, to tell when rows went away. */
  const shownTracks = useRef(raw.trackCount);
  useEffect(() => {
    const fewer = raw.trackCount < shownTracks.current;
    shownTracks.current = raw.trackCount;
    // The control that had the focus went away with its row, or with the toolbar of a disc that is
    // now blank. A focus that is anywhere else stays there.
    if (fewer && document.activeElement === document.body) {
      document.getElementById(TRACKS_REGION_ID)?.focus();
    }
  }, [raw.trackCount]);
  const reasonId = useId();
  const blocker = editBlocker({ writeProtected: raw.writeProtected, busy, deckBusy }, m);
  const locked = blocker !== null;
  // Tracks that no longer exist after the disc is read again drop out of the selection.
  const selection = useMemo<Selection>(
    () => new Set([...chosen].filter((index) => index < raw.trackCount)),
    [chosen, raw.trackCount],
  );
  const deckUse = { selected: selection.size, busy, playBlocker, deckBusy };

  /**
   * Runs a plan, closes any dialog and, once the device saved the change, moves the selection. A
   * refused change leaves the selection on the tracks the user chose. A selection the user changed
   * while the change was saving is cleared once it is saved: its track numbers were picked on the
   * old order and may now name other tracks.
   */
  const edit: RunEdit = (plan, selectAfter, afterSave) => {
    setQuestion(null);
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
        setQuestion({ kind: 'rename-track', index: track, fromMenu: true });
        return;
      case 'delete':
        setQuestion({ kind: 'delete', tracks: [track], fromMenu: true });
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
    <DiscSummary
      disc={disc}
      locked={locked}
      reasonId={reasonId}
      onRename={() => {
        setQuestion({ kind: 'rename-disc' });
      }}
      addTracks={upload.addTracks}
      refresh={refresh}
      notice={notice}
      player={player}
    />
  );

  const tracks =
    disc.groups.length === 0 ? (
      <>
        <p className="text-sm opacity-80">{m.disc.blank}</p>
        {/* The toolbar shows it on a disc with tracks. */}
        {blocker !== null && (
          <p id={reasonId} className="text-xs opacity-80">
            {blocker}
          </p>
        )}
      </>
    ) : (
      <>
        <TrackToolbar
          raw={raw}
          selection={selection}
          blocker={blocker}
          recordReason={recordBlocker(deckUse, m)}
          identifyReason={identifyBlocker(deckUse, m)}
          reasonId={reasonId}
          onSelect={setSelection}
          onRename={(index) => {
            setQuestion({ kind: 'rename-track', index });
          }}
          onMove={move}
          onGroup={(selected) => {
            setQuestion({ kind: 'new-group', tracks: selected });
          }}
          onDelete={(selected) => {
            setQuestion({ kind: 'delete', tracks: selected });
          }}
          onRecord={() => {
            onRecord(recordingTracks(raw, selection));
          }}
          onIdentify={() => {
            onIdentify(recordingTracks(raw, selection));
          }}
        />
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
              setQuestion({ kind: 'rename-group', track });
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
      {question !== null && (
        <EditDialog
          question={question}
          raw={raw}
          onEdit={edit}
          onClose={() => {
            setQuestion(null);
          }}
        />
      )}
    </>
  );
}
