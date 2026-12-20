import { expect, test } from '@playwright/test';

test.describe('Sign-in gate', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/auth/session', (route) =>
      route.fulfill({ json: { authenticated: false, provider: null } }),
    );
  });

  test('the landing button opens a sign-in dialog instead of the app', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Check a payment' }).click();
    const dialog = page.getByRole('dialog', { name: 'Sign in to check a payment' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Create account' })).toHaveAttribute(
      'href',
      '/sign-up?next=/app',
    );
    await expect(dialog.getByRole('link', { name: 'Sign in' })).toHaveAttribute(
      'href',
      '/sign-in?next=/app',
    );
    await expect(page).toHaveURL('/');
  });

  test('Escape closes the dialog', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Check a payment' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});
