import type { ReactNode } from 'react';

const TAGGED = /<(\w+)>(.*?)<\/\1>/gsu;

/**
 * A message with parts that need markup, such as a link: `Or use the <link>desktop app</link>.`
 * Each language puts the tags where its sentence needs them, and `render` says what they become.
 */
export function rich(
  message: string,
  render: Readonly<Record<string, (text: string) => ReactNode>>,
): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of message.matchAll(TAGGED)) {
    const [whole, tag = '', text = ''] = match;
    if (match.index > end) parts.push(message.slice(end, match.index));
    parts.push(render[tag]?.(text) ?? text);
    end = match.index + whole.length;
  }
  if (end < message.length) parts.push(message.slice(end));
  return parts;
}
