# App icon proposals

Three icons were drawn for mdconnect in December 2026. The cartridge was chosen; the other two are kept here in case they are useful later. No build uses the files in this folder.

| Cartridge (in use)                                                                 | Disc and letters                                               | Monogram                                      |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------- |
| <img src="../../apps/desktop/resources/icon/icon.svg" width="200" alt="Cartridge"> | <img src="disc-and-letters.svg" width="200" alt="Disc and MD"> | <img src="monogram.svg" width="200" alt="MD"> |

- **Cartridge:** a MiniDisc with its shutter. It says what the app is for without letters. Its source is in [`apps/desktop/resources/icon`](../../apps/desktop/resources/icon/README.md).
- **Disc and letters:** the most explicit one, but "MD" can't be read at 16 pixels.
- **Monogram:** the closest to the logo in the app's header.

The M and D in the last two come from Sony's NetMD logo. Consider that before using either as the icon of a published app.

To use one, copy it over `icon.svg`, draw a version for 32 pixels and less in `icon-small.svg`, and run `yarn workspace @mdconnect/desktop icons`.
