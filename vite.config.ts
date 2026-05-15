import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  base: '/bit-admin/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      template: path.resolve(__dirname, 'src/template'),
      views: path.resolve(__dirname, 'src/views'),
      hooks: path.resolve(__dirname, 'src/hooks'),
      recoils: path.resolve(__dirname, 'src/recoils'),
      api: path.resolve(__dirname, 'src/api'),
      components: path.resolve(__dirname, 'src/components'),
      helpers: path.resolve(__dirname, 'src/helpers'),
      utils: path.resolve(__dirname, 'src/utils'),
    },
  },
  build: {
    outDir: 'build',
    assetsDir: 'resources',
  },
  define: {
    global: 'window',
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
});
