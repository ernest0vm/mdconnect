import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import type { Ref } from 'react';

/** A button that stays focusable while unavailable, so keyboard focus is not lost mid-edit. */
export function Action({
  ref,
  label,
  blocked,
  describedBy,
  onRun,
}: {
  ref?: Ref<HTMLButtonElement>;
  label: string;
  blocked: boolean;
  describedBy?: string | undefined;
  onRun: () => void;
}) {
  return (
    <GlassButton
      ref={ref}
      variant="soft"
      size="sm"
      aria-disabled={blocked}
      aria-describedby={blocked ? describedBy : undefined}
      onClick={() => {
        if (!blocked) onRun();
      }}
    >
      {label}
    </GlassButton>
  );
}
