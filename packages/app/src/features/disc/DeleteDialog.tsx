import { GlassButton } from '@mdconnect/ui/components/glassyui/glass-button';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';

import { useMessages } from '../language/LanguageContext';

/** Asks before erasing tracks: erased audio cannot be recovered. */
export function DeleteDialog({
  count,
  onConfirm,
  onClose,
  returnFocus,
}: {
  readonly count: number;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes, for a dialog opened from a menu. */
  readonly returnFocus?: (() => HTMLElement | null) | undefined;
}) {
  const m = useMessages();
  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent
        closeLabel={m.common.cancel}
        returnFocus={returnFocus}
        role="alertdialog"
        onOpenAutoFocus={(event) => {
          // Start on Cancel, so Enter does not erase anything by accident.
          const cancel = (event.currentTarget as HTMLElement | null)?.querySelector<HTMLElement>(
            '[data-cancel]',
          );
          if (cancel) {
            event.preventDefault();
            cancel.focus();
          }
        }}
      >
        <GlassDialogTitle className="text-lg font-semibold">
          {m.erase.deleteTitle(count)}
        </GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm">
          {m.erase.deleteWarning(count)}
        </GlassDialogDescription>
        <div className="mt-4 flex justify-end gap-2">
          <GlassButton data-cancel type="button" variant="ghost" size="sm" onClick={onClose}>
            {m.common.cancel}
          </GlassButton>
          <GlassButton type="button" variant="primary" size="sm" onClick={onConfirm}>
            {m.erase.deleteConfirm(count)}
          </GlassButton>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
