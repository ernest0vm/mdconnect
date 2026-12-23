import { licenseName, sourceLink } from '@mdconnect/core';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@mdconnect/ui/components/glassyui/glass-dialog';

import { useMessages } from '../language/LanguageContext';
import { rich } from '../language/rich';
import { buildLabel } from './about-view';

/** Draws a part of a sentence as a link to `href`. */
const linkTo = (href: string) => (text: string) => (
  <a key={href} className="underline" href={href} target="_blank" rel="noreferrer">
    {text}
  </a>
);

/** Credits and license: mdconnect is a port of webminidisc and uses a port of netmd-js. */
export function AboutDialog({
  version,
  commit,
  onClose,
  returnFocus,
}: {
  readonly version: string;
  readonly commit: string;
  readonly onClose: () => void;
  /** Where focus goes when the dialog closes. */
  readonly returnFocus?: () => HTMLElement | null;
}) {
  const m = useMessages();
  return (
    <GlassDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent closeLabel={m.common.close} returnFocus={returnFocus}>
        <GlassDialogTitle className="text-lg font-semibold">{m.about.title}</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-sm opacity-80">
          {m.about.description}
        </GlassDialogDescription>
        <div className="mt-4 flex flex-col gap-3 text-sm">
          <p>
            {m.about.version(version)}
            <span className="ms-2 font-mono opacity-80">{buildLabel(commit, m)}</span>
          </p>
          <p>
            {m.shell.freeSoftware(licenseName)}{' '}
            <a className="underline" href={sourceLink(commit)} target="_blank" rel="noreferrer">
              {m.shell.sourceCode}
            </a>
          </p>
          <p>
            {rich(m.about.credits, {
              webminidisc: linkTo('https://github.com/asivery/webminidisc'),
              netmd: linkTo('https://github.com/cybercase/netmd-js'),
            })}
          </p>
          <p>{m.about.independent}</p>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
