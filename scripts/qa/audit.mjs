import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { options, usage } from './options.mjs';
import { codeConnectPlan } from './code-connect.mjs';
import { browserOptions } from './browser.mjs';
import { requestFigma } from '../../.agents/skills/design-audit/scripts/figma-client.mjs';
import {
  selectedFigmaNode,
  discoverScopeVariants,
  collapseIdenticalVariants,
  associateVariants,
} from '../../.agents/skills/design-audit/scripts/discovery.mjs';
import { auditMode } from '../../.agents/skills/design-audit/scripts/scope.mjs';
import {
  waitForStoryReady,
  renderedComponents,
  componentHandle,
  readDom,
} from '../../.agents/skills/design-audit/scripts/capture.mjs';
import { compareInterior } from '../../.agents/skills/design-audit/scripts/compare.mjs';
import {
  makeReport,
  makeBatchReport,
} from '../../.agents/skills/design-audit/scripts/report.mjs';

async function main() {
  const input = options();
  if (input.help) {
    console.log(usage);
    return;
  }
  const token = process.env.FIGMA_ACCESS_TOKEN;
  if (!token)
    throw new Error(
      'Falta FIGMA_ACCESS_TOKEN en entorno o .env. La conexión OAuth de MCP no se transfiere al proceso Node.',
    );
  const { design, story } = input;
  const tolerance = Number(process.env.AUDIT_TOLERANCE_PX ?? 1);
  if (!Number.isFinite(tolerance) || tolerance < 0 || tolerance > 100)
    throw new Error('AUDIT_TOLERANCE_PX debe estar entre 0 y 100.');
  const data = await requestFigma(
    `files/${design.fileKey}/nodes`,
    { ids: design.nodeId },
    token,
    { timeoutMs: 60000 },
  );
  const selected = selectedFigmaNode(data, design.nodeId);
  const variants = collapseIdenticalVariants(
    discoverScopeVariants(selected, selected.name),
  );
  const plan = await codeConnectPlan(design);
  const browser = await chromium.launch({
    ...(await browserOptions()),
    headless: true,
  });
  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const response = await context.request.get(
      new URL('index.json', story.base).href,
      { timeout: 30000 },
    );
    if (!response.ok())
      throw new Error(
        `Storybook index HTTP ${response.status()}. Revisa acceso y compilación.`,
      );
    const source = (await response.json()).entries?.[story.id];
    if (!source || source.type !== 'story')
      throw new Error('La historia individual no existe en index.json.');
    const entry = { ...source, auditMode: auditMode(source, selected) };
    const url = new URL('iframe.html', story.base);
    for (const [key, value] of Object.entries({
      id: story.id,
      viewMode: 'story',
      args: story.args,
      globals: story.globals,
    }))
      if (value) url.searchParams.set(key, value);
    const page = await context.newPage();
    await page.goto(url.href, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
    await waitForStoryReady(page);
    const roots = await renderedComponents(page, entry);
    if (!roots.length)
      throw new Error('No hay instancias visibles para medir.');
    const cases = [];
    for (let i = 0; i < roots.length; i++) {
      const unit = { ...entry, unitIndex: i, caseId: `${story.id}:${i}` };
      cases.push(
        ...(roots.length > 1
          ? [
              {
                entry: unit,
                reason:
                  'Galería con varias instancias: confirmar variante y estado por instancia antes de medir.',
                status: 'pendiente',
              },
            ]
          : variants.length === 1
            ? [{ entry: unit, variant: variants[0] }]
            : associateVariants(variants, [unit])),
      );
    }
    for (const root of roots) await root.dispose();
    const out = resolve(
      'dist/design-audit',
      new Date().toISOString().replace(/[:.]/g, '-'),
    );
    await mkdir(out, { recursive: true });
    const reportPage = await context.newPage();
    const sections = [];
    for (const item of cases) {
      item.storyUrl = url.href;
      if (!item.variant) {
        item.status = 'pendiente';
        continue;
      }
      try {
        const node = item.variant.node;
        const bounds = node.absoluteBoundingBox;
        if (
          !bounds ||
          bounds.width <= 0 ||
          bounds.height <= 0 ||
          bounds.width > 8000 ||
          bounds.height > 8000
        )
          throw new Error('Dimensiones de referencia no soportadas.');
        await page.setViewportSize({
          width:
            entry.auditMode === 'component'
              ? 1280
              : Math.max(320, Math.ceil(bounds.width)),
          height: Math.max(600, Math.ceil(bounds.height)),
        });
        await page.goto(url.href, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });
        await waitForStoryReady(page);
        await page.addStyleTag({
          content:
            '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}',
        });
        const root = await componentHandle(page, item.entry);
        try {
          await root.scrollIntoViewIfNeeded();
          const measured = compareInterior(
            node,
            await readDom(root, entry.auditMode),
            tolerance,
            { mode: entry.auditMode },
          );
          Object.assign(item, {
            findings: measured.findings.length,
            pending: measured.pending.length,
            checkedProperties: measured.checkedProperties,
            evidence: measured.findings,
            pendingLayers: measured.pending,
            viewport: page.viewportSize(),
          });
          if (!measured.checkedProperties) {
            item.status = 'sin mediciones';
            continue;
          }
          item.status = measured.findings.length
            ? 'diferencias'
            : 'sin diferencias detectadas';
          if (!measured.findings.length) continue;
          const renders = await requestFigma(
            `images/${design.fileKey}`,
            { ids: node.id, format: 'png', scale: '1' },
            token,
            { timeoutMs: 60000 },
          );
          const imageUrl = renders.images?.[node.id];
          if (!imageUrl || new URL(imageUrl).protocol !== 'https:')
            throw new Error('Sin render Figma para el PDF.');
          const imageResponse = await fetch(imageUrl, {
            signal: AbortSignal.timeout(60000),
          });
          if (!imageResponse.ok)
            throw new Error(`Render HTTP ${imageResponse.status}.`);
          const report = await makeReport(
            reportPage,
            {
              node,
              version: data.version,
              entry: item.entry,
              figmaUrl: design.url,
              storyUrl: url.href,
              expectedImage: Buffer.from(await imageResponse.arrayBuffer()),
              actualImage: await root.screenshot({ animations: 'disabled' }),
              ...measured,
              tolerance: { numeric: tolerance },
              viewport: page.viewportSize(),
            },
            out,
            { fragment: true },
          );
          sections.push(report.html);
        } finally {
          await root.dispose();
        }
      } catch (error) {
        item.status = 'error';
        item.reason = error.message
          .split('\n')[0]
          .replace(/https?:\/\/\S+/g, '[URL]');
      }
    }
    const unused = variants.filter(
      (v) => !cases.some((c) => c.variant?.node.id === v.node.id),
    );
    if (sections.length)
      await makeBatchReport(
        reportPage,
        {
          cases,
          unused,
          sections,
          figmaUrl: design.url,
          version: data.version,
        },
        out,
      );
    const pending =
      cases.length === 0 ||
      unused.length > 0 ||
      cases.some(
        (c) => !c.checkedProperties || c.pending || c.status === 'error',
      );
    const findings = cases.reduce((n, c) => n + (c.findings ?? 0), 0);
    const summary = {
      status: pending
        ? 'parcial'
        : findings
          ? 'diferencias'
          : 'sin diferencias detectadas',
      measuredWith: 'Figma REST + Playwright (no MCP)',
      figmaUrl: design.url,
      storyUrl: url.href,
      version: data.version,
      codeConnect: plan,
      findings,
      unusedReferences: unused.map((v) => v.node.id),
      cases: cases.map(({ entry: e, variant, ...rest }) => ({
        storyId: e.id,
        unitIndex: e.unitIndex,
        nodeId: variant?.node.id,
        ...rest,
      })),
      pdf: sections.length ? join(out, 'reporte.pdf') : null,
    };
    await writeFile(
      join(out, 'summary.json'),
      JSON.stringify(summary, null, 2),
    );
    console.log(
      JSON.stringify(
        { ...summary, summaryFile: join(out, 'summary.json') },
        null,
        2,
      ),
    );
    process.exitCode = pending ? 2 : findings ? 1 : 0;
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(
    `QA bloqueado: ${error.message.split('\n')[0].replace(/https?:\/\/\S+/g, '[URL]')}`,
  );
  process.exitCode = 2;
});
