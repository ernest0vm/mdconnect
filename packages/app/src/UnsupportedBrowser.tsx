import { sourceRepositoryUrl } from '@mdconnect/core';
import { GlassPanel } from '@mdconnect/ui/components/glassyui/glass-panel';

import { AppearanceRoot } from './AppearanceBridge';
import { RecognitionPreferencesProvider } from './features/recognition/RecognitionPreferencesContext';
import { UploadPreferencesProvider } from './features/upload/UploadPreferencesContext';
import { PageShell } from './PageShell';
import { useMessages } from './features/language/LanguageContext';
import { LanguageProvider } from './features/language/LanguageProvider';
import { rich } from './features/language/rich';

const SUPPORTED_BROWSERS = ['Google Chrome', 'Microsoft Edge', 'Opera'];

/**
 * Shown instead of the app when WebUSB is unavailable (Firefox, Safari, or an insecure context).
 * It never touches `navigator.usb`.
 */
export function UnsupportedBrowser({
  commit,
  languages,
}: {
  readonly commit: string;
  /** The languages the browser prefers, most preferred first. */
  readonly languages: readonly string[];
}) {
  return (
    <LanguageProvider preferred={languages}>
      <AppearanceRoot>
        <UploadPreferencesProvider>
          <RecognitionPreferencesProvider>
            <PageShell commit={commit}>
              <Explanation />
            </PageShell>
          </RecognitionPreferencesProvider>
        </UploadPreferencesProvider>
      </AppearanceRoot>
    </LanguageProvider>
  );
}

function Explanation() {
  const m = useMessages().unsupported;
  return (
    <GlassPanel className="flex flex-col gap-4 p-6">
      <h1 className="text-xl font-semibold">{m.title}</h1>
      <p className="text-sm opacity-80">{m.explanation}</p>
      <ul className="list-inside list-disc text-sm">
        {[...SUPPORTED_BROWSERS, m.otherBrowsers].map((browser) => (
          <li key={browser}>{browser}</li>
        ))}
      </ul>
      <p className="text-sm">
        {rich(m.desktopApp, {
          link: (text) => (
            <a
              key="link"
              className="underline"
              href={`${sourceRepositoryUrl}#download`}
              target="_blank"
              rel="noreferrer"
            >
              {text}
            </a>
          ),
        })}
      </p>
    </GlassPanel>
  );
}
