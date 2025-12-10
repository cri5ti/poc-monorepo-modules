import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, './apps'),
  resolve: {
    alias: {
      '@app/utils': path.resolve(__dirname, './modules/utils/src'),
      '@app/ux': path.resolve(__dirname, './modules/ux/src'),
      '@app/app-framework': path.resolve(__dirname, './modules/app-framework/src'),
      '@app/app-shell': path.resolve(__dirname, './modules/app-shell/src'),
      '@app/feat-customer': path.resolve(__dirname, './modules/feat-customer/src'),
      '@app/feat-invoice': path.resolve(__dirname, './modules/feat-invoice/src'),
      '@app/feat-projects': path.resolve(__dirname, './modules/feat-projects/src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, './dist/apps'),
  },
});

