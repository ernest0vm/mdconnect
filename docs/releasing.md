# Releasing the desktop app

Pushing a version tag builds the installers on GitHub and leaves them in a draft release (`.github/workflows/release.yml`). Nobody else sees the draft until you publish it. The web app does not take part: Vercel deploys `main`.

## Choosing the version

The maintainer decides when to release and with which number; nothing raises it automatically. The desktop and web apps share one version, which follows [Semantic Versioning](https://semver.org/):

| What changed since the last version | Example       |
| ----------------------------------- | ------------- |
| Only fixes                          | 0.1.0 → 0.1.1 |
| New features                        | 0.1.0 → 0.2.0 |
| The first version considered stable | 1.0.0         |

Between versions, pull requests add their changes to an `## [Unreleased]` section at the top of `CHANGELOG.md`. The app doesn't show that section.

## Steps

1. **Set the version** in a pull request: the same `version` in `apps/desktop/package.json` and `apps/web/package.json`, and in `CHANGELOG.md` rename `## [Unreleased]` to `## [x.y.z] - date`. That section becomes the release notes.
2. **Tag the merged commit**, using that version:

   ```bash
   git fetch origin main
   ```

   ```bash
   git tag v0.1.0 origin/main
   ```

   ```bash
   git push origin v0.1.0
   ```

3. **Wait for the Release workflow** in the repository's Actions tab. It ends with a draft in [Releases](https://github.com/ernest0vm/mdconnect/releases) that has five installers and `SHA256SUMS.txt`.
4. **Try the installers.** CI builds them but does not open them. Download each one with a browser, as a user would, and check that the app opens.
5. **Publish** the draft from its page.

## What stops a release

The workflow fails, and creates nothing, when:

- the tag is not `v` plus the version in `apps/desktop/package.json`;
- `CHANGELOG.md` has no changes listed for that version;
- the tagged commit is not in `main`;
- an installer of any system cannot be built.

To try again after a fix, delete the tag and create it on the new commit:

```bash
git push --delete origin v0.1.0
```

```bash
git tag --delete v0.1.0
```

If only the last job failed, delete the draft, if there is one, and run that job again from the Actions tab. Once a version is published, leave its tag and files as they are and release a new version instead.

## Trying the installers of a pull request

A pull request that changes the packaging builds the installers too, without a release. They are at the bottom of the run's page in the Actions tab, for 7 days, for anyone signed in to GitHub.

## Limits

- The installers are unsigned, so macOS and Windows warn before opening them. [platform-setup.md](platform-setup.md) says how to continue.
- The app does not update itself.
- There are no builds for Windows or Linux on ARM.
