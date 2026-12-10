import { test, expect } from '@playwright/test';

test('serves the gallery at the root', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('bmb-title-content').first()).toContainText(
    'Galería Bamboo',
  );
});

test('serves the dashboard under /dashboard', async ({ page }) => {
  await page.goto('/dashboard');

  await expect(page.locator('bmb-multi-dot-paginator')).toContainText(
    'Hola, Santiago',
  );
});

test('serves the component playground under /sandbox', async ({ page }) => {
  await page.goto('/sandbox');

  await expect(page).toHaveURL(/\/sandbox\/home$/);
});
