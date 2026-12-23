/** The footer lists every page of the site once, and LinkedIn appears once. */
import { test, expect } from '@playwright/test';
import { routes } from '../src/config/routes';

test('the footer links to every page, and to LinkedIn once', async ({ page }) => {
  await page.goto('/about/our-story');
  const paths = await page.locator('footer a').evaluateAll((l) => l.map((a) => new URL((a as HTMLAnchorElement).href).pathname.replace(/\/$/, '') || '/'));
  for (const r of routes.filter((r) => r.status !== 'system')) expect(paths.filter((p) => p === r.path), r.path).toHaveLength(1);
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
  const heights: number[] = [];
  for (const path of ['/', '/about/our-story', '/contact', '/privacy', '/ai-transformation/ai-strategy']) {
    await page.goto(path);
    heights.push(Math.round((await page.locator('footer .rf-map').boundingBox())!.height));
    const last = await page.locator('footer .rf-copy, footer .rf-office, footer .rf-legal a').evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); }));
    expect(Math.max(...last) - Math.min(...last), path).toBeLessThanOrEqual(1);
  }
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(2);
});
