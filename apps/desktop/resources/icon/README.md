# App icon

- `icon.svg`: the icon above 32 pixels.
- `icon-small.svg`: a simpler drawing for 32 pixels and less.

Everything else here, and `apps/web/public/favicon.svg`, is drawn from them. After changing a drawing, run this on macOS and commit the result:

```bash
yarn workspace @mdconnect/desktop icons
```
