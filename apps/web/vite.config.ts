import path from 'node:path';

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import wasmImport from 'vite-plugin-wasm';
import topLevelAwaitImport from 'vite-plugin-top-level-await';

import type { Plugin } from 'vite';

const wasm = wasmImport as unknown as () => Plugin;
const topLevelAwait = topLevelAwaitImport as unknown as () => Plugin;


// https://vite.dev/config/
export default defineConfig({
  plugins: [
      react(),
      tailwindcss(),
      wasm(),
      topLevelAwait()
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      }
    }
})
