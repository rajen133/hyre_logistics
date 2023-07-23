import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: 'src/setupTests.ts',
    coverage: {
      lines: 60,
      branches: 60,
      functions: 60,
      statements: 60,
    },
  },
});
