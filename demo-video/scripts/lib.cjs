// Shared browser setup for the Cautio demo video captures.
// Real app, real Chromium (Playwright's bundled build), 2x device scale for crisp 1080p.
const { chromium } = require('playwright');

const APP = process.env.CAUTIO_URL || 'http://127.0.0.1:3100';

async function openApp({ width = 1440, height = 900 } = {}) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    extraHTTPHeaders: { 'x-e2e': '1' },
    colorScheme: 'light',
  });
  const page = await context.newPage();
  return { browser, context, page };
}

module.exports = { APP, openApp };
