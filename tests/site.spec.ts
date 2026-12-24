/** Behaviour on every page: no script errors, the right layout for the width, one navigation, menu opens on phone. */
import { test, expect } from '@playwright/test';
import { pages, widths } from './pages';

for (const w of widths) {
  for (const p of pages) {
    test(`${p.path} works at ${w.name}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource.*fonts/.test(m.text())) errors.push(m.text()); });
      await page.setViewportSize({ width: w.width, height: w.height });
      await page.goto(p.path, { waitUntil: 'load' });
      await page.waitForTimeout(800);
      expect(errors, 'script errors').toEqual([]);
      const hasLayouts = await page.locator('template#rk-vd').count();
      const small = await page.locator('template#rk-vp').count() ? 'p' : 'm'; // the MOVE pages have a layout made for phones
      if (hasLayouts) await expect(page.locator('html')).toHaveClass(new RegExp(`\\bv-${w.width > 980 ? 'd' : small}\\b`));
      await expect(page.locator('#rk-hd')).toBeVisible();
      await expect(page.locator('h1:visible')).toHaveCount(1);
      // no sideways scroll
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
}

test('phone menu opens and its links lead to real pages', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tech-startups/ai-engineering');
  const btn = page.locator('#mb');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  const sheet = page.locator('.sh.on');
  await expect(sheet).toBeVisible();
  const hrefs = await sheet.locator('a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')!.split('#')[0]))]);
  expect(hrefs.length).toBeGreaterThan(10);
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
});

test('desktop menu opens a panel', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about/our-story');
  const tr = page.locator('#rk-hd button.tr').first();
  await tr.click();
  await expect(tr).toHaveAttribute('aria-expanded', 'true');
});

test('review mode collects comments and copies them as one batch', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about/our-story?review');
  const bar = page.locator('#rk-review');
  await bar.getByRole('button', { name: 'Comment', exact: true }).click();
  await page.locator('h1').first().click();
  await bar.locator('textarea').fill('Make this heading shorter');
  await bar.getByRole('button', { name: 'Save comment' }).click();
  await bar.getByRole('button', { name: 'Copy all' }).click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('## /about/our-story');
  expect(text).toContain('1. Make this heading shorter');
  expect(text).toMatch(/desktop at 1440px/);
});

test('review mode is off without ?review', async ({ page }) => {
  await page.goto('/about/our-story');
  await expect(page.locator('#rk-review')).toHaveCount(0);
});

test('nothing on a page is highlighted as an unconfirmed fact', async ({ page }) => {
  await page.goto('/about/our-story?review');
  await expect(page.locator('#rk-review')).toHaveCount(1);
  await expect(page.locator('mark')).toHaveCount(0);
});
