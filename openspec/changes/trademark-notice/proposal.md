# Trademark notice

## Why

mdconnect works with Sony devices and uses the names MiniDisc, NetMD and Hi-MD. Nothing says that it is an independent project, so someone could take it for a Sony product.

## What Changes

- About says that mdconnect is an independent open source project, not affiliated with, endorsed or sponsored by Sony Corporation, and that MiniDisc, NetMD and Hi-MD are trademarks of Sony. It is shown in the app's language.
- The README says the same.

Out of scope: a notice on the main screen or in the installers.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `app-menu`: About also shows the notice.

## Impact

- `packages/app`: one paragraph in the About dialog and one message in the fourteen catalogs. It is plain text in a dialog that is already accessible: same size and contrast as the paragraphs around it.
- Browser tests (`packages/e2e`): the About test also looks for the notice and checks the dialog with it.
- `README.md` and `CHANGELOG.md`. No new dependency.
