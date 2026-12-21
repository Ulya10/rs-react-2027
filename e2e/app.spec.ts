import { expect, test } from '@playwright/test';

test.describe('Character Catalog', () => {
  test('loads the first page of characters', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/characters\?page=1$/u);
    await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible({
      timeout: 15_000,
    });
  });

  test('navigates to the About page via the nav link', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About', exact: true }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { name: 'About page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'RS School React course' })).toBeVisible();
  });

  test('shows the 404 page for an unknown route', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
    await expect(page.getByText('Page not found')).toBeVisible();
    await page.getByRole('link', { name: 'Назад на главную' }).click();
    await expect(page).toHaveURL(/\/characters\?page=1$/u);
  });
});
