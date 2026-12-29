import preact from '@preact/preset-vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  plugins: [
    preact(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Португальська на щодень',
        short_name: 'Португальська',
        lang: 'uk',
        display: 'standalone',
        start_url: './',
        background_color: '#e9eef7',
        theme_color: '#2348a8',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Alphabets the game never shows.
        globIgnores: ['**/*-{greek,greek-ext,vietnamese,math,symbols}-*'],
        runtimeCaching: [{
          urlPattern: /\/audio\/[^/]+\.mp3$/,
          handler: 'CacheFirst',
          // Players ask for byte ranges, which only a completely stored file can answer.
          options: { cacheName: 'audio', rangeRequests: true, cacheableResponse: { statuses: [200] } },
        }],
      },
    }),
  ],
  test: { include: ['tests/**/*.test.ts'] },
})
