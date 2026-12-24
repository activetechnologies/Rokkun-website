/**
 * Choosing something never moves the page (docs/STYLE.md): on desktop, every tab is clicked and the page must keep its height.
 * Also: each page has one main region, so a screen reader can jump to the content.
 */
import { test, expect } from '@playwright/test';
import { pages } from './pages';

/** Lists that get shorter on purpose: filtering the open roles. */
const FILTERS = '#roles';

for (const p of pages) {
  test(`${p.path} keeps still when a tab is chosen`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(p.path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('main')).toHaveCount(1);
    await page.waitForTimeout(400);
    const moved = await page.evaluate(async (filters) => {
      const out: string[] = [];
      const tabs = [...document.querySelectorAll<HTMLElement>('section [role=tab], section button[aria-pressed]')].filter((t) => !t.closest(filters) && !t.closest('form'));
      for (const tab of tabs) {
        if (!tab.checkVisibility() || tab.ariaSelected === 'true') continue;
        const before = document.documentElement.scrollHeight;
        tab.click();
        await new Promise((r) => setTimeout(r, 260));
        const by = document.documentElement.scrollHeight - before;
        if (Math.abs(by) > 3) out.push(`#${tab.closest('section')?.id} "${tab.textContent?.trim().slice(0, 40)}" moves the page by ${by}px`);
      }
      return out;
    }, FILTERS);
    expect(moved).toEqual([]);
  });
}
