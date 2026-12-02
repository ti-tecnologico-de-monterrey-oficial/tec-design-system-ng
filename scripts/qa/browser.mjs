import { access } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

export async function browserOptions() {
  if (process.env.DESIGN_AUDIT_CHROME_PATH)
    return { executablePath: process.env.DESIGN_AUDIT_CHROME_PATH };
  try {
    await access(chromium.executablePath());
    return {};
  } catch {}
  for (const path of [
    process.env.PROGRAMFILES &&
      join(process.env.PROGRAMFILES, 'Google/Chrome/Application/chrome.exe'),
    process.env['PROGRAMFILES(X86)'] &&
      join(
        process.env['PROGRAMFILES(X86)'],
        'Microsoft/Edge/Application/msedge.exe',
      ),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean)) {
    try {
      await access(path);
      return { executablePath: path };
    } catch {}
  }
  throw new Error(
    'Falta navegador. Configura DESIGN_AUDIT_CHROME_PATH o instala Chromium de Playwright.',
  );
}
