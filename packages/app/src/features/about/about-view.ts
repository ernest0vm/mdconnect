import type { Messages } from '../language/messages/en';

/** The build line in About: the short commit, or a note that this is a development build. */
export function buildLabel(commit: string, m: Messages): string {
  return commit === '' ? m.about.developmentBuild : m.about.build(commit.slice(0, 12));
}
