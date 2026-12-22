import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project site at /Portfolio/.
// The dev server stays at the root so local previews keep working.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Portfolio/' : '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
}));
