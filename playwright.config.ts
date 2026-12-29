import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  timeout: 60_000,
  use: { baseURL: 'http://localhost:4188', channel: 'chrome-beta', actionTimeout: 5000 },
  projects: [
    { name: 'phone', use: { viewport: { width: 360, height: 740 }, hasTouch: true } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: { command: 'npx vite build && npx vite preview --port 4188 --strictPort', port: 4188, reuseExistingServer: false },
})
