import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { options } from './options.mjs';
import { codeConnectPlan } from './code-connect.mjs';

const figma = 'https://www.figma.com/design/QAFile?node-id=6-4892';
const storybook =
  'http://localhost:4400/?path=/story/button--primary&args=disabled:true&globals=theme:dark';

test('normaliza enlaces y conserva args y globals', () => {
  const input = options(['--figma', figma, '--storybook', storybook]);
  assert.equal(input.design.nodeId, '6:4892');
  assert.equal(input.story.id, 'button--primary');
  assert.equal(input.story.args, 'disabled:true');
  assert.equal(input.story.globals, 'theme:dark');
});

test('rechaza entradas ambiguas y argumentos de secretos antes de conectar', () => {
  assert.throws(() => options([]), /Falta --figma/);
  assert.throws(() => options(['--figma', figma]), /Falta --storybook/);
  assert.throws(
    () => options(['--figma', figma, '--storybook', 'http://localhost:4400/']),
    /historia individual/,
  );
  assert.throws(
    () =>
      options([
        '--figma',
        figma,
        '--storybook',
        'http://localhost:4400/?path=/docs/button--docs',
      ]),
    /historia individual/,
  );
  assert.throws(() => options(['--token', 'secret']), /Unknown option/);
  assert.deepEqual(options(['--help']), { help: true });
});

test('resuelve solo archivo y nodo exactos, verifica fuentes y no ejecuta templates', async () => {
  const root = await mkdtemp(join(tmpdir(), 'qa-code-connect-'));
  try {
    await mkdir(join(root, 'code-connect-batch'));
    await mkdir(join(root, 'src'));
    await writeFile(join(root, 'src/button.ts'), 'export class Button {}');
    const mapping = (url, source) =>
      `// url=${url}\n// source=${source}\n// component=Button\nthrow new Error('NEVER EXECUTE');\n`;
    for (const [name, url, source] of [
      ['Button', figma, 'src/button.ts'],
      ['OtherFile', figma.replace('QAFile', 'OtherFile'), 'src/button.ts'],
      ['OtherNode', figma.replace('6-4892', '6-4893'), 'src/button.ts'],
      ['Broken', figma, 'src/missing.ts'],
      ['Escape', figma, '../outside.ts'],
    ])
      await writeFile(
        join(root, `code-connect-batch/${name}.figma.ts`),
        mapping(url, source),
      );
    const result = await codeConnectPlan(
      options(['--figma', figma], { plan: true }).design,
      root,
    );
    assert.equal(result.mappings.length, 3);
    assert.equal(result.publishedMappingVerified, false);
    assert.equal(
      result.mappings.find((m) => m.file.endsWith('/Button.figma.ts'))
        .sourceExists,
      true,
    );
    assert.equal(
      result.mappings.find((m) => m.file.endsWith('/Broken.figma.ts'))
        .sourceExists,
      false,
    );
    assert.equal(
      result.mappings.find((m) => m.file.endsWith('/Escape.figma.ts')).source,
      null,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('un checkout sin mappings no inventa una asociación', async () => {
  const root = await mkdtemp(join(tmpdir(), 'qa-empty-'));
  try {
    const result = await codeConnectPlan(
      options(['--figma', figma], { plan: true }).design,
      root,
    );
    assert.deepEqual(result.mappings, []);
    assert.equal(result.status, 'no-exact-local-mapping');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('audit --help termina sin navegador ni prompts', () => {
  const result = spawnSync(
    process.execPath,
    ['scripts/qa/audit.mjs', '--help'],
    { encoding: 'utf8', timeout: 15000 },
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /QA de diseño/);
});

test('audit devuelve bloqueo 2 sin esperar entrada si falta un enlace', () => {
  const result = spawnSync(process.execPath, ['scripts/qa/audit.mjs'], {
    encoding: 'utf8',
    timeout: 15000,
  });
  assert.equal(result.status, 2, result.stderr);
  assert.match(result.stderr, /Falta --figma/);
});
