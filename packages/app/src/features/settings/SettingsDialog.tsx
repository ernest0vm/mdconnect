import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { GlassCheckbox } from '@mdconnect/ui/components/glassyui/glass-checkbox';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@mdconnect/ui/components/glassyui/glass-dialog';
import { useId, useRef, type ReactNode } from 'react';

import { AppearanceSection } from '../appearance/AppearanceSection';
import {
  CORRECTIONS_URL,
  languageOptions,
  languageProblem,
  offersCorrections,
} from '../language/language-view';
import type { LanguageChoice } from '../language/language-store';
import { useLanguageSettings, useMessages } from '../language/LanguageContext';
import { rich } from '../language/rich';
import type { Encoder, RecordingMode } from '../upload/convert-track';
import type { TitleSource } from '../upload/title-source';
import { withdrawConsent } from '../upload/upload-preferences';
import { useUploadPreferences } from '../upload/UploadPreferencesContext';
import { ENCODERS, modeLabel, RECORDING_MODES } from '../upload/upload-view';
import {
  RECOGNITION_SERVICES,
  SERVICE_NAMES,
  withdrawRecognitionConsent,
} from '../recognition/recognition-preferences';
import { useRecognitionPreferences } from '../recognition/RecognitionPreferencesContext';
import { consentStatus, recognitionConsentStatus, saveFailedText } from './settings-view';

const selectClass =
  'rounded-lg border border-[var(--lg-border)] bg-[var(--lg-control-surface)] px-2 py-1.5 text-sm';

function Section({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h3 id={id} className="text-base font-semibold">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** A labelled native select, so the keyboard and screen readers work as everywhere else. */
function Select<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  readonly label: string;
  readonly hint?: string;
  readonly value: T;
  readonly options: readonly {
    readonly value: T;
    readonly label: string;
    /** The language of the label, when it is not the one of the app. */
    readonly lang?: string;
  }[];
  readonly onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        className={selectClass}
        value={value}
        aria-describedby={hint === undefined ? undefined : `${id}-hint`}
        onChange={(event) => {
          onChange(event.target.value as T);
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} lang={option.lang}>
            {option.label}
          </option>
        ))}
      </select>
      {hint !== undefined && (
        <p id={`${id}-hint`} className="text-xs opacity-80">
          {hint}
        </p>
      )}
    </div>
  );
}

/** The app's language: follow the system or pick one, with what to know about the translation. */
function LanguageSection() {
  const m = useMessages();
  const { state, choose, retry } = useLanguageSettings();
  const problem = languageProblem(state.failed, m);
  return (
    <Section title={m.settings.sections.language}>
      <Select<LanguageChoice>
        label={m.settings.language.label}
        value={state.choice}
        options={languageOptions(state.systemLanguage, m)}
        onChange={choose}
      />
      {problem !== null && (
        <div role="alert" className="flex flex-col items-start gap-2 text-sm">
          <p className="font-semibold text-red-800 dark:text-red-200">{problem}</p>
          <GlassButton type="button" variant="soft" size="sm" onClick={retry}>
            {m.common.tryAgain}
          </GlassButton>
        </div>
      )}
      {offersCorrections(state.language) && (
        <p className="text-xs opacity-80">
          {rich(m.settings.language.unreviewed, {
            link: (text) => (
              <a
                key="link"
                className="underline"
                href={CORRECTIONS_URL}
                target="_blank"
                rel="noreferrer"
              >
                {text}
              </a>
            ),
          })}
        </p>
      )}
    </Section>
  );
}

function TitlesSection() {
  const m = useMessages();
  const { preferences, setPreferences } = useUploadPreferences();
  const hint = useId();
  return (
    <Section title={m.settings.sections.titles}>
      <div className="flex flex-col gap-1">
        <label className="flex items-center gap-2 text-sm">
          <GlassCheckbox
            checked={preferences.fullWidth}
            aria-describedby={hint}
            onChange={() => {
              setPreferences({ ...preferences, fullWidth: !preferences.fullWidth });
            }}
          />
          {m.upload.fullWidthTitles}
        </label>
        <p id={hint} className="text-xs opacity-80">
          {m.settings.fullWidthHint}
        </p>
      </div>
    </Section>
  );
}

function UploadsSection() {
  const m = useMessages();
  const { preferences, setPreferences } = useUploadPreferences();
  const consent = consentStatus(preferences, m);
  const consentText = useRef<HTMLParagraphElement>(null);
  return (
    <Section title={m.settings.sections.uploads}>
      <p className="text-sm opacity-80">{m.settings.uploadsHint}</p>
      <Select<RecordingMode>
        label={m.upload.recordingMode}
        hint={m.settings.modeHint}
        value={preferences.mode}
        options={RECORDING_MODES.map((value) => ({ value, label: modeLabel(value, m) }))}
        onChange={(mode) => {
          setPreferences({ ...preferences, mode });
        }}
      />
      <Select<TitleSource>
        label={m.upload.titlesFrom}
        value={preferences.titleSource}
        options={Object.entries(m.upload.titleSources).map(([value, label]) => ({
          value: value as TitleSource,
          label,
        }))}
        onChange={(titleSource) => {
          setPreferences({ ...preferences, titleSource });
        }}
      />
      <Select<Encoder>
        label={m.upload.lpEncoder}
        value={preferences.encoder}
        options={ENCODERS.map((value) => ({ value, label: m.upload.encoders[value] }))}
        onChange={(encoder) => {
          setPreferences({ ...preferences, encoder });
        }}
      />
      <label className="flex items-center gap-2 text-sm">
        <GlassCheckbox
          checked={preferences.replayGain}
          onChange={() => {
            setPreferences({ ...preferences, replayGain: !preferences.replayGain });
          }}
        />
        {m.upload.replayGain}
      </label>
      <div className="flex flex-col items-start gap-2">
        <p className="text-sm font-semibold">{m.settings.onlineEncoder}</p>
        <p ref={consentText} tabIndex={-1} className="text-sm outline-none" aria-live="polite">
          {consent.text}
        </p>
        {consent.canWithdraw && (
          <GlassButton
            type="button"
            variant="soft"
            size="sm"
            onClick={() => {
              setPreferences(withdrawConsent(preferences));
              // The button goes away with the consent; keep focus in the dialog, on the new status.
              consentText.current?.focus();
            }}
          >
            {m.settings.withdraw}
          </GlassButton>
        )}
      </div>
    </Section>
  );
}

/** The consent given to each recognition service, each with its own withdraw action. */
function RecognitionSection() {
  const m = useMessages();
  const { preferences, setPreferences } = useRecognitionPreferences();
  const status = useRef<HTMLDivElement>(null);
  return (
    <Section title={m.settings.sections.recognition}>
      <p className="text-sm opacity-80">{m.settings.recognitionHint}</p>
      <div ref={status} tabIndex={-1} className="flex flex-col items-start gap-2 outline-none">
        {RECOGNITION_SERVICES.map((service) => {
          const consent = recognitionConsentStatus(preferences, service, m);
          return (
            <div key={service} className="flex flex-col items-start gap-1">
              <p className="text-sm" aria-live="polite">
                {consent.text}
              </p>
              {consent.canWithdraw && (
                <GlassButton
                  type="button"
                  variant="soft"
                  size="sm"
                  aria-label={m.settings.withdrawFrom(SERVICE_NAMES[service])}
                  onClick={() => {
                    setPreferences(withdrawRecognitionConsent(preferences, service));
                    // The button goes away with the consent; keep focus in the section.
                    status.current?.focus();
                  }}
                >
                  {m.settings.withdraw}
                </GlassButton>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/** The header's Settings control: its sections, applied as they change. */
export function SettingsDialog({
  variant = 'ghost',
}: {
  /** `soft` beside the header's other buttons; `ghost` beside the footer. */
  readonly variant?: 'ghost' | 'soft';
} = {}) {
  const m = useMessages();
  const { saved: uploadsSaved } = useUploadPreferences();
  const { saved: recognitionSaved } = useRecognitionPreferences();
  const saveProblem = saveFailedText({ uploads: uploadsSaved, recognition: recognitionSaved }, m);
  return (
    <GlassDialog>
      {/* The trigger is where Radix returns focus when the dialog closes. */}
      <GlassDialogTrigger asChild>
        <GlassButton variant={variant} size="sm">
          {m.common.settings}
        </GlassButton>
      </GlassDialogTrigger>
      <GlassDialogContent closeLabel={m.common.close}>
        <GlassDialogTitle className="text-lg font-semibold">{m.common.settings}</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.settings.description}
        </GlassDialogDescription>
        {saveProblem !== null && (
          <p role="alert" className="mt-3 text-sm font-semibold text-red-800 dark:text-red-200">
            {saveProblem}
          </p>
        )}
        {/* Only the sections scroll, so the title and the close button stay in view. */}
        <div className="mt-4 -me-2 flex max-h-[calc(100dvh-12rem)] flex-col gap-6 overflow-y-auto pe-2">
          <LanguageSection />
          <Section title={m.settings.sections.appearance}>
            <AppearanceSection />
          </Section>
          <TitlesSection />
          <UploadsSection />
          <RecognitionSection />
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
