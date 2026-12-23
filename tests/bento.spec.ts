/**
 * What we build bento, desktop focus view: picking another box from the list beside the open box swaps the content
 * with one short fade. Nothing may fade out again afterwards (it used to blink a second time at 0.6s).
 */
import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'no-preference' });
const PAGES = ['ai-engineering', 'data-engineering', 'devops-and-cloud-engineering', 'qa-engineering', 'forward-deployment-engineering', 'remote-engineering-teams'];

for (const p of PAGES) {
  test(`${p}: switching boxes in the focus view does not blink`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/tech-startups/${p}`);
    const host = page.locator('#rk-bento');
    await host.scrollIntoViewIfNeeded();
    await page.locator('#rk-bento article.t').first().click();
    await page.waitForTimeout(1200);
    for (const k of [4, 2]) {
      const dips = await page.evaluate(async (k) => {
        const root = document.getElementById('rk-bento')!.shadowRoot!;
        (root.querySelectorAll('article.t')[k] as HTMLElement).click();
        const low: number[] = []; const t0 = performance.now();
        await new Promise<void>((res) => { (function f() { const now = performance.now() - t0;
          const o = root.querySelector('article.t.open .x-o') as HTMLElement, c = root.querySelector('.t.cur') as HTMLElement;
          if (now > 400 && ((o && +getComputedStyle(o).opacity < 0.95) || (c && +getComputedStyle(c).opacity < 0.95))) low.push(Math.round(now));
          if (now < 1300) requestAnimationFrame(f); else res(); })(); });
        return low;
      }, k);
      expect(dips, 'content faded again after the switch').toEqual([]);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('#rk-bento .bg.focus')).toHaveCount(0);
  });
}
