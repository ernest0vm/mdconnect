import { licenseName, sourceLink } from '@mdconnect/core';
import { useMessages } from './features/language/LanguageContext';

/** GPL-2.0 source offer: shown on every screen, linking to the commit this build came from. */
export function SourceFooter({ commit }: { readonly commit: string }) {
  const m = useMessages();
  return (
    <footer className="text-xs opacity-80">
      {m.shell.freeSoftware(licenseName)}{' '}
      <a className="underline" href={sourceLink(commit)} target="_blank" rel="noreferrer">
        {m.shell.sourceCode}
      </a>
    </footer>
  );
}
