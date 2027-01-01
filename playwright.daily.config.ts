import { defineConfig, devices } from '@playwright/test';
const environment = process.env.QA_ENV || 'local';
const baseURL = environment === 'production' ? process.env.PRODUCTION_URL : environment === 'staging' ? process.env.STAGING_URL : process.env.QA_BASE_URL || 'http://localhost:3017';
if (!baseURL) throw new Error(`Missing URL for QA_ENV=${environment}`);
if (!['local', 'staging', 'production'].includes(environment)) throw new Error('QA_ENV must be local, staging, or production');
const url = new URL(baseURL);
const productionHosts = ['freshrootsexport.com', 'www.freshrootsexport.com'];
if (environment !== 'production' && productionHosts.includes(url.hostname)) throw new Error('Production domain must use QA_ENV=production');
if (environment === 'production' && !productionHosts.includes(url.hostname)) throw new Error('Production URL is not an approved production hostname');
if (environment === 'local' && !['localhost', '127.0.0.1', '::1'].includes(url.hostname)) throw new Error('Local QA must use localhost');
const output = `qa-results/${environment}`;
export default defineConfig({
  testDir: './tests/daily', fullyParallel: true, forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0, timeout: 60_000, outputDir: `${output}/artifacts`,
  grep: environment === 'production' ? /@prod-smoke/ : undefined,
  reporter: [['list'], ['html', { outputFolder: `${output}/html`, open: 'never' }], ['json', { outputFile: `${output}/results.json` }], ['junit', { outputFile: `${output}/junit.xml` }], ['allure-playwright', { resultsDir: `${output}/allure-results` }]],
  use: { baseURL, trace: 'on-first-retry', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', grep: /@smoke/, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', grep: /@smoke/, use: { ...devices['Desktop Safari'] } },
    { name: 'pixel', grep: /@smoke/, use: { ...devices['Pixel 5'] } },
    { name: 'iphone', grep: /@smoke/, use: { ...devices['iPhone 13'] } },
  ],
  webServer: environment === 'local' ? { command: 'npm run dev -- -p 3017', url: baseURL, reuseExistingServer: false, timeout: 120_000 } : undefined,
});
