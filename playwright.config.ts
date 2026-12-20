import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:3100',
    trace: 'retain-on-failure',
    // Browser tests run without a Supabase session, so the proxy must not
    // redirect /app to sign-in when a real project is configured.
    extraHTTPHeaders: { 'x-e2e': '1' },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // The check tool is public in the tests even when a real Supabase
        // project is configured: no session cookie means /app redirects.
        storageState: { cookies: [], origins: [] },
      },
    },
  ],
  webServer: {
    command: 'E2E_MODE=1 npm run start -- --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: true,
    timeout: 120000,
  },
});
