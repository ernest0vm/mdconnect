import type { Messages } from '../language/messages/en';
import type {
  RecognitionPreferences,
  RecognitionService,
} from '../recognition/recognition-preferences';
import type { UploadPreferences } from '../upload/upload-preferences';
import { ONLINE_ENCODER_HOST } from '../upload/upload-view';

export interface ConsentStatus {
  readonly text: string;
  readonly canWithdraw: boolean;
}

/** Whether audio may be sent to the online encoder, and whether there is a consent to withdraw. */
export function consentStatus(preferences: UploadPreferences, m: Messages): ConsentStatus {
  const { encoderAgreed, encoderNotAgreed } = m.settings;
  return preferences.onlineConsent
    ? { text: encoderAgreed(ONLINE_ENCODER_HOST), canWithdraw: true }
    : { text: encoderNotAgreed(ONLINE_ENCODER_HOST), canWithdraw: false };
}

/** Whether data may be sent to a recognition service, and whether there is a consent to withdraw. */
export function recognitionConsentStatus(
  preferences: RecognitionPreferences,
  service: RecognitionService,
  m: Messages,
): ConsentStatus {
  return preferences.consent[service]
    ? { text: m.settings.recognitionAgreed[service], canWithdraw: true }
    : { text: m.settings.recognitionNotAgreed[service], canWithdraw: false };
}

/** What to say about changes the browser refused to store, or null when everything was stored. */
export function saveFailedText(
  saved: { readonly uploads: boolean; readonly recognition: boolean },
  m: Messages,
): string | null {
  if (!saved.uploads) return m.settings.notSaved;
  if (!saved.recognition) return m.settings.recognitionNotSaved;
  return null;
}
