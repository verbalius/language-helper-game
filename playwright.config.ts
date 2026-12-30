import { defineConfig } from '@playwright/test'

// The recorder is tested on throwaway folders, never on real recordings.
export const RECORDINGS_DIR = 'test-results/recorder/recordings'
export const GAME_AUDIO_DIR = 'test-results/recorder/audio'

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  timeout: 60_000,
  use: { baseURL: 'http://localhost:4188', channel: 'chrome-beta', actionTimeout: 5000 },
  projects: [
    { name: 'phone', use: { viewport: { width: 360, height: 740 }, hasTouch: true } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: [
    {
      command: 'npx vite build && COURSE=uk npx vite build && COURSE=en npx vite build && npx vite preview --port 4188 --strictPort --bypass-lock',
      port: 4188,
      reuseExistingServer: false,
      env: { VITE_GOOGLE_CLIENT_ID: 'test-client' },
    },
    {
      // Works beside a recorder that is in use: its own port, folders and cache.
      command: 'npx vite --config recorder/vite.config.ts --port 4190 --bypass-lock',
      port: 4190,
      reuseExistingServer: false,
      env: { RECORDINGS_DIR, GAME_AUDIO_DIR, RECORDER_CACHE: 'node_modules/.vite-recorder-test' },
    },
  ],
})
