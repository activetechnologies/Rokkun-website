/**
 * The menu, clicked the way people click: the mouse is held about 350ms on each link (real presses take 80 to 350ms).
 * Every link in every desktop panel must open its page. Also: moving diagonally across another tab to a link keeps
 * the panel, and keyboard focus moving out of the menu closes it.
 */
import { test, expect, type Page } from '@playwright/test';
import { navigation } from '../src/content/site/navigation';

/** Every page is in the studio theme (assets/ds/st-nav.js); a full page and the page not found, whose assets are linked differently. */
const LOOKS = [['full page', '/ai-transformation/put-ai-to-work'], ['page not found', '/404']] as const;

async function go(page: Page, START: string) {
  // a page may still be settling (layout loader) when the next navigation starts; one retry covers it
  await page.goto(START, { waitUntil: 'load' }).catch(() => page.goto(START, { waitUntil: 'load' }));
  await page.waitForTimeout(300);
}

async function openPanel(page: Page, i: number) {
  const tr = page.locator('#rk-hd button.tr').nth(i);
  await tr.hover();
  await expect(tr).toHaveAttribute('aria-expanded', 'true');
  return tr;
}

for (const [look, start] of LOOKS) {
  test(`every desktop menu link opens its page with a slow click, ${look}`, async ({ page }) => {
    test.setTimeout(300_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    const panels = await page.locator('#rk-hd button.tr').count();
    const failures: string[] = [];
    let tried = 0;
    for (let i = 0; i < panels; i++) {
      await go(page, start);
      await openPanel(page, i);
      const hrefs = await page.locator('.dd.on .pn.on a[href^="/"]:visible').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
      for (let k = 0; k < hrefs.length; k++) {
        await go(page, start);
        await openPanel(page, i);
        const a = page.locator('.dd.on .pn.on a[href^="/"]:visible').nth(k);
        const href = hrefs[k];
        // mark this document: a link to the page we are on already matches the address, so wait for a fresh document too
        await page.evaluate(() => { (window as unknown as { stale: boolean }).stale = true; });
        await a.hover();
        await page.mouse.down();
        await page.waitForTimeout(350);
        await page.mouse.up();
        tried++;
        try {
          await page.waitForURL((u) => u.pathname === href.split('#')[0], { timeout: 4000 });
          if (!href.includes('#')) await page.waitForFunction(() => !('stale' in window) && document.readyState === 'complete', undefined, { timeout: 4000 });
        } catch {
          failures.push(`panel ${i + 1}: ${href}`);
        }
      }
    }
    expect(tried).toBeGreaterThan(20);
    expect(failures).toEqual([]);
  });

  test(`moving diagonally across another tab keeps the open panel, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    const second = await openPanel(page, 1);
    const first = page.locator('#rk-hd button.tr').nth(0);
    const b2 = (await second.boundingBox())!, b1 = (await first.boundingBox())!;
    // pass over the first tab on the way down-left, as a hand does
    await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2);
    await page.mouse.move(b1.x + b1.width - 4, b1.y + b1.height - 4, { steps: 3 });
    await page.mouse.move(b1.x + b1.width - 4, b1.y + b1.height + 60, { steps: 3 });
    await expect(second).toHaveAttribute('aria-expanded', 'true');
  });

  test(`a click on a menu name keeps the menu that pointing at it has opened, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    const names = page.locator('#rk-hd button.tr');
    for (let i = 0; i < await names.count(); i++) {
      const tr = await openPanel(page, i);
      for (let k = 0; k < 2; k++) {
        await tr.click();
        await page.waitForTimeout(400); // longer than the menu waits before it closes
        await expect(tr).toHaveAttribute('aria-expanded', 'true');
      }
    }
    await page.mouse.move(720, 890);
    await expect(page.locator('#rk-hd button.tr[aria-expanded=true]'), 'moving away closes it').toHaveCount(0);
  });

  test(`Enter on a menu name opens and closes the menu, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    const tr = page.locator('#rk-hd button.tr').first();
    await tr.focus();
    for (const open of ['true', 'false']) { await page.keyboard.press('Enter'); await expect(tr).toHaveAttribute('aria-expanded', open); }
  });

  test(`a second tap on a menu name closes the menu on a wide touch screen, ${look}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1366, height: 1024 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await go(page, start);
    const tr = page.locator('#rk-hd button.tr').first();
    for (const open of ['true', 'false']) { await tr.tap(); await page.waitForTimeout(400); await expect(tr).toHaveAttribute('aria-expanded', open); }
    await context.close();
  });

  test(`keyboard focus leaving the menu closes it, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    const tr = page.locator('#rk-hd button.tr').first();
    await tr.focus();
    await page.keyboard.press('ArrowDown');
    await expect(tr).toHaveAttribute('aria-expanded', 'true');
    await page.locator('footer a').first().focus();
    await expect(tr).toHaveAttribute('aria-expanded', 'false');
  });

  // one test per width: crossing 981px reloads the page, which would race with the next navigation
  const industries = navigation.ind.map(([name]) => name);
  const insights = [...industries, 'Case studies', 'White papers', 'Guides'];

  test(`Insights lists every industry, case studies and white papers on desktop, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await go(page, start);
    await openPanel(page, 2);
    // on desktop the menu shows case studies, white papers and guides as boxes of their own
    await expect(page.locator('.dd.on .pn.on .it-t')).toHaveText(industries);
    for (const name of ['Case studies', 'White papers', 'Guides']) await expect(page.locator('.dd.on .pn.on').getByText(name, { exact: true })).toBeVisible();
    await openPanel(page, 0);
    await expect(page.locator('.dd.on .pn.on').getByText('Industries')).toHaveCount(0);
  });

  test(`Insights lists every industry, case studies and white papers on phone, ${look}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await go(page, start);
    await page.locator('#rk-hd #mb').click();
    await page.locator('#rk-hd .p1', { hasText: 'Insights' }).click();
    await expect(page.locator('#rk-hd .l2 .it-t')).toHaveText(insights);
  });
}
