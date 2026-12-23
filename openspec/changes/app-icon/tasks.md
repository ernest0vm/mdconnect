# Tasks

## 1. Icon

- [x] 1.1 Draw `icon.svg` and `icon-small.svg` in `apps/desktop/resources/icon`
- [x] 1.2 Add the `icons` script that draws the `.icns`, `.ico`, Linux PNGs and favicon from them
- [x] 1.3 Test that each OS has its icon configured and in every size ("App icon")

## 2. Use it

- [x] 2.1 Point `electron-builder.yml` at the icon files and set the window's icon on Linux
- [x] 2.2 Add the favicon to the web app ("Open the web app")
- [x] 2.3 Add the change to `CHANGELOG.md`

## 3. Verify

- [ ] 3.1 macOS: package the app and check the icon in the app bundle and the disk image
- [ ] 3.2 Windows: installer, Start menu, taskbar and title bar
- [ ] 3.3 Linux: Debian package and AppImage
