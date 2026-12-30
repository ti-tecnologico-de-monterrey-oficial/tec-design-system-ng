import { test, expect } from '@playwright/test';

test('laboratorio: keeps the home and search results on separate pages', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Laboratorio Bamboo', exact: true }),
  ).toBeVisible();
  await expect(page).toHaveTitle('Inicio | Laboratorio Bamboo');
  await expect(
    page.getByRole('heading', { name: 'Resultados de búsqueda', exact: true }),
  ).toHaveCount(0);

  await page
    .getByRole('link', { name: 'Búsqueda con resultado', exact: true })
    .click();
  await expect(page).toHaveURL(/\/buscar$/);
  await expect(page).toHaveTitle('Resultados de búsqueda | Laboratorio Bamboo');
  await expect(
    page.getByRole('heading', { name: 'Laboratorio Bamboo', exact: true }),
  ).toHaveCount(0);

  await page
    .getByRole('link', { name: 'Volver al inicio', exact: true })
    .click();
  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole('heading', { name: 'Laboratorio Bamboo', exact: true }),
  ).toBeVisible();
});

test('laboratorio: serves the five Button search results from Figma', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 916 });
  await page.goto('/buscar');

  await expect(
    page.getByRole('heading', { name: 'Resultados de búsqueda', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('status')).toHaveText(
    '5 coincidencias para «Button»',
  );
  const results = page.getByRole('region', {
    name: 'Coincidencias del catálogo',
  });
  await expect(results.getByRole('listitem')).toHaveCount(5);
  await expect(results.locator('bmb-box-icon svg')).toHaveCount(5);
  await expect(
    results.getByRole('link', { name: 'Ver componente.' }),
  ).toHaveCount(5);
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
  await expect(page).toHaveURL(/\/buscar\?q=/);
  await expect(
    page.getByRole('heading', { name: 'Resultados de búsqueda', exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page
      .getByRole('region', { name: 'Coincidencias del catálogo' })
      .getByRole('listitem'),
  ).toHaveCount(2);

  await page
    .getByRole('textbox', { name: 'Buscar recursos', exact: true })
    .fill('tooltip');
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(
    page.getByRole('listitem', {
      name: 'Patrón · Button icons en headers',
      exact: true,
    }),
  ).toBeVisible();

  await page
    .getByRole('textbox', { name: 'Buscar recursos', exact: true })
    .fill('sin-coincidencias-123');
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(
    page.getByText('No se encontraron recursos. Prueba con otra búsqueda.'),
  ).toBeVisible();
  await page.getByRole('button', { name: 'close', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('recursos disponibles');
  await expect(
    page.getByText('Organismo · Calendario', { exact: true }),
  ).toBeVisible();
});

test('laboratorio: reuses component demos and category navigation', async ({
  page,
}) => {
  await page.goto('/buscar');
  await page
    .getByRole('listitem', {
      name: 'Componente · Button · Card button',
      exact: true,
    })
    .getByRole('link', { name: 'Ver componente.' })
    .click();
  await expect(page).toHaveURL(/\/reserva-salas\/pages\/buttons\/card-button$/);
  await expect(page).toHaveTitle('Card button');
  await page.goto('/');
  const navigation = page.getByRole('navigation', {
    name: 'Navegación lateral',
  });
  await navigation.hover();
  await navigation.getByRole('link', { name: 'Patrones', exact: true }).click();
  await expect(
    page
      .getByRole('region', { name: 'Coincidencias del catálogo' })
      .getByRole('listitem'),
  ).toHaveCount(5);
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
  await page.goto('/buscar');
  await expect(
    page.getByRole('heading', { name: 'Resultados de búsqueda', exact: true }),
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
