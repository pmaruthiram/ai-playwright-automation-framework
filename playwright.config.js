const { defineConfig, devices } = require('@playwright/test');
globalTeardown: require.resolve("./utils/globalTeardown.js");

require('dotenv').config({
  path: `.env.${process.env.ENV || 'dev'}`
});

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0, // Retry Analyzer
  workers: 2, // Parallel Execution

  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright'],
    ['./reporters/custom-html-reporter.js']
  ],

  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    headless: false,
    actionTimeout: 10000
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    //  { name: 'firefox', use: { ...devices['Desktop Firefox'] } }//,
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],

  globalSetup: require.resolve('./global-setup'),
  globalTeardown: require.resolve('./global-teardown')
});