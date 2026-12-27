/** Phones: the banner's words fade as it scrolls away and are whole again at the top, also after the cookie card (Akshay, 26 Dec 2026). */
import { devices, expect, test } from '@playwright/test';

test.use({ reducedMotion: 'no-preference', viewport: { width: 390, height: 760 }, isMobile: true, hasTouch: true, userAgent: devices['iPhone 15'].userAgent });

for (const [path, banner] of [['/', '.hero .w'], ['/ai-transformation/ai-strategy', '.pk-hx']] as const) {
  test(`${path}: the banner's words come back`, async ({ page }) => {
    await page.goto(path);
    const words = page.locator(banner), go = (top: number) => page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
    await expect(words).toHaveCSS('opacity', '1');
    // never the browser's own scroll effect: on an iPhone it could stay at its end
    expect(await words.evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
    await go(500);
    await expect.poll(() => words.evaluate((e) => +getComputedStyle(e).opacity)).toBeLessThan(0.9);
    await go(1e6);
    await expect(words).toHaveCSS('opacity', '0.1');
    await page.locator('[data-ck-open]:visible').click();
    await page.locator('.ckq [data-ck=yes]').click();
    await go(0);
    await expect(words).toHaveCSS('opacity', '1');
    await expect(words).toHaveCSS('transform', 'none');
  });
}
