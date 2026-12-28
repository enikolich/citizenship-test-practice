const { defineConfig, devices } = require('@playwright/test');

// WebKit is the engine behind Safari on iPhone. It is only set up in GitHub Actions; run it elsewhere
// with `npx playwright install webkit` and WEBKIT=1.
const webkit = process.env.CI || process.env.WEBKIT;

module.exports = defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:4173/' },
  webServer: { command: 'python3 -m http.server 4173 --bind 127.0.0.1', url: 'http://127.0.0.1:4173/', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['iPhone 13'], browserName: 'chromium' } },
    ...(webkit ? [{ name: 'phone-safari', use: { ...devices['iPhone 13'] } }] : [])
  ]
});
