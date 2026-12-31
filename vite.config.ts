import preact from '@preact/preset-vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defaultClientConditions, defaultServerConditions } from 'vite'
import { defineConfig } from 'vitest/config'
import { AUDIO_CACHES } from './src/speech/cache.ts'

const APPS = {
  pt: { name: 'Language Helper', short: 'Language Helper', lang: 'uk', outDir: 'dist', publicDir: 'public-pt', color: '#2348a8' },
  // Published inside the Portuguese app's folder, so they are built after it.
  uk: { name: 'Ucraniano para o dia a dia', short: 'Ucraniano', lang: 'pt-PT', outDir: 'dist/uk', publicDir: 'public-uk', color: '#1f5f8b' },
  en: { name: 'English for every day', short: 'English', lang: 'en-GB', outDir: 'dist/en', publicDir: 'public-en', color: '#9b2335' },
}
/** Which app to build: COURSE=uk, COURSE=en or, by default, pt. */
const id = process.env.COURSE === 'uk' || process.env.COURSE === 'en' ? process.env.COURSE : 'pt'
const app = APPS[id]
const conditions = id === 'pt' ? [] : [id]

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
      transformIndexHtml: html => html.replace('lang="uk"', `lang="${app.lang}"`).replaceAll('#2348a8', app.color),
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
        // The Portuguese app must leave the pages and sounds of the others alone.
        navigateFallbackDenylist: id === 'pt' ? [/\/(uk|en)(\/|$)/] : [],
        // This cleaning would also remove the other apps' files, whose addresses start the same.
        cleanupOutdatedCaches: false,
        runtimeCaching: [{
          urlPattern: id === 'pt' ? /^(?!.*\/(uk|en)\/).*\/audio\/[^/]+\.webm$/ : new RegExp(`/${id}/audio/[^/]+\\.webm$`),
          handler: 'CacheFirst',
          // Players ask for byte ranges, which only a completely stored file can answer.
          options: { cacheName: AUDIO_CACHES[id].current, rangeRequests: true, cacheableResponse: { statuses: [200] } },
        }],
      },
    }),
    {
      name: 'no-manifest-for-iphones',
      enforce: 'post',
      transformIndexHtml: {
        order: 'post',
        // iPhones keep the first manifest they see, and theirs has to hold the progress: see src/ui/carry.ts.
        handler: html => html.replace(/<link rel="manifest" href="([^"]+)"[^>]*>/, (_, href: string) =>
          `<script>if(!(/iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)){const l=document.createElement('link');l.rel='manifest';l.href='${href}';document.head.append(l)}</script>`),
      },
    },
  ],
  test: { include: ['tests/**/*.test.ts'] },
})
