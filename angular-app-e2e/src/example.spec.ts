import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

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

  await page.getByRole('link', { name: 'Consulta', exact: true }).click();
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

test('laboratorio: shows pending home categories and an accessible Consulta link', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(main.getByText('Próximamente', { exact: true })).toHaveCount(2);
  await expect(
    main.getByRole('link', { name: 'Ver componentes.' }),
  ).toHaveCount(0);
  await expect(main.getByRole('link', { name: 'Ver plantillas.' })).toHaveCount(
    0,
  );
  await expect(
    main.getByRole('link', { name: 'Ver organismos.' }),
  ).toBeVisible();
  await expect(main.getByRole('link', { name: 'Ver patrones.' })).toBeVisible();
  await expect(
    main.getByRole('button', { name: 'Guardar cambios' }),
  ).toHaveCount(0);
  for (const name of ['Observa', 'Compara', 'Practica']) {
    await expect(
      main.getByRole('heading', { name, level: 3, exact: true }),
    ).toBeVisible();
  }
  const search = page.getByRole('textbox', {
    name: 'Buscar recursos',
    exact: true,
  });
  await expect(search).toBeVisible();
  const searchLabel = await page
    .locator('label[for="laboratory-search"]')
    .boundingBox();
  if (!searchLabel) throw new Error('The accessible search label is missing');
  expect(searchLabel.width).toBeLessThanOrEqual(1);
  expect(searchLabel.height).toBeLessThanOrEqual(1);
  await expect(
    page.getByRole('banner').getByText('Bamboo Lab', { exact: true }),
  ).toBeVisible();
  const consulta = main.getByRole('link', { name: 'Consulta', exact: true });
  await consulta.focus();
  await consulta.press('Enter');
  await expect(page).toHaveURL(/\/buscar$/);
});

test('laboratorio: keeps the updated screens accessible and within the mobile viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const screen of [
    { url: '/', title: 'Laboratorio Bamboo' },
    { url: '/buscar', title: 'Resultados de búsqueda' },
    { url: '/catalogo/patrones', title: 'Detalle del componente: Tablas' },
    {
      url: '/patrones/alineacion-contenido-tablas',
      title: 'Alineación de contenido de tablas',
    },
  ]) {
    await page.goto(screen.url);
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(
      main.getByRole('heading', { name: screen.title, level: 1, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('textbox', { name: 'Buscar recursos', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('checkbox', { name: 'Tema oscuro', exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
  }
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
    page.getByRole('heading', { name: 'Índice de patrones', level: 2 }),
  ).toBeVisible();
});

test('laboratorio: renders the Figma index for each sidebar category', async ({
  page,
}) => {
  await page.goto('/');
  const navigation = page.getByRole('navigation', {
    name: 'Navegación lateral',
  });
  for (const category of [
    { slug: 'componentes', title: 'Componentes', count: 0 },
    { slug: 'organismos', title: 'Organismos', count: 2 },
    { slug: 'plantillas', title: 'Plantillas', count: 0 },
    { slug: 'patrones', title: 'Patrones', count: 6 },
  ]) {
    await navigation.hover();
    await navigation
      .getByRole('link', { name: category.title, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`/catalogo/${category.slug}$`));
    const pageTitle =
      category.slug === 'plantillas'
        ? category.title
        : `Índice de ${category.slug}`;
    await expect(page).toHaveTitle(`${pageTitle} | Laboratorio Bamboo`);
    await expect(
      page.getByRole('heading', {
        name: pageTitle,
        level: category.slug === 'patrones' ? 2 : 1,
        exact: true,
      }),
    ).toBeVisible();
    if (category.slug === 'patrones') {
      for (const group of ['Botones', 'Navegación', 'Quick view']) {
        await page.getByRole('button', { name: group, exact: true }).click();
      }
    } else if (category.slug === 'organismos') {
      await page
        .getByRole('button', {
          name: 'Centro de notificaciones',
          exact: true,
        })
        .click();
    } else {
      await expect(page.getByRole('status')).toHaveText(
        `${category.count} recursos publicados`,
      );
    }
    const resources = page.getByRole('region', {
      name: `Recursos de ${category.title}`,
    });
    await expect(resources.getByRole('listitem')).toHaveCount(category.count);
    await expect(resources.locator('bmb-accordion')).toHaveCount(
      category.slug === 'patrones' ? 4 : category.slug === 'organismos' ? 2 : 0,
    );
    await expect(
      page.getByRole('heading', {
        name: 'Resultados de búsqueda',
        exact: true,
      }),
    ).toHaveCount(0);
    if (['componentes', 'plantillas'].includes(category.slug)) {
      await expect(
        page.getByText(
          'Próximamente: esta categoría todavía no está disponible.',
        ),
      ).toBeVisible();
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page
    .getByRole('listitem', { name: 'Patrón · Botones y CTAs', exact: true })
    .getByRole('link', { name: 'Ejemplo · Botones y CTAs', exact: true })
    .click();
  await expect(page).toHaveURL(/\/patrones\/botones-y-ctas$/);
  await expect(
    page.getByRole('heading', { name: 'Botones y CTAs', exact: true }),
  ).toBeVisible();
  await page.goto('/');
  await page
    .getByRole('button', { name: 'chevron_right', exact: true })
    .click();
  await navigation.hover();
  await navigation
    .getByRole('link', { name: 'Plantillas', exact: true })
    .click();
  await expect(page).toHaveURL(/\/catalogo\/plantillas$/);
});

test('laboratorio: defers the component index without hiding global search results', async ({
  page,
}) => {
  for (const url of [
    '/catalogo/componentes',
    '/catalogo/componentes?q=Button',
  ]) {
    await page.goto(url);
    await expect(
      page.getByRole('heading', {
        name: 'Índice de componentes',
        level: 1,
      }),
    ).toBeVisible();
    await expect(
      page.getByText(
        'Próximamente: esta categoría todavía no está disponible.',
        { exact: true },
      ),
    ).toBeVisible();
    const resources = page.getByRole('region', {
      name: 'Recursos de Componentes',
    });
    await expect(resources.getByRole('listitem')).toHaveCount(0);
    await expect(page.locator('bmb-accordion')).toHaveCount(0);
    await expect(
      page.getByRole('link', { name: 'Volver al inicio' }),
    ).toBeVisible();
  }
  await page.goto('/buscar');
  await expect(
    page
      .getByRole('region', {
        name: 'Coincidencias del catálogo',
      })
      .getByRole('listitem'),
  ).toHaveCount(5);
  await expect(page.getByRole('link', { name: 'Ver componente.' })).toHaveCount(
    5,
  );
});

test('laboratorio: preserves organism accordions when visiting the pending component index', async ({
  page,
}) => {
  await page.goto('/catalogo/organismos');
  const calendar = page.getByRole('button', {
    name: 'Calendario',
    exact: true,
  });
  const notifications = page.getByRole('button', {
    name: 'Centro de notificaciones',
    exact: true,
  });
  await expect(calendar).toHaveAttribute('aria-expanded', 'true');
  await expect(notifications).toHaveAttribute('aria-expanded', 'false');
  await expect(
    page.getByRole('link', {
      name: 'Ejemplo · Calendario',
      exact: true,
    }),
  ).toHaveAttribute('href', '/organismos/calendario');
  await calendar.click();
  await notifications.click();
  const navigation = page.getByRole('navigation', {
    name: 'Navegación lateral',
  });
  await navigation.hover();
  await navigation
    .getByRole('link', { name: 'Componentes', exact: true })
    .click();
  await expect(
    page.getByText('Próximamente: esta categoría todavía no está disponible.', {
      exact: true,
    }),
  ).toBeVisible();
  await navigation.hover();
  await navigation
    .getByRole('link', { name: 'Organismos', exact: true })
    .click();
  await page.getByRole('main').hover();
  await expect(calendar).toHaveAttribute('aria-expanded', 'false');
  await expect(notifications).toHaveAttribute('aria-expanded', 'true');
  await page
    .getByRole('link', {
      name: 'Ejemplo · Centro de notificaciones',
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/\/organismos\/centro-de-notificaciones$/);
  await expect(
    page.getByRole('heading', {
      name: 'Centro de notificaciones',
      exact: true,
      level: 2,
    }),
  ).toBeVisible();
});

test('laboratorio: opens the table pattern from the native accordion index', async ({
  page,
}) => {
  await page.goto('/catalogo/patrones');
  await expect(
    page.getByRole('heading', {
      name: 'Detalle del componente: Tablas',
      level: 1,
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', {
      name: 'Índice de patrones',
      level: 2,
      exact: true,
    }),
  ).toBeVisible();
  const tables = page.getByRole('button', { name: 'Tablas', exact: true });
  const alignment = page.getByRole('link', {
    name: 'Ejemplo · Alineación de contenido de tablas',
    exact: true,
  });
  await expect(tables).toHaveAttribute('aria-expanded', 'true');
  await tables.click();
  await expect(tables).toHaveAttribute('aria-expanded', 'false');
  await tables.focus();
  await tables.press('Enter');
  await expect(tables).toHaveAttribute('aria-expanded', 'true');
  await alignment.click();
  await expect(page).toHaveURL(/\/patrones\/alineacion-contenido-tablas$/);
  await expect(
    page.getByRole('heading', {
      name: 'Alineación de contenido de tablas',
      level: 1,
    }),
  ).toBeVisible();
  await page
    .getByRole('link', { name: 'Volver al índice de patrones', exact: true })
    .click();
  await page
    .getByRole('link', {
      name: 'Ejemplo · Acciones secundarias en tablas',
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/\/patrones\/acciones-secundarias-tablas$/);
  await expect(
    page.getByRole('heading', {
      name: 'Acciones secundarias en tablas',
      level: 1,
      exact: true,
    }),
  ).toBeVisible();
});

test('laboratorio: secondary table actions are named, edit and group in a menu', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1148 });
  await page.goto('/patrones/acciones-secundarias-tablas');
  const main = page.getByRole('main');
  const preview = main.getByRole('region', { name: 'Vista previa' });
  await expect(preview.getByRole('row')).toHaveCount(4);
  const edit = preview.getByRole('button', {
    name: 'Editar Inventario de materiales',
  });
  await edit.focus();
  await edit.press('Enter');
  const field = main.getByRole('textbox', { name: 'Documento *' });
  await expect(field).toHaveValue('Inventario de materiales');
  await field.fill('Inventario general');
  await main.getByRole('button', { name: 'Aplicar cambios' }).click();
  await expect(
    preview.getByRole('cell', { name: 'Inventario general' }).first(),
  ).toBeVisible();
  await main.getByRole('button', { name: 'Restablecer' }).click();
  await expect(
    preview.getByRole('cell', { name: 'Guía del laboratorio' }).first(),
  ).toBeVisible();
  await expect(
    main.getByRole('heading', { name: 'Acciones agrupadas', level: 3 }),
  ).toBeVisible();
  await expect(main.getByText('EVITA ESTO')).toBeVisible();
});

test('laboratorio: edits table amounts without losing identifiers, alignment or selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1148 });
  await page.goto('/patrones/alineacion-contenido-tablas');
  const previewCard = page
    .getByRole('main')
    .locator('bmb-card')
    .filter({
      has: page.getByRole('heading', {
        name: 'Vista previa',
        level: 2,
        exact: true,
      }),
    });
  const editorCard = page
    .getByRole('main')
    .locator('bmb-card')
    .filter({
      has: page.getByRole('heading', {
        name: 'Editar contenido',
        level: 2,
        exact: true,
      }),
    });
  const guideCard = page
    .getByRole('main')
    .locator('bmb-card')
    .filter({
      has: page.getByRole('heading', {
        name: 'Cuándo usarlo',
        level: 2,
        exact: true,
      }),
    });
  const [previewBox, editorBox, guideBox] = await Promise.all([
    previewCard.boundingBox(),
    editorCard.boundingBox(),
    guideCard.boundingBox(),
  ]);
  if (!previewBox || !editorBox || !guideBox)
    throw new Error('The table pattern layout is missing');
  expect(Math.abs(previewBox.y - editorBox.y)).toBeLessThanOrEqual(1);
  expect(editorBox.x).toBeGreaterThanOrEqual(previewBox.x + previewBox.width);
  expect(guideBox.y).toBeGreaterThanOrEqual(
    Math.max(previewBox.y + previewBox.height, editorBox.y + editorBox.height),
  );
  expect(guideBox.width).toBeGreaterThan(previewBox.width + editorBox.width);
  const preview = page.getByRole('region', {
    name: 'Vista previa',
    exact: true,
  });
  const firstRow = preview
    .getByRole('row')
    .filter({ hasText: 'Cuaderno profesional' });
  const amount = page.getByRole('textbox', { name: 'Importe *', exact: true });
  await expect(firstRow.getByRole('cell').nth(1)).toHaveText('00127');
  await expect(firstRow.getByRole('cell').nth(4)).toHaveText('$1,245.00');
  await expect(
    preview
      .getByRole('columnheader', { name: 'Importe', exact: true })
      .locator('div'),
  ).toHaveCSS('justify-content', 'end');
  await expect(firstRow.getByRole('cell').nth(4).locator('div')).toHaveCSS(
    'justify-content',
    'end',
  );
  const numericEdges = await preview.locator('tr').evaluateAll((rows) =>
    rows.map((row) =>
      [...row.querySelectorAll('th, td')].slice(3, 5).map((cell) => {
        const content = cell.querySelector('div');
        if (!content) throw new Error('The numeric cell template is missing');
        const range = document.createRange();
        range.selectNodeContents(content);
        return range.getBoundingClientRect().right;
      }),
    ),
  );
  for (const edges of numericEdges.slice(1)) {
    edges.forEach((edge, index) =>
      expect(Math.abs(edge - numericEdges[0][index])).toBeLessThanOrEqual(1),
    );
  }
  const selection = page.getByRole('checkbox', {
    name: 'Seleccionar Cuaderno profesional',
    exact: true,
  });
  await selection.focus();
  await selection.press('Enter');
  await expect(selection).toBeChecked();
  await amount.fill('2,500.75');
  await page
    .getByRole('button', { name: 'Aplicar cambios', exact: true })
    .press('Enter');
  await expect(firstRow.getByRole('cell').nth(4)).toHaveText('$2,500.75');
  await expect(selection).toBeChecked();
  for (const invalid of ['-12.50', '1.999', '12,34.50', '']) {
    await amount.fill(invalid);
    await page
      .getByRole('button', { name: 'Aplicar cambios', exact: true })
      .click();
    await expect(
      page.getByText(
        'Escribe un importe válido, no negativo y con hasta dos decimales.',
        { exact: true },
      ),
    ).toBeVisible();
    await expect(firstRow.getByRole('cell').nth(4)).toHaveText('$2,500.75');
  }
  await amount.fill('0');
  await page
    .getByRole('button', { name: 'Aplicar cambios', exact: true })
    .click();
  await expect(firstRow.getByRole('cell').nth(4)).toHaveText('$0.00');
  await page.getByRole('button', { name: 'Restablecer', exact: true }).click();
  await expect(firstRow.getByRole('cell').nth(4)).toHaveText('$1,245.00');
  await expect(selection).toBeChecked();
  const downloaded = page.waitForEvent('download');
  await page
    .getByRole('button', { name: 'Descargar código fuente', exact: true })
    .click();
  const download = await downloaded;
  expect(download.suggestedFilename()).toBe('alineacion-contenido-tablas.txt');
  const path = await download.path();
  if (!path) throw new Error('The pattern source download is missing');
  const source = await readFile(path, 'utf8');
  expect(source).toContain('BmbTablesComponent');
  expect(source).toContain('@ti-tecnologico-de-monterrey-oficial/ds-ng');
  await page.setViewportSize({ width: 390, height: 844 });
  const [mobilePreview, mobileEditor, mobileGuide] = await Promise.all([
    previewCard.boundingBox(),
    editorCard.boundingBox(),
    guideCard.boundingBox(),
  ]);
  if (!mobilePreview || !mobileEditor || !mobileGuide)
    throw new Error('The mobile table layout is missing');
  expect(mobileEditor.y).toBeGreaterThanOrEqual(
    mobilePreview.y + mobilePreview.height,
  );
  expect(mobileGuide.y).toBeGreaterThanOrEqual(
    mobileEditor.y + mobileEditor.height,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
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
