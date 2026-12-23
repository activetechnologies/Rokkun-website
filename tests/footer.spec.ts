/** The footer lists every page of the site once, and LinkedIn appears once. */
import { test, expect } from '@playwright/test';
import { routes } from '../src/config/routes';

test('the footer links to every page, and to LinkedIn once', async ({ page }) => {
  await page.goto('/about/our-story');
  const paths = await page.locator('footer a').evaluateAll((l) => l.map((a) => new URL((a as HTMLAnchorElement).href).pathname.replace(/\/$/, '') || '/'));
  for (const r of routes.filter((r) => r.status !== 'system')) expect(paths.filter((p) => p === r.path), r.path).toHaveLength(1);
  await expect(page.locator('footer a[href*="linkedin.com"]')).toHaveCount(1);
  await expect(page.locator('footer a[aria-current=page]')).toHaveText('Our story');
});

test('footer groups fold on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/our-story');
  const group = page.locator('footer .rf-g').nth(1), link = group.locator('a').first();
  await expect(link).toBeHidden();
  await group.locator('.rf-b').click();
  await expect(link).toBeVisible();
});
