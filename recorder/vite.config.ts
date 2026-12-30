import preact from '@preact/preset-vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { takesApi } from './server.ts'

const project = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url))

/** The recording page: a tool for this computer only, never part of the built game. */
export default defineConfig({
  root: project('recorder'),
  cacheDir: project(process.env.RECORDER_CACHE ?? 'node_modules/.vite-recorder'),
  publicDir: false,
  plugins: [preact(), takesApi(process.env.RECORDINGS_DIR ?? project('recordings'), process.env.GAME_AUDIO_DIR ?? project('public-pt/audio'))],
  server: { host: 'localhost', port: 5190, strictPort: true, fs: { allow: [project('')] } },
})
