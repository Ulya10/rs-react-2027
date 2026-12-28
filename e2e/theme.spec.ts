import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('e2e:storage-cleared')) {
      localStorage.clear();
      sessionStorage.setItem('e2e:storage-cleared', 'true');
    }
  });
  await page.goto('/');
});

test('toggles the theme between light and dark', async ({ page }) => {
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: /🌙/u }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: /☀/u })).toBeVisible();

  await page.getByRole('button', { name: /☀/u }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('button', { name: /🌙/u })).toBeVisible();
});
