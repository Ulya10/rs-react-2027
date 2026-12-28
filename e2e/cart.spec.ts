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

test('adds a product to the cart and shows it in the flyout', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();

  const cartButton = page.getByRole('button', { name: /^Cart/u });
  await expect(cartButton).toContainText('1');

  await cartButton.click();

  await expect(page.getByRole('heading', { name: 'Cart', level: 2 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wireless Headphones Pro' })).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Clear Cart' })).toBeVisible();
});

test('changes quantity and recalculates total', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  const cartButton = page.getByRole('button', { name: /^Cart/u });
  await cartButton.click();

  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(cartButton).toContainText('2');
  await expect(page.getByText('$259.98')).toBeVisible();

  await page.getByRole('button', { name: 'Decrease quantity' }).click();
  await expect(cartButton).toContainText('1');
  await expect(page.getByText('$259.98')).toHaveCount(0);
});

test('persists the cart after reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await expect(page.getByRole('button', { name: /^Cart/u })).toContainText('1');

  await page.reload();

  const cartButton = page.getByRole('button', { name: /^Cart/u });
  await expect(cartButton).toContainText('1');
  await cartButton.click();

  await expect(page.getByRole('heading', { name: 'Cart', level: 2 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wireless Headphones Pro' })).toHaveCount(2);
});
