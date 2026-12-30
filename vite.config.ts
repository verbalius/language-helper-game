import preact from '@preact/preset-vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defaultClientConditions, defaultServerConditions } from 'vite'
import { defineConfig } from 'vitest/config'
import { AUDIO_CACHES } from './src/speech/cache.ts'

const APPS = {
  pt: { name: 'Португальська на щодень', short: 'Португальська', lang: 'uk', outDir: 'dist', publicDir: 'public-pt', color: '#2348a8' },
  // Published inside the Portuguese app's folder, so it is built second.
  uk: { name: 'Ucraniano para o dia a dia', short: 'Ucraniano', lang: 'pt-PT', outDir: 'dist/uk', publicDir: 'public-uk', color: '#1f5f8b' },
}
/** Which of the two apps to build: COURSE=uk or, by default, pt. */
const id = process.env.COURSE === 'uk' ? 'uk' : 'pt'
const app = APPS[id]
const conditions = id === 'uk' ? ['uk'] : []

export default defineConfig({
  base: './',
  cacheDir: `node_modules/.vite-${id}`,
  publicDir: app.publicDir,
  build: { outDir: app.outDir, emptyOutDir: true },
  resolve: { conditions: [...conditions, ...defaultClientConditions] },
  ssr: { resolve: { conditions: [...conditions, ...defaultServerConditions] } },
  plugins: [
    preact(),
    {
      name: 'app-names',
      transformIndexHtml: html => html.replace('lang="uk"', `lang="${app.lang}"`).replaceAll('#2348a8', app.color).replace(/<title>.*<\/title>/, `<title>${app.name}</title>`),
    },
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: app.name,
        short_name: app.short,
        lang: app.lang,
        display: 'standalone',
        start_url: './',
        background_color: '#e9eef7',
        theme_color: app.color,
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
        // The Portuguese app must leave the pages and sounds of the Ukrainian one alone.
        navigateFallbackDenylist: id === 'pt' ? [/\/uk(\/|$)/] : [],
        // This cleaning would also remove the Ukrainian app's files, whose address starts the same.
        cleanupOutdatedCaches: false,
        runtimeCaching: [{
          urlPattern: id === 'pt' ? /^(?!.*\/uk\/).*\/audio\/[^/]+\.webm$/ : /\/uk\/audio\/[^/]+\.webm$/,
          handler: 'CacheFirst',
          // Players ask for byte ranges, which only a completely stored file can answer.
          options: { cacheName: AUDIO_CACHES[id].current, rangeRequests: true, cacheableResponse: { statuses: [200] } },
        }],
      },
    }),
  ],
  test: { include: ['tests/**/*.test.ts'] },
})
