import { expect, test } from '@playwright/test';

test.describe('Cautio check screen', () => {
  test.beforeEach(async ({ page }) => {
    // These tests run signed out. With a real Supabase project configured,
    // /app correctly redirects to sign-in, so stub the session for the tool tests.
    await page.route('**/api/auth/session', (route) =>
      route.fulfill({ json: { authenticated: false, provider: null } }),
    );
  });

  test('empty state shows the statement, input and empty ledger', async ({ page }) => {
    await page.goto('/app');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Check before you send');
    await expect(page.getByLabel('Payment details')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Check payment' })).toBeVisible();
    await expect(page.getByText('Your checks will appear here')).toBeVisible();
  });

  test('empty submit shows the approved message', async ({ page }) => {
    await page.goto('/app');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.getByRole('alert').filter({ hasText: 'Paste the payment details or upload a file.' })).toBeVisible();
  });

  test('running state shows the ledger and cancel keeps input', async ({ page }) => {
    await page.route('**/api/extract', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.fulfill({
        json: {
          recipientName: 'Adeola Bank',
          accountNumber: '0123456789',
          bankCode: '058',
          bankName: 'GTBank',
          amount: '2500.00',
          currency: 'NGN',
          accountNumberMasked: false,
          source: 'text',
        },
      });
    });
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank\nAccount: 0123456789');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.getByRole('button', { name: 'Cancel check' })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel check' }).click();
    await expect(page.getByLabel('Payment details')).toHaveValue(
      'Recipient: Adeola Bank\nAccount: 0123456789',
    );
    await expect(page.locator('ol li').first()).toContainText('Stopped');
  });

  test('Clear verdict', async ({ page }) => {
    await mockRoutes(page, { account: 'Matched', urgency: 'Matched' });
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank\nAccount: 0123456789\nBank: GTBank\nAmount: NGN 2500');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.locator('div[role="status"] p')).toHaveText('Clear');
    await expect(page.getByText('No risks found in the details you pasted.')).toBeVisible();
  });

  test('Review verdict', async ({ page }) => {
    await mockRoutes(page, { account: 'Unclear', urgency: 'Matched' });
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank\nAccount: 0123456789\nBank: GTBank\nAmount: NGN 2500');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.getByText('Review', { exact: true })).toBeVisible();
  });

  test('Stop verdict', async ({ page }) => {
    await mockRoutes(page, { account: 'Failed', urgency: 'Matched' });
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank\nAccount: 0123456789\nBank: GTBank\nAmount: NGN 2500');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.getByText('Stop', { exact: true })).toBeVisible();
    await expect(page.getByText('The name does not match this account.')).toBeVisible();
  });

  test('offline keeps input and shows the notice', async ({ page }) => {
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank');
    await page.context().setOffline(true);
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.getByRole('status')).toContainText('You are offline');
    await expect(page.getByLabel('Payment details')).toHaveValue('Recipient: Adeola Bank');
    await page.context().setOffline(false);
  });

  test('upload over 10 MB shows the approved message', async ({ page }) => {
    await page.goto('/app');
    await page.setInputFiles('input[type="file"]', {
      name: 'big.png',
      mimeType: 'image/png',
      buffer: Buffer.alloc(10 * 1024 * 1024 + 1),
    });
    await expect(page.getByRole('alert').filter({ hasText: 'That file is too large. Upload up to 10 MB.' })).toBeVisible();
  });

  test('unreadable file shows the approved message', async ({ page }) => {
    await page.goto('/app');
    await page.setInputFiles('input[type="file"]', {
      name: 'notes.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('hello'),
    });
    await expect(page.getByRole('alert').filter({ hasText: 'We could not read this file. Try a clearer image or a PDF.' })).toBeVisible();
  });

  test('Clear resets the form and the ledger', async ({ page }) => {
    await mockRoutes(page, { account: 'Matched', urgency: 'Matched' });
    await page.goto('/app');
    await page.getByLabel('Payment details').fill('Recipient: Adeola Bank\nAccount: 0123456789\nBank: GTBank\nAmount: NGN 2500');
    await page.getByRole('button', { name: 'Check payment' }).click();
    await expect(page.locator('div[role="status"] p')).toHaveText('Clear');
    await page.getByRole('button', { name: 'Clear' }).click();
    await expect(page.getByLabel('Payment details')).toHaveValue('');
    await expect(page.getByText('Your checks will appear here')).toBeVisible();
  });

  test('static pages load directly', async ({ page }) => {
    await page.goto('/how-it-works');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('How Cautio checks a payment');
    await page.goto('/privacy');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('How Cautio handles your details');
  });
});
async function mockRoutes(
  page: import('@playwright/test').Page,
  rows: { account: string; urgency: string },
) {
  await page.route('**/api/extract', (route) =>
    route.fulfill({
      json: {
        recipientName: 'Adeola Bank',
        accountNumber: '0123456789',
        bankCode: '058',
        bankName: 'GTBank',
        amount: '2500.00',
        currency: 'NGN',
        accountNumberMasked: false,
        source: 'text',
      },
    }),
  );
  await page.route('**/api/check/account', (route) =>
    route.fulfill({ json: { result: 'match', row: rows.account } }),
  );
  await page.route('**/api/check/urgency', (route) =>
    route.fulfill({ json: { result: 'none', row: rows.urgency } }),
  );
}
