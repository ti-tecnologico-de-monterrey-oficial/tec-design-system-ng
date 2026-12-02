// Real browser, DOM and PDF with simulated Figma and a loopback story server.
import assert from 'node:assert/strict';
import {
  mkdtemp,
  readFile,
  writeFile,
  rm,
  mkdir,
  rename,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, relative, isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import { browserOptions } from './browser.mjs';
import { makeReport } from '../../.agents/skills/design-audit/scripts/report.mjs';

const { values } = parseArgs({
  options: { 'keep-report': { type: 'boolean', default: false } },
});
const temp = await mkdtemp(join(tmpdir(), 'qa-smoke-'));
const generated = [];
const markup = (color) =>
  `<qa-fixture style="display:block;width:180px;background:${color};padding:16px;font:20px Arial;color:black"><span>QA fixture</span></qa-fixture>`;
let scenario = 'differences';
const server = createServer((req, res) => {
  if (req.url === '/index.json') {
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        entries: {
          'qa--default': {
            id: 'qa--default',
            title: 'DEMO LOCAL - Figma simulado / QA',
            name: 'Default',
            type: 'story',
            componentPath: 'qa-fixture.component.ts',
          },
        },
      }),
    );
  } else {
    res.setHeader('Content-Type', 'text/html');
    res.end(
      `<div id="storybook-root">${markup(scenario === 'clean' ? 'blue' : 'red')}${scenario === 'gallery' ? markup('blue') : ''}</div>`,
    );
  }
});
try {
  const browser = await chromium.launch({
    ...(await browserOptions()),
    headless: true,
  });
  let image;
  try {
    const page = await browser.newPage();
    await page.setContent(markup('blue'));
    image = (await page.locator('qa-fixture').screenshot()).toString('base64');
  } finally {
    await browser.close();
  }
  const node = {
    id: '1:2',
    type: 'COMPONENT',
    name: 'QA fixture',
    layoutMode: 'VERTICAL',
    absoluteBoundingBox: { x: 0, y: 0, width: 212, height: 55 },
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    fills: [{ type: 'SOLID', color: { r: 0, g: 0, b: 1 } }],
    children: [
      {
        id: '1:3',
        type: 'TEXT',
        name: 'Label',
        characters: 'QA fixture',
        absoluteBoundingBox: { x: 16, y: 16, width: 90, height: 23 },
        style: { fontSize: 20, fontWeight: 400 },
        fills: [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }],
      },
    ],
  };
  const preload = join(temp, 'figma-fixture.mjs');
  await writeFile(
    preload,
    `const data = ${JSON.stringify({ version: 'offline-fixture', nodes: { '1:2': { document: node } } })};
globalThis.fetch = async (input) => {
  const url = new URL(input);
  if (url.href.startsWith('https://api.figma.com/v1/files/Smoke/nodes?')) return Response.json(data);
  if (url.href.startsWith('https://api.figma.com/v1/images/Smoke?')) return Response.json({ images: { '1:2': 'https://fixture.invalid/render.png' } });
  if (url.href === 'https://fixture.invalid/render.png') return new Response(Buffer.from(${JSON.stringify(image)}, 'base64'));
  throw new Error('Unexpected external request in offline fixture');
};`,
  );
  await new Promise((done, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', done);
  });
  const storybook = `http://127.0.0.1:${server.address().port}/?path=/story/qa--default`;
  for (const mode of ['differences', 'clean', 'gallery']) {
    scenario = mode;
    const result = await new Promise((done, reject) => {
      const child = spawn(
        process.execPath,
        [
          '--import',
          pathToFileURL(preload).href,
          'scripts/qa/audit.mjs',
          '--figma=https://www.figma.com/design/Smoke?node-id=1-2',
          `--storybook=${storybook}`,
        ],
        {
          env: { ...process.env, FIGMA_ACCESS_TOKEN: 'offline-fixture-only' },
          stdio: ['ignore', 'pipe', 'pipe'],
        },
      );
      let stdout = '',
        stderr = '';
      child.stdout.on('data', (chunk) => {
        stdout += chunk;
      });
      child.stderr.on('data', (chunk) => {
        stderr += chunk;
      });
      const timer = setTimeout(() => {
        child.kill();
        reject(new Error('Smoke timeout'));
      }, 45000);
      child.on('error', (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.on('close', (code) => {
        clearTimeout(timer);
        done({ code, stdout, stderr });
      });
    });
    assert.ok(
      result.stdout.includes('summaryFile'),
      result.stderr || result.stdout,
    );
    const summary = JSON.parse(result.stdout);
    const directory = dirname(summary.summaryFile);
    const rel = relative(resolve('dist/design-audit'), directory);
    assert.ok(
      rel &&
        !isAbsolute(rel) &&
        rel !== '..' &&
        !rel.startsWith('../') &&
        !rel.startsWith('..\\'),
      'Generated output must stay in the audit directory',
    );
    generated.push(directory);
    assert.equal(summary.version, 'offline-fixture');
    assert.equal(summary.codeConnect.publishedMappingVerified, false);
    if (mode === 'differences') {
      assert.equal(result.code, 1, result.stdout);
      assert.ok(summary.findings > 0);
      assert.ok(
        summary.cases.some((item) =>
          item.evidence.some((finding) => finding.expected && finding.actual),
        ),
      );
      assert.equal(
        (await readFile(summary.pdf)).subarray(0, 5).toString(),
        '%PDF-',
      );
      if (values['keep-report']) {
        const destination = resolve(
          'outputs/qa-demo',
          new Date().toISOString().replace(/[:.]/g, '-'),
        );
        await mkdir(destination, { recursive: true });
        const pdf = join(destination, 'Demostracion_QA.pdf');
        const summaryFile = join(destination, 'resultado.json');
        const demoBrowser = await chromium.launch({
          ...(await browserOptions()),
          headless: true,
        });
        try {
          const page = await demoBrowser.newPage({
            viewport: { width: 1280, height: 600 },
          });
          await page.setContent(markup('red'));
          const actualImage = await page.locator('qa-fixture').screenshot();
          await makeReport(
            await demoBrowser.newPage(),
            {
              node,
              version: 'offline-fixture (Figma simulado)',
              entry: { title: 'DEMO LOCAL - Figma simulado', name: 'QA' },
              figmaUrl: '#referencia-simulada',
              storyUrl: '#historia-local-de-prueba',
              expectedImage: Buffer.from(image, 'base64'),
              actualImage,
              findings: summary.cases.flatMap((item) => item.evidence ?? []),
              tolerance: { numeric: 1 },
              viewport: { width: 1280, height: 600 },
            },
            destination,
          );
          await rename(join(destination, 'reporte.pdf'), pdf);
        } finally {
          await demoBrowser.close();
        }
        await writeFile(
          summaryFile,
          JSON.stringify(
            {
              ...summary,
              demonstration: true,
              note: 'Figma simulado; DOM y PDF reales. No valida Bamboo ni la conexión MCP.',
              pdf,
              summaryFile,
            },
            null,
            2,
          ),
        );
        console.log(
          JSON.stringify(
            {
              demonstration: true,
              pdf,
              summaryFile,
              findings: summary.findings,
            },
            null,
            2,
          ),
        );
      }
    } else if (mode === 'clean') {
      assert.equal(result.code, 0, result.stdout);
      assert.equal(summary.findings, 0);
      assert.equal(summary.pdf, null);
    } else {
      assert.equal(result.code, 2, result.stdout);
      assert.equal(summary.status, 'parcial');
      assert.equal(summary.cases.length, 2);
      assert.ok(summary.cases.every((item) => item.status === 'pendiente'));
    }
    assert.equal(
      JSON.parse(await readFile(summary.summaryFile, 'utf8')).status,
      summary.status,
    );
    console.log(`Offline smoke ${mode}: OK (exit ${result.code}).`);
  }
} finally {
  server.closeAllConnections();
  await new Promise((done) => server.close(done));
  await rm(temp, { recursive: true, force: true });
  for (const directory of generated)
    await rm(directory, { recursive: true, force: true });
}
