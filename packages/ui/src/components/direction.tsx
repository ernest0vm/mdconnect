import { DirectionProvider as RadixDirectionProvider } from '@radix-ui/react-direction';
import type { ReactNode } from 'react';

/**
 * Tells the menus the reading direction, which Radix does not take from the page: the arrow keys
 * and the side a menu opens on follow it.
 */
export function DirectionProvider({
  dir,
  children,
}: {
  readonly dir: 'ltr' | 'rtl';
  readonly children: ReactNode;
}) {
  return <RadixDirectionProvider dir={dir}>{children}</RadixDirectionProvider>;
}
