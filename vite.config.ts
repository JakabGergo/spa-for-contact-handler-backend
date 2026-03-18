import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const reactPlugin = react();

const pwaPlugin = VitePWA({
  registerType: 'autoUpdate',
  devOptions: {
    enabled: true,
  },
  manifest: false, // disable automatic manifest generation
  workbox: {
    globPatterns: ['**/*.{js,css,html,png,svg}'], // static files cache
    runtimeCaching: [
      {
        urlPattern: ({ url }) => {
          // Cache static files only from your domain and exclude dynamic content or API calls
          return url.origin === self.location.origin && /\.(js|css|html|png|svg|woff2|ttf|ico)$/.test(url.pathname);
        },
        handler: 'CacheFirst',
        options: {
          cacheName: 'static-resources',
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
          },
        },
      },
    ],
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [reactPlugin, pwaPlugin],
  build: {
    outDir: 'dist',
  },
});
