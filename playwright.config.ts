import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // The suite targets a live external site; serialize cases to avoid shared
  // browser/resource contention while keeping every assertion independent.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'https://wordcounter.net',
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Screenshots and traces remain available without blocking context teardown
    // on video encoding, especially for the 5,000-word scenario.
    video: 'off',
  },
});
