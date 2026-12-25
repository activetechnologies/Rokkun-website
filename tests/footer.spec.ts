/** The footer lists every page of the site once, and LinkedIn appears once. */
import { test, expect } from '@playwright/test';
import { routes } from '../src/config/routes';

test('the footer links to every page, and to LinkedIn once', async ({ page }) => {
  await page.goto('/about/our-story');
  const paths = await page.locator('footer a').evaluateAll((l) => l.map((a) => new URL((a as HTMLAnchorElement).href).pathname.replace(/\/$/, '') || '/'));
  /* one case study is reached from the case studies page and one guide from the Guides page, not from the footer */
  for (const r of routes.filter((r) => r.status !== 'system' && r.parent !== 'case-studies' && !r.id.startsWith('guide-'))) expect(paths.filter((p) => p === r.path), r.path).toHaveLength(1);
  await expect(page.locator('footer a[href*="linkedin.com"]')).toHaveCount(1);
  await expect(page.locator('footer a[aria-current=page]')).toHaveText('Our story');
  await expect(page.locator('footer form')).toHaveCount(0);
});

test('footer groups fold on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/our-story');
  const group = page.locator('footer .rf-g').nth(1), link = group.locator('a').first();
  await expect(link).toBeHidden();
  await group.locator('.rf-b').click();
  await expect(link).toBeVisible();
});

test('the footer looks the same on every kind of page, with the last row on one line', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // pages in the studio theme (docs/STYLE.md) have their own, newer footer spacing: compare each page with its own kind
  const heights: Record<string, number[]> = {};
  for (const path of ['/', '/about/our-story', '/contact', '/privacy', '/ai-transformation/ai-strategy']) {
    await page.goto(path);
    const kind = await page.locator('.fmk').count() ? 'studio' : 'first theme';
    (heights[kind] ??= []).push(Math.round((await page.locator('footer .rf-map').boundingBox())!.height));
    const last = await page.locator('footer .rf-copy, footer .rf-office, footer .rf-legal a').evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); }));
    expect(Math.max(...last) - Math.min(...last), path).toBeLessThanOrEqual(1);
  }
  for (const [kind, all] of Object.entries(heights)) expect(Math.max(...all) - Math.min(...all), kind).toBeLessThanOrEqual(2);
});
