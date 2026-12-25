import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : le site fonctionne à la racine d'un domaine comme dans un sous-dossier.
  base: './',
  build: {
    rollupOptions: { input: { fr: page('index.html'), en: page('en/index.html') } },
  },
});
