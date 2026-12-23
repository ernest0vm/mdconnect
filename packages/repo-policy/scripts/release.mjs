// What .github/workflows/release.yml needs to know about the version being released:
//   node packages/repo-policy/scripts/release.mjs notes [tag]
//     prints the release notes, or fails when the tag, the app and CHANGELOG.md do not agree
//   node packages/repo-policy/scripts/release.mjs installers <macOS|Windows|Linux>
//     prints the names of the installers that the system must produce, one per line
import { readFileSync } from 'node:fs';

import { installers, releaseNotes } from '../src/release.ts';

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8');

const { version } = JSON.parse(read('apps/desktop/package.json'));
const [command, argument] = process.argv.slice(2);

if (command === 'notes') {
  const tag = argument || `v${version}`;
  process.stdout.write(releaseNotes({ tag, version, changelog: read('CHANGELOG.md') }));
} else if (command === 'installers' && Object.hasOwn(installers(version), argument ?? '')) {
  process.stdout.write(`${installers(version)[argument].join('\n')}\n`);
} else {
  console.error('Usage: release.mjs notes [tag] | installers <macOS|Windows|Linux>');
  process.exitCode = 1;
}
