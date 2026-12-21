import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so dist/ works cleanly on GitHub Pages subpaths
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  test: {
    include: ['tests/**/*.test.js']
  }
});
