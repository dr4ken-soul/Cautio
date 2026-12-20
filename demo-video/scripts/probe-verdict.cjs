// Probe the real verdict text for each case, and capture the verdict element itself.
const path = require('path');
const fs = require('fs');
const { APP, openApp } = require('./lib.cjs');

const OUT = path.join(__dirname, '..', 'assets', 'ui');

const CASES = [
  [
    'match',
    `Transfer successful
NGN 100.00 credited
Recipient: OLUWATOBILOBA AGBEDE
Account: 8105673062
Bank: OPAY 3`,
  ],
  [
    'stop',
    `Transfer successful
NGN 100.00 credited
Recipient: ADEBAYO ADEOLA
Account: 8105673062
Bank: OPAY 3`,
  ],
  [
    'review',
    `URGENT: last chance transfer
Send now to avoid account block
Recipient: OLUWATOBILOBA AGBEDE
Account: 8105673062
Bank: OPAY 3
NGN 100.00`,
  ],
];

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const { browser, page } = await openApp();
  await page.goto(`${APP}/app`, { waitUntil: 'networkidle' });
  // The Monnify keys are write-only in Vercel, so the local server cannot call
  // the bank itself. Route the local API call to the live deployment instead:
  // the response is the real one, only the network path is rewritten.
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
  const box = page.locator('textarea[aria-label="Payment details"]');
  for (const [name, text] of CASES) {
    await box.fill(text);
    await page.getByRole('button', { name: /check payment/i }).click();
    const status = page.locator('div[role="status"]');
    await status.waitFor({ timeout: 40000 });
    // wait until the check settles (no pending text)
    await page.waitForTimeout(2500);
    const verdictText = await status.innerText();
    console.log(`=== ${name} ===\n${verdictText}\n`);
    await status.scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `v-${name}-viewport.png`) });
    await status.screenshot({ path: path.join(OUT, `v-${name}.png`) });
  }
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
