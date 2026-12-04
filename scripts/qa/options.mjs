import { parseArgs } from 'node:util';
import {
  figmaLink,
  storyLink,
} from '../../.agents/skills/design-audit/scripts/compare.mjs';

export const usage = `QA de diseño (sin prompts)
  npm exec nx run qa-design:plan -- --figma="URL"
  npm exec nx run qa-design:audit -- --figma="URL" --storybook="URL"

plan lee los mappings locales sin credenciales.
audit requiere FIGMA_ACCESS_TOKEN y una historia individual de Storybook local.
--help muestra esta ayuda. Las credenciales nunca van en argumentos.`;

export function options(args = process.argv.slice(2), { plan = false } = {}) {
  const { values } = parseArgs({
    args,
    options: {
      figma: { type: 'string' },
      storybook: { type: 'string' },
      help: { type: 'boolean', default: false },
    },
  });
  if (values.help) return { help: true };
  if (!values.figma) throw new Error('Falta --figma con node-id.');
  const design = figmaLink(values.figma);
  if (plan) return { design };
  if (!values.storybook)
    throw new Error('Falta --storybook con una historia individual.');
  const story = storyLink(values.storybook);
  if (!story.id || story.docs)
    throw new Error(
      'Selecciona una historia individual, no la documentación ni la portada de Storybook.',
    );
  return { design, story };
}
