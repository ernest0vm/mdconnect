import { GlassAlert } from '@mdconnect/ui/components/glassyui/glass-alert';
import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import { useEffect, useId, useRef } from 'react';

/**
 * Asks before something is sent to a service. It takes the focus when it appears, so nobody misses
 * it; whoever shows it gives the focus back to the control that asked.
 */
export function ConsentPrompt({
  title,
  body,
  agreeLabel,
  declineLabel,
  agreeBlocked = false,
  onAgree,
  onDecline,
}: {
  readonly title: string;
  readonly body: string;
  readonly agreeLabel: string;
  readonly declineLabel: string;
  readonly agreeBlocked?: boolean;
  readonly onAgree: () => void;
  readonly onDecline: () => void;
}) {
  const prompt = useRef<HTMLDivElement>(null);
  const bodyId = useId();
  useEffect(() => {
    prompt.current?.focus();
  }, []);
  return (
    <GlassAlert
      ref={prompt}
      tone="info"
      role="group"
      aria-label={title}
      aria-describedby={bodyId}
      tabIndex={-1}
      title={title}
    >
      <p id={bodyId}>{body}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <GlassButton
          type="button"
          variant="primary"
          size="sm"
          disabled={agreeBlocked}
          onClick={onAgree}
        >
          {agreeLabel}
        </GlassButton>
        <GlassButton type="button" variant="ghost" size="sm" onClick={onDecline}>
          {declineLabel}
        </GlassButton>
      </div>
    </GlassAlert>
  );
}
