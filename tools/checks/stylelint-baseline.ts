/**
 * Runs Stylelint and fails only on problems that are not in the baseline.
 * The approved page CSS came in with known issues (tools/checks/baselines/stylelint.json); they are kept as approved
 * so the pages look exactly as signed off. A new or changed file must not add any.
 * Usage: npm run lint:css            Update the baseline after fixing old issues: npm run lint:css -- --update
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const BASE = path.join(import.meta.dirname, 'baselines/stylelint.json');
let raw = '';
try {
  raw = execFileSync('npx', ['stylelint', 'assets/**/*.css', '--formatter', 'json'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
} catch (e) {
  // Stylelint exits 2 when it finds problems and may print the report on stderr.
  const err = e as { stdout?: string; stderr?: string };
  raw = err.stdout?.trim().startsWith('[') ? err.stdout : (err.stderr ?? '');
}
const results = JSON.parse(raw || '[]') as { source: string; warnings: { rule: string; text: string; line: number }[] }[];
const now: Record<string, number> = {};
const where: Record<string, string[]> = {};
for (const r of results) {
  const file = path.relative(ROOT, r.source).replace(/\.[0-9a-f]{8,}\./, '.');
  for (const w of r.warnings) {
    const k = `${file} :: ${w.rule}`;
    now[k] = (now[k] ?? 0) + 1;
    (where[k] ??= []).push(`${file}:${w.line} ${w.text}`);
  }
}
if (process.argv.includes('--update')) {
  fs.writeFileSync(BASE, JSON.stringify(Object.fromEntries(Object.entries(now).sort()), null, 2) + '\n');
  console.log(`stylelint baseline updated: ${Object.values(now).reduce((a, b) => a + b, 0)} known issues`);
  process.exit(0);
}
const base: Record<string, number> = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : {};
const fresh = Object.keys(now).filter((k) => now[k] > (base[k] ?? 0));
const total = Object.values(now).reduce((a, b) => a + b, 0);
if (fresh.length) {
  console.error('Stylelint found new problems:\n' + fresh.flatMap((k) => where[k]).map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
console.log(`stylelint: OK (${total} known issues in approved CSS, none new)`);
