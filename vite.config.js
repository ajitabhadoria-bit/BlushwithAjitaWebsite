import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  // `npm run preview` serves the pre-rendered dist/<page>/index.html files exactly like a static host.
  appType: isPreview ? 'mpa' : 'spa',
  build: { outDir: 'dist' },
}));
