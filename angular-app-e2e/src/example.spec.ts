import { test, expect } from '@playwright/test';

test('laboratorio: serves the Figma home with Bamboo components', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 916 });
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Laboratorio Bamboo', exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Explora el catálogo por categoría' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Ejemplos para empezar' }),
  ).toBeVisible();
  await expect(
    page.locator('bmb-tag', { hasText: 'Próximamente' }),
  ).toHaveCount(3);
  await expect(
    page.getByRole('navigation', { name: 'Navegación lateral' }),
  ).toBeVisible();
});

test('laboratorio: searches resources and handles no matches', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('textbox', { name: 'Buscar recursos', exact: true })
    .fill('NAVEGACIÓN');
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(page.locator('bmb-container-button')).toHaveCount(2);

  await page
    .getByRole('textbox', { name: 'Buscar recursos', exact: true })
    .fill('sin-coincidencias-123');
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(
    page.getByText('No se encontraron recursos. Prueba con otra búsqueda.'),
  ).toBeVisible();
});

test('laboratorio: opens patterns and identifies the button as a demo', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Ver patrones.' }).click();
  await expect(page).toHaveURL(/\/catalogo\/patrones$/);
  await expect(page.locator('bmb-container-button')).toHaveCount(5);
  await page
    .getByRole('button', { name: 'Guardar cambios', exact: true })
    .click();
  await expect(page.getByRole('status')).toContainText(
    'No guarda información.',
  );
});

test('laboratorio: persists the selected theme and reflows on mobile', async ({
  page,
}) => {
  await page.goto('/');
  const theme = page.getByRole('checkbox', {
    name: 'Tema oscuro',
    exact: true,
  });
  await theme.focus();
  await theme.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(theme).not.toBeChecked();
  await theme.focus();
  await theme.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(
    page.getByRole('heading', { name: 'Laboratorio Bamboo', exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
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
