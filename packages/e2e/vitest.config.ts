import { defineConfig } from 'vitest/config';

// The Playwright files in tests/ also match Vitest's default pattern.
export default defineConfig({ test: { include: ['src/**/*.test.ts'] } });
