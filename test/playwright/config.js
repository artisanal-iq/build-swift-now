/**
 * Playwright E2E smoke test for critical user paths.
 * 
 * Prerequisites:
 *   PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright npx playwright install chromium
 *   npm run dev (starts Vite on :8080)
 *   npm run dev:server (starts Express on :3001)
 * 
 * Run with:
 *   PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright npx playwright test --config test/playwright/config.js
 */
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.js',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 30000,
  use: {
    baseURL: process.env.E2E_BASE_URL || 'http://localhost:8080',
    headless: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
