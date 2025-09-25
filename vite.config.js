import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: 'https://oscar-dev91.github.io/evidencia-t-cnica-sobre-redes-e-infraestructura/',
});