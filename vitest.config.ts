// Type-only: Node 20 runs these tests with vitest 4 (pnpm test:node20), and
// vitest 5, which 'vitest/config' belongs to, needs Node 22.
import type { ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = {
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.spec.ts', 'src/**/*.test.ts'],
    exclude: ['node_modules', 'dist', '@generated'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.test.ts', 'src/test/**', 'src/index.ts'],
      thresholds: {
        // Helpers have ~80% coverage, handlers need integration tests.
        // Thresholds set as floors below current overall coverage so CI is
        // gated against regressions without requiring the handler integration
        // tests that are not yet in place.
        lines: 25,
        functions: 30,
        branches: 28,
        statements: 25,
      },
    },
    testTimeout: 10000,
    hookTimeout: 10000,
    reporters: ['verbose'],
    pool: 'threads',
  },
};

export default config;
