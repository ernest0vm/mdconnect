/** Ports of the suite's own servers, away from the 5173 and 4173 that a developer uses. */
const DEVELOPMENT_PORT = 5273;
const PRODUCTION_PORT = 4273;

function server(script: 'dev' | 'preview', port: number) {
  return {
    url: `http://localhost:${port}`,
    command: `yarn workspace @mdconnect/web ${script} --port ${port} --strictPort`,
  };
}

/** The development server, the only one with the demo device. */
export const DEVELOPMENT = server('dev', DEVELOPMENT_PORT);
/** The production build, as it ships except for Vercel's headers. */
export const PRODUCTION = server('preview', PRODUCTION_PORT);
