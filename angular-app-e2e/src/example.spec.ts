import { test, expect } from '@playwright/test';

test('serves the dashboard at the root', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('bmb-multi-dot-paginator')).toContainText(
    'Hola, Santiago',
  );
});

test('serves the component playground under /sandbox', async ({ page }) => {
  await page.goto('/sandbox');

  await expect(page).toHaveURL(/\/sandbox\/home$/);
});
