import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react({ include: /src\/(?:main\.tsx|ui\/.*\.tsx)$/ })],
  optimizeDeps: {
    include: [
      '@react-pdf/renderer', 'pdfjs-dist', 'pdfjs-dist/build/pdf.worker.mjs',
      '@codemirror/lang-json', '@codemirror/language', '@codemirror/state',
      '@codemirror/view', '@lezer/highlight', 'codemirror',
    ],
  },
  worker: { format: 'es' },
});
