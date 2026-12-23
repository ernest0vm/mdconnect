// Node runs this file as it is, from scripts/release.mjs, so it imports nothing and uses only
// syntax that Node can strip.

const REPOSITORY = 'https://github.com/ernest0vm/mdconnect';

/** The systems that installers are built on, named as GitHub's `RUNNER_OS`. */
export type ReleaseSystem = 'macOS' | 'Windows' | 'Linux';

/** The installers of a version, by the system that builds them. */
export function installers(version: string): Record<ReleaseSystem, readonly string[]> {
  const name = `mdconnect-${version}`;
  return {
    macOS: [`${name}-mac-arm64.dmg`, `${name}-mac-x64.dmg`],
    Windows: [`${name}-windows-x64.exe`],
    Linux: [`${name}-linux-x86_64.AppImage`, `${name}-linux-amd64.deb`],
  };
}

export interface Release {
  readonly tag: string;
  readonly version: string;
  /** The whole text of CHANGELOG.md. */
  readonly changelog: string;
}

/** The notes of a release. Throws when the tag, the app and the changelog do not agree. */
export function releaseNotes({ tag, version, changelog }: Release): string {
  if (tag !== `v${version}`) {
    throw new Error(`The tag ${tag} does not match the app, whose version is ${version}.`);
  }
  return `${downloads(tag, version)}\n\n${changesIn(version, changelog)}\n`;
}

/** What CHANGELOG.md says under the heading of a version. */
function changesIn(version: string, changelog: string): string {
  const lines = changelog.split(/\r?\n/u);
  const start = lines.findIndex((line) => line.startsWith(`## [${version}]`));
  const rest = start < 0 ? [] : lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  const section = end < 0 ? rest : rest.slice(0, end);
  if (!section.some((line) => line.startsWith('- '))) {
    throw new Error(`CHANGELOG.md lists no changes for ${version}.`);
  }
  return section.join('\n').trim();
}

function downloads(tag: string, version: string): string {
  const files = installers(version);
  const [appleSilicon, intel] = files.macOS;
  const [windows] = files.Windows;
  const [appImage, debian] = files.Linux;
  return `| Your computer | Download |
| --- | --- |
| Mac with Apple silicon | \`${String(appleSilicon)}\` |
| Mac with an Intel processor | \`${String(intel)}\` |
| Windows, 64-bit | \`${String(windows)}\` |
| Linux, 64-bit | \`${String(appImage)}\`, or \`${String(debian)}\` for Debian and Ubuntu |

The installers are unsigned, so macOS and Windows warn before opening them. The [setup guide](${REPOSITORY}/blob/${tag}/docs/platform-setup.md) says how to open the app and what Windows and Linux need to reach a MiniDisc device. \`SHA256SUMS.txt\` has the checksum of each file.`;
}
