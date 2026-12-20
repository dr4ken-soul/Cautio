// Capture every real Cautio UI state used by the demo video.
// Real app + real API responses (the local API is routed to the live deployment,
// because the Monnify keys are write-only in Vercel and empty locally).
const fs = require('fs');
const path = require('path');
const { APP, openApp } = require('./lib.cjs');

const OUT = path.join(__dirname, '..', 'assets', 'ui');

const ALERT_MATCH = `Transfer successful
NGN 100.00 credited
Recipient: OLUWATOBILOBA AGBEDE
Account: 8105673062
Bank: OPAY 3`;

const ALERT_STOP = `Transfer successful
NGN 100.00 credited
Recipient: ADEBAYO ADEOLA
Account: 8105673062
Bank: OPAY 3`;

const ALERT_REVIEW = `URGENT: last chance transfer
Send now to avoid account block
Recipient: OLUWATOBILOBA AGBEDE
Account: 8105673062
Bank: OPAY 3
NGN 100.00`;

async function shot(page, name, options = {}) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, ...options });
  console.log('saved', path.basename(file));
}

async function shotEl(locator, name) {
  const file = path.join(OUT, `${name}.png`);
  await locator.screenshot({ path: file });
  console.log('saved', path.basename(file));
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page } = await openApp();

  // Real API, routed to the live deployment (only the network path is rewritten).
  await page.route('**/api/check/account', async (route) => {
    const body = route.request().postData() ?? '';
    const res = await route.fetch({
      url: 'https://cautio-nine.vercel.app/api/check/account',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      postData: body,
    });
    await route.fulfill({ response: res });
  });

  // Landing hero
  await page.goto(`${APP}/`, { waitUntil: 'networkidle' });
  await shot(page, 's1-landing');

  // App empty
  await page.goto(`${APP}/app`, { waitUntil: 'networkidle' });
  const box = page.locator('textarea[aria-label="Payment details"]');
  await box.waitFor();
  await shot(page, 's2-app-empty');

  const check = page.getByRole('button', { name: /check payment/i });
  const status = page.locator('div[role="status"]');

  // Typed alert (real keystrokes), then the three verdicts
  const cases = [
    ['s3-app-typed', ALERT_MATCH, false],
    ['s4-app-result-match', ALERT_MATCH, true],
    ['s5-app-result-stop', ALERT_STOP, true],
    ['s6-app-result-review', ALERT_REVIEW, true],
  ];
  for (const [name, text, run] of cases) {
    await box.fill('');
    await box.type(text, { delay: 24 });
    if (!run) {
      await shot(page, name);
      continue;
    }
    await check.click();
    await status.waitFor({ timeout: 40000 });
    await page.waitForTimeout(2200);
    await status.scrollIntoViewIfNeeded();
    await shot(page, `${name}-viewport`);
    await shotEl(status, name);
  }

  // Clear button state
  await box.fill('');
  await page.waitForTimeout(300);

  // Rest of the app
  for (const [route, name] of [
    ['/app/history', 's8-history'],
    ['/app/account', 's8b-account'],
    ['/sign-in', 's9-signin'],
    ['/sign-up', 's9b-signup'],
    ['/how-it-works', 's9c-how'],
    ['/privacy', 's9d-privacy'],
  ]) {
    await page.goto(`${APP}${route}`, { waitUntil: 'networkidle' });
    await shot(page, name);
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
