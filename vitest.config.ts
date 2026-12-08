import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    setupFiles: ['tests/setup.ts'],
    testTimeout: 10000,
    env: {
      DATABASE_URL: ':memory:',
      NODE_ENV: 'test',
      JWT_SECRET: 'test-jwt-secret-key',
      // Importing the routes constructs an ApnsTokenManager at module load.
      // With the file default, parallel test workers all open
      // data/apns-tokens.db and set WAL at once, which fails intermittently
      // with "database is locked". Keep the store in memory per worker.
      APNS_DB_PATH: ':memory:',
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['src/index.ts', 'src/db/seed.ts'],
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
