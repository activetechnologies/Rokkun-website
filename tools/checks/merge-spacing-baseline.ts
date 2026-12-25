/** Joins the parts written by `UPDATE_SPACING=1 playwright test tests/spacing.spec.ts` into tests/baselines/spacing.json, one section per line. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = 'test-results/spacing';
const all: Record<string, Record<string, number[]>> = {};
for (const f of readdirSync(dir)) Object.assign(all, JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')));
const keys = Object.keys(all).sort();
const page = (k: string) => `  ${JSON.stringify(k)}: {\n${Object.entries(all[k]).map(([id, v]) => `    ${JSON.stringify(id)}: ${JSON.stringify(v)}`).join(',\n')}\n  }`;
writeFileSync('tests/baselines/spacing.json', `{\n${keys.map(page).join(',\n')}\n}\n`);
console.log(`Recorded ${keys.length} pages and screens.`);
