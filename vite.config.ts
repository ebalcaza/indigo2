import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Configuración de Vite para GitHub Pages.
 * base './' = rutas relativas: funciona en https://usuario.github.io/ y en
 * https://usuario.github.io/indigo/ sin configurar el nombre del repositorio.
 * Por eso la app usa HashRouter (rutas tipo #/productos/3).
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
});
