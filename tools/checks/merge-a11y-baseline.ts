/** Joins the per-page results of `UPDATE_A11Y=1 npm run test:a11y` into tests/baselines/a11y.json. */
import fs from 'node:fs';
import path from 'node:path';
const dir = path.resolve(import.meta.dirname, '../../tests/baselines/a11y-run');
const all: Record<string, number> = {};
for (const f of fs.readdirSync(dir)) Object.assign(all, JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
fs.writeFileSync(path.join(dir, '../a11y.json'), JSON.stringify(Object.fromEntries(Object.entries(all).sort()), null, 2) + '\n');
fs.rmSync(dir, { recursive: true });
console.log(`a11y baseline: ${Object.values(all).reduce((a, b) => a + b, 0)} known issues on ${Object.keys(all).length} page/rule pairs`);
