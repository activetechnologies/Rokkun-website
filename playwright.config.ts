/**
 * Browser tests on the exported site (run `npm run build` first).
 * Set BASE_URL to test a deployed site instead (for example the staging address).
 * Uses the installed Google Chrome (GitHub's Ubuntu runners have it; set CHROME_PATH elsewhere).
 */
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  timeout: 90_000,
  fullyParallel: true,
  retries: 1, // one retry absorbs a navigation that a busy machine interrupts; a real fault fails twice
  workers: process.env.CI ? 2 : 3,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4400',
    launchOptions: { executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] },
    reducedMotion: 'reduce',
  },
  webServer: process.env.BASE_URL ? undefined : { command: 'npx serve out -l 4400 --no-port-switching', url: 'http://localhost:4400', reuseExistingServer: true, timeout: 60_000 },
});
