import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import { useId } from 'react';

import { useMessages } from '../language/LanguageContext';
import type { Encoder, RecordingMode } from './convert-track';
import type { TitleSource } from './title-source';
import type { UploadPreferences } from './upload-preferences';
import { ENCODERS, modeLabel, ONLINE_ENCODER_HOST } from './upload-view';

const radioClass =
  'size-4 shrink-0 cursor-pointer accent-indigo-600 dark:accent-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600';

function RadioRow<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  readonly legend: string;
  readonly name: string;
  readonly options: readonly { readonly value: T; readonly label: string }[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={name}
              className={radioClass}
              checked={value === option.value}
              onChange={() => {
                onChange(option.value);
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Asks how to record the files: the mode, the encoder, where the titles come from and the volume. */
export function ConvertOptions({
  modes,
  chosen,
  offersEncoder,
  onMode,
  onEncoder,
  onTitleSource,
  onFullWidth,
  onReplayGain,
}: {
  readonly modes: readonly RecordingMode[];
  readonly chosen: UploadPreferences;
  /** Only the long-play modes have a choice of encoder. */
  readonly offersEncoder: boolean;
  readonly onMode: (mode: RecordingMode) => void;
  readonly onEncoder: (encoder: Encoder) => void;
  readonly onTitleSource: (source: TitleSource) => void;
  readonly onFullWidth: (fullWidth: boolean) => void;
  readonly onReplayGain: (replayGain: boolean) => void;
}) {
  const m = useMessages();
  const id = useId();
  const { mode, encoder, titleSource, fullWidth, replayGain } = chosen;
  return (
    <>
      <RadioRow
        legend={m.upload.recordingMode}
        name={`${id}-mode`}
        value={mode}
        options={modes.map((value) => ({ value, label: modeLabel(value, m) }))}
        onChange={onMode}
      />
      {offersEncoder && (
        <div className="flex flex-col gap-1.5">
          <RadioRow
            legend={m.upload.lpEncoder}
            name={`${id}-encoder`}
            value={encoder}
            options={ENCODERS.map((value) => ({ value, label: m.upload.encoders[value] }))}
            onChange={onEncoder}
          />
          <p className="text-xs opacity-80">
            {encoder === 'built-in'
              ? m.upload.builtInHint
              : m.upload.onlineHint(ONLINE_ENCODER_HOST)}
          </p>
        </div>
      )}
      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-source`} className="text-sm font-semibold">
          {m.upload.titlesFrom}
        </label>
        <select
          id={`${id}-source`}
          className="rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm"
          value={titleSource}
          onChange={(event) => {
            onTitleSource(event.target.value as TitleSource);
          }}
        >
          {Object.entries(m.upload.titleSources).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <label className="flex items-center gap-2 text-sm">
          <GlassCheckbox
            checked={fullWidth}
            onChange={() => {
              onFullWidth(!fullWidth);
            }}
          />
          {m.upload.fullWidthTitles}
        </label>
        <label className="flex items-center gap-2 text-sm">
          <GlassCheckbox
            checked={replayGain}
            onChange={() => {
              onReplayGain(!replayGain);
            }}
          />
          {m.upload.replayGain}
        </label>
      </div>
    </>
  );
}
