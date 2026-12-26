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

/* Akshay, 26 Dec 2026: pulled past its end, the page showed an empty white area under the footer */
for (const colorScheme of ['light', 'dark'] as const) for (const path of ['/', '/ai-transformation/ai-strategy', '/tech-startups/ai-engineering', '/digital-twins/operations', '/contact']) {
  test(`${path}, ${colorScheme}: the page below the footer has the colour the footer ends in`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(path);
    // Safari takes the body's plain colour first, Chrome that of the page
    const ground = () => page.evaluate(() => { const [a, b] = [document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor); return a === b || !document.documentElement.classList.contains('at-end') ? a : `different: ${a} ${b}`; });
    const above = await ground();
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(page.locator('html')).toHaveClass(/\bat-end\b/);
    const [r, g, b] = (await ground()).match(/\d+/g)!.map(Number);
    await page.waitForTimeout(700);
    const edge = await page.evaluate(async (png) => {
      const img = new Image(); img.src = `data:image/png;base64,${png}`; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = 1;
      const x = c.getContext('2d')!; x.drawImage(img, 0, -(img.height - 1)); return [...x.getImageData(0, 0, img.width, 1).data];
    }, (await page.screenshot()).toString('base64'));
    let off = 0;
    for (let i = 0; i < edge.length; i += 4) off = Math.max(off, Math.abs(edge[i] - r), Math.abs(edge[i + 1] - g), Math.abs(edge[i + 2] - b));
    expect(off, 'the last line of the footer and the page below it').toBeLessThanOrEqual(6);
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('html')).not.toHaveClass(/\bat-end\b/);
    expect(await ground(), 'the top of the page keeps its colour').toBe(above);
    await context.close();
  });
}
