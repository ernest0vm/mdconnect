import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { useRef, useState } from 'react';

import { useMessages } from '../language/LanguageContext';
import { AudioInputField } from './AudioInputField';
import type { LiveCapture } from './capture-source';
import { longTrackWarning } from './record-view';
import type { RecordingTrack } from './session';
import { useLiveInput } from './useLiveInput';

/**
 * Explains the cabling, lets the user pick the audio input and watch its level, and hands the
 * open capture to the recording when the user starts it.
 */
export function RecordSetupDialog({
  tracks,
  onStart,
  onClose,
  returnFocus,
}: {
  readonly tracks: readonly RecordingTrack[];
  /** Called with the open capture; it then belongs to the recording. */
  readonly onStart: (capture: LiveCapture) => Promise<boolean>;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes: the control that opened it. */
  readonly returnFocus?: () => HTMLElement | null;
}) {
  const m = useMessages();
  const live = useLiveInput();
  const [starting, setStarting] = useState(false);
  /** The same for the closing dialog, which can go before it renders with the new state. */
  const handingOver = useRef(false);
  const { capture } = live;

  const warning = longTrackWarning(tracks, m);
  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open && !starting) onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={m.common.cancel}
        className="max-w-xl"
        returnFocus={returnFocus}
        onCloseAutoFocus={(event) => {
          // The recording's own dialog takes the focus.
          if (handingOver.current) event.preventDefault();
        }}
      >
        <GlassDialogTitle className="text-lg font-semibold">
          {m.recording.title(tracks.length)}
        </GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.recording.description}
        </GlassDialogDescription>
        <ol className="mt-4 flex list-decimal flex-col gap-1 ps-5 text-sm">
          <li>{m.recording.stepConnect}</li>
          <li>{m.recording.stepChoose}</li>
          <li>{m.recording.stepLevel}</li>
        </ol>
        <div className="mt-4 flex flex-col gap-3">
          {/* Changing the input during a start would open a capture nobody closes. */}
          <AudioInputField live={live} locked={starting} />
          {warning !== null && <p className="text-sm">{warning}</p>}
          <div className="flex justify-end gap-2">
            <GlassButton
              type="button"
              variant="ghost"
              size="sm"
              disabled={starting}
              onClick={onClose}
            >
              {m.common.cancel}
            </GlassButton>
            <GlassButton
              type="button"
              variant="primary"
              size="sm"
              aria-disabled={capture === null || starting}
              onClick={() => {
                if (capture === null || starting) return;
                handingOver.current = true;
                setStarting(true);
                live.handOver();
                const keepSetup = () => {
                  live.takeBack();
                  handingOver.current = false;
                  setStarting(false);
                };
                onStart(capture).then(
                  (started) => {
                    // A cancelled folder picker leaves the setup open with the input still live.
                    if (!started) keepSetup();
                  },
                  (error: unknown) => {
                    console.error('mdconnect: the recording could not start', error);
                    keepSetup();
                    live.report('folder');
                  },
                );
              }}
            >
              {m.recording.start}
            </GlassButton>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
