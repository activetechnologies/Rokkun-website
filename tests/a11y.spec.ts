/**
 * Accessibility: axe-core with the WCAG 2.2 AA rule set on every page at desktop and phone width.
 * The approved pages came in with some issues (tests/baselines/a11y.json, by page, width and rule). A test fails when a
 * page gains a new issue. After fixing old ones, refresh the list with: UPDATE_A11Y=1 npm run test:a11y
 */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';
import { pages, widths } from './pages';

const BASE = path.join(import.meta.dirname, 'baselines/a11y.json');
const base: Record<string, number> = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : {};
const OUT_DIR = path.join(import.meta.dirname, 'baselines/a11y-run');

for (const w of widths) {
  for (const p of pages) {
    test(`${p.path} meets WCAG 2.2 AA at ${w.name}`, async ({ page }) => {
      await page.setViewportSize({ width: w.width, height: w.height });
      await page.goto(p.path, { waitUntil: 'load' });
      await page.waitForTimeout(800);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const now: Record<string, number> = {};
      for (const v of r.violations) now[`${p.path} @${w.name} :: ${v.id}`] = v.nodes.length;
      if (process.env.UPDATE_A11Y) {
        fs.mkdirSync(OUT_DIR, { recursive: true });
        fs.writeFileSync(path.join(OUT_DIR, `${p.id}-${w.name}.json`), JSON.stringify(now));
        return;
      }
      const fresh = Object.entries(now).filter(([k, n]) => n > (base[k] ?? 0))
        .map(([k, n]) => `${k}: ${n} (was ${base[k] ?? 0}) ${r.violations.find((v) => k.endsWith(v.id))?.help}`);
      expect(fresh, 'new accessibility issues').toEqual([]);
    });
  }
}
