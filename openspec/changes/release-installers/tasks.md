# Tasks

## 1. Version guard, notes and installer list

- [x] 1.1 Test and write the version guard ("Tag that is not the app's version", "Version without changes listed")
- [x] 1.2 Test and write the release notes ("Read the notes")
- [x] 1.3 Test and write the list of installers for each system ("Tell the files apart") and set the names in `electron-builder.yml`
- [x] 1.4 Add the script that the workflow runs

## 2. Workflow

- [x] 2.1 Test the workflows' rules: pinned actions, and write access only in the publishing job, which only runs for tags ("Pull request from a fork")
- [x] 2.2 Add `release.yml` with the `prepare`, `build` and `publish` jobs ("Version tag", "One system fails", "Commit outside main")

## 3. Docs

- [x] 3.1 Update the README's Download section and `docs/platform-setup.md`
- [x] 3.2 Add `docs/releasing.md`, and point to it from `CLAUDE.md`
- [x] 3.3 Add the change to `CHANGELOG.md`

## 4. Verify

- [x] 4.1 The pull request builds every installer on the three systems ("Packaging change")
- [ ] 4.2 macOS: open the app from both images built by CI
- [ ] 4.3 Windows: install the `.exe` built by CI, open the app and uninstall it
- [ ] 4.4 Linux: open the AppImage and install the `.deb` built by CI
- [ ] 4.5 With the first version tag, check that the draft has the five installers, the checksums and the notes, then download one in a browser and follow the steps to open it
