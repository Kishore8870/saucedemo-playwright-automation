import { defineConfig, devices } from '@playwright/test';
import { env } from './src/utils/env';

const ui = { testDir: './tests/ui', testMatch: '**/*.spec.ts' };

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.baseUrl,
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', ...ui, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', ...ui, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', ...ui, use: { ...devices['Desktop Safari'] } },
    { name: 'api', testDir: './tests/api', use: { baseURL: env.apiBaseUrl } },
  ],
});
