import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { sanitizeTranslation } from './sanitizeTranslation.mjs';

const I18N = resolve(import.meta.dirname, '../src/i18n');
const DOWNLOADS = join(I18N, 'download_translations');

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const source = readJson(join(I18N, 'crowdin/ui.json'));

for (const locale of readdirSync(DOWNLOADS)) {
  const file = join(DOWNLOADS, locale, 'ui.json');
  const { sanitized, problems } = sanitizeTranslation(source, readJson(file));
  for (const { key, problem } of problems) {
    console.log(`::warning::${locale}: "${key}" ${problem}, English is used instead`);
  }
  writeFileSync(file, `${JSON.stringify(sanitized, null, 2)}\n`);
}
