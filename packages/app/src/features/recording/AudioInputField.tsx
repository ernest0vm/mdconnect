import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassMeter } from '@mdconnect/ui/components/glassyui/glass-meter';
import { useId } from 'react';

import { percentText } from '../../percent';
import { useMessages } from '../language/LanguageContext';
import type { LiveInput } from './useLiveInput';

/** The audio input list, its level meter, and why it cannot be used, with Try again. */
export function AudioInputField({
  live,
  locked,
}: {
  readonly live: LiveInput;
  /** True while the capture is in use, when changing the input would pull it away. */
  readonly locked: boolean;
}) {
  const { common, recording: m } = useMessages();
  const selectId = useId();
  const { inputs, inputId, level, problem } = live;
  return (
    <>
      <div className="flex flex-col gap-1">
        <label htmlFor={selectId} className="text-sm font-semibold">
          {m.input}
        </label>
        <select
          id={selectId}
          className="rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm"
          value={inputId ?? ''}
          disabled={inputs === null || inputs.length === 0 || locked}
          onChange={(event) => {
            live.choose(event.target.value);
          }}
        >
          {inputs === null && <option value="">{m.lookingForInputs}</option>}
          {inputs?.length === 0 && <option value="">{m.noInput}</option>}
          {(inputs ?? []).map((input) => (
            <option key={input.deviceId} value={input.deviceId} dir="auto">
              {input.label || m.input}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm">{m.level}</p>
        <GlassMeter label={m.level} value={level} max={1} valueText={percentText(level)} />
      </div>
      {problem !== null && (
        <GlassAlert tone="warning" title={m.problemTitle}>
          <p>{m.problems[problem]}</p>
          <GlassButton
            type="button"
            variant="ghost"
            size="sm"
            className="mt-2"
            disabled={locked}
            onClick={() => {
              live.retry();
            }}
          >
            {common.tryAgain}
          </GlassButton>
        </GlassAlert>
      )}
    </>
  );
}
