import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, './apps/main'),
  resolve: {
    alias: {
      '@monorepo-mods/utils': path.resolve(__dirname, './modules/utils/src'),
      '@monorepo-mods/ux': path.resolve(__dirname, './modules/ux/src'),
      '@monorepo-mods/app-framework': path.resolve(__dirname, './modules/app-framework/src'),
      '@monorepo-mods/app-shell': path.resolve(__dirname, './modules/app-shell/src'),
      '@monorepo-mods/feat-customer': path.resolve(__dirname, './modules/feat-customer/src'),
      '@monorepo-mods/feat-invoice': path.resolve(__dirname, './modules/feat-invoice/src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, './dist/apps/main'),
  },
});

