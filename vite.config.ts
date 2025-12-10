import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readdirSync } from 'fs';

// Dynamically generate aliases for all modules
const modulesDir = path.resolve(__dirname, './modules');
const modules = readdirSync(modulesDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => dirent.name);

const alias = modules.reduce((acc, moduleName) => {
  acc[`@app/${moduleName}`] = path.resolve(modulesDir, moduleName, 'src');
  return acc;
}, {} as Record<string, string>);

export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, './apps'),
  resolve: {
    alias,
  },
  build: {
    outDir: path.resolve(__dirname, './dist/apps'),
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Vendor chunk for node_modules
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          
          // Automatically extract module name from path
          const modulesMatch = id.match(/modules\/([^/]+)/);
          if (modulesMatch) {
            return modulesMatch[1]; // Returns the module name (e.g., 'feat-customer', 'ux', etc.)
          }
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },
});

