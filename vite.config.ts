import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Portfolio/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: { input: ['index.html', 'cv/index.html'] },
  },
});
