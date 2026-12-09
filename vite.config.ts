import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    setupFiles: ['./test-setup.js'],
    environment: 'jsdom',
    coverage: {
      provider: 'istanbul',
    },
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/tests/accessibility/**',
      '**/*.a11y.spec.ts',
    ],
  },
});