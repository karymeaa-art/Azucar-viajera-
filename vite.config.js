import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/Azucar-viajera-/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: [
        'favicon.svg',
        'pwa-icon-192.png',
        'pwa-icon-512.png',
        'pwa-icon-maskable-512.png',
      ],
      manifest: {
        name: 'Azúcar Viajera',
        short_name: 'Azúcar Viajera',
        description: 'Un viaje lleno de sabores.',
        lang: 'es',
        start_url: '/Azucar-viajera-/',
        scope: '/Azucar-viajera-/',
        display: 'standalone',
        orientation: 'landscape',
        theme_color: '#f7f2e8',
        background_color: '#f7f2e8',
        icons: [
          {
            src: 'pwa-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,ico,png,svg,webp,woff2,mp3,ogg,wav,json}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => (
              url.origin === self.location.origin && request.destination === 'image'
            ),
            handler: 'CacheFirst',
            options: {
              cacheName: 'azucar-local-images',
              expiration: {
                maxEntries: 80,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            urlPattern: ({ request, url }) => (
              url.origin === self.location.origin && request.destination === 'font'
            ),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'azucar-local-fonts',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
})
