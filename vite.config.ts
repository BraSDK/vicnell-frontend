import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // 1. Importar el plugin v4
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Agregarlo aquí
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // <-- Configura el alias
    },
  },
});