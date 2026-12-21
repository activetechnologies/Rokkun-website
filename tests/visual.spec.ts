/**
 * Visual regression: the first screen of every page at desktop and phone width.
 * After an approved design change, update the pictures with: npm run test:visual -- --update-snapshots
 */
import { test, expect } from '@playwright/test';
import { pages, widths } from './pages';

for (const w of widths) {
  for (const p of pages) {
    test(`${p.path} looks as approved at ${w.name}`, async ({ page }) => {
      await page.setViewportSize({ width: w.width, height: w.height });
      await page.goto(p.path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      const name = (p.path === '/' ? 'home' : p.path.slice(1).replace(/\//g, '__')) + `-${w.name}.png`;
      await expect(page).toHaveScreenshot(name);
    });
  }
}
