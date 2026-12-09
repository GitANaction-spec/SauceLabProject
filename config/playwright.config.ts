import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();
const isCI = !!process.env.CI;
export default defineConfig({
  testDir: '../tests',
  fullyParallel: true,
  forbidOnly: isCI,
retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: 30000,

  expect: {
    timeout: 10000,
  },

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
    ['junit', {
      outputFile: 'test-results/junit.xml',
    }],
  ],
  outputDir : '../test-results',

  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
 headless: true,
 screenshot: 'only-on-failure',
video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
 projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
  outputDir : 'test-results'
}) 