import { readdir, readFile, access } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { figmaLink } from '../../.agents/skills/design-audit/scripts/compare.mjs';
import { options, usage } from './options.mjs';

// Read metadata as text; never execute templates during discovery.
export async function codeConnectPlan(design, root = process.cwd()) {
  const directory = resolve(root, 'code-connect-batch');
  const files = await readdir(directory).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const mappings = [];
  for (const file of files
    .filter((name) => name.endsWith('.figma.ts'))
    .sort()) {
    const text = await readFile(resolve(directory, file), 'utf8');
    const url = text.match(/^\/\/\s*url=(.+)$/m)?.[1]?.trim();
    if (!url) continue;
    let target;
    try {
      target = figmaLink(url);
    } catch {
      continue;
    }
    if (target.fileKey !== design.fileKey || target.nodeId !== design.nodeId)
      continue;
    const source = text.match(/^\/\/\s*source=(.+)$/m)?.[1]?.trim();
    const rel = source ? relative(root, resolve(root, source)) : null;
    const inside =
      rel !== null &&
      !isAbsolute(rel) &&
      rel !== '..' &&
      !rel.startsWith('../') &&
      !rel.startsWith('..\\');
    const sourceExists =
      inside &&
      (await access(resolve(root, source)).then(
        () => true,
        () => false,
      ));
    mappings.push({
      file: `code-connect-batch/${file}`,
      url: target.url,
      component: text.match(/^\/\/\s*component=(.+)$/m)?.[1]?.trim() ?? null,
      source: inside ? source : null,
      sourceExists: Boolean(sourceExists),
    });
  }
  return {
    figmaUrl: design.url,
    fileKey: design.fileKey,
    nodeId: design.nodeId,
    status: mappings.length ? 'local-mapping-found' : 'no-exact-local-mapping',
    publishedMappingVerified: false,
    mappings,
    next: 'Consultar Figma MCP y confirmar nodo, variante y fuente. Un mapping local no prueba su publicación. No ampliar el alcance a padres o hermanos.',
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    const input = options(undefined, { plan: true });
    console.log(
      input.help
        ? usage
        : JSON.stringify(await codeConnectPlan(input.design), null, 2),
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
