/** Vite's build flag, declared here so this package does not depend on Vite's types. */
interface ImportMetaEnv {
  readonly DEV: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
