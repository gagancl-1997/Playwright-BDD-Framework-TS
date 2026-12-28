import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  // Look for test files in the "tests" directory, relative to this configuration file.
  features: './tests/features/**/*.feature',
  steps: './tests/step-definitions/**/*.ts',
});

export default defineConfig({
  // Look for test files in the "tests" directory, relative to this configuration file.
  testDir: './tests',

timeout: 30 * 1000,
retries: 2,

  // Run all tests in parallel.
  fullyParallel: true,

//   // Fail the build on CI if you accidentally left test.only in the source code.
//   forbidOnly: !!process.env.CI,

//   // Retry on CI only.
//   retries: process.env.CI ? 2 : 0,

//   // Opt out of parallel tests on CI.
//   workers: process.env.CI ? 1 : undefined,

  // Limit the whole test run, so that it fails with a report instead of hanging.
  globalTimeout: 60 * 60 * 1000,

  // Reporter to use
 reporter: [
    ['list'],                           // Detailed console output
    //['line'],                         // One-line progress output
    //['dot'],                          // Minimal console output
    ['html', { open: 'never', outputFolder: 'reports' }],        // HTML Report
    //['json', { outputFile: 'reports/results.json' }], // JSON Report
    ['junit', { outputFile: 'reports/results.xml' }],  // JUnit XML Report
    // ['./utils/CustomReporter.ts'], // Custom reporter
    ['allure-playwright', { outputFolder: 'allure-results' }],  // Allure Report
   
  ],

  use: {
    // Base URL to use in actions like `await page.goto('/')`.
    baseURL: 'http://localhost:3000',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // Collect trace when retrying the failed test.
    trace: 'on-first-retry',
  },
  // Configure projects for major browsers.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Run your local dev server before starting the tests.
//   webServer: {
//     command: 'npm run start',
//     url: 'http://localhost:3000',
//     reuseExistingServer: !process.env.CI,
//   },
});