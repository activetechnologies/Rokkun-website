/** The MOVE pages on a phone held sideways (docs/STYLE.md, "Phones held sideways"): AI strategy so far. Overlaps and cut words are measured in sideways.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

const PATH = '/ai-transformation/ai-strategy', upright = { width: 402, height: 714 };
const phone = { isMobile: true, hasTouch: true };
const open = async (page: Page) => { await page.goto(PATH); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200); };
const heights = (page: Page) => page.evaluate(() => [...document.querySelectorAll('main section,footer.fz')].map((s) => Math.round(s.getBoundingClientRect().height)));

test('no other screen uses the files, and turned back the page is as before', async ({ browser }) => {
  for (const [width, height, touch] of [[402, 714, true], [768, 1024, true], [884, 768, true], [744, 340, false], [1440, 900, false]] as const) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' }), page = await context.newPage();
    const asked: string[] = []; page.on('request', (r) => { if (/st-sideways[^/]*\.js/.test(r.url())) asked.push(r.url()); });
    await open(page);
    const links = page.locator('link[href*="st-sideways"]');
    await expect(links).toHaveCount(2);
    expect(await links.evaluateAll((l) => l.map((x) => matchMedia((x as HTMLLinkElement).media).matches)), `${width}x${height}`).toEqual([false, false]);
    expect(asked, `${width}x${height}`).toEqual([]);
    if (width === 402) {
      const first = await heights(page);
      await page.setViewportSize({ width: 744, height: 340 }); await expect(page.locator('.pk-cs .pick')).toHaveCount(1);
      await page.setViewportSize(upright); await page.waitForTimeout(500);
      expect(await heights(page)).toEqual(first);
      await expect(page.locator('.pk-cs :is(.pick,[role=button])')).toHaveCount(0);
    }
    await context.close();
  }
});

/* a choice, where to tap on it, and how many there are */
const PARTS = [['.figures', '.pk-t', 3, 30], ['.ph-st', '.pk-t', 3, 30], ['.letters', '.pk-t', 4, 20], ['.names', '.pk-t', 4, 20], ['.pk-sh', '.pk-sn button', 3, 30], ['.ph-ld', '.pk-t', 5, 30], ['.pk-cs', 'h3', 4, 30]] as const;
for (const [width, height] of [[667, 325], [744, 340], [874, 334], [874, 402]]) test(`${width} by ${height}: the banner fits, the bar stands in the header, every part fits under it and every choice shows all of its words`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: upright, reducedMotion: 'reduce' }), page = await context.newPage();
  await open(page); await page.setViewportSize({ width, height }); await expect(page.locator('.pk-cs .pick')).toHaveCount(1);
  const button = (await page.locator('.pk-hero .btn').boundingBox())!;
  expect(button.y + button.height).toBeLessThanOrEqual(height);
  for (const [part, tab, count, x] of PARTS) for (let k = 0; k < count; k++) {
    /* a turn upwards first: the row with the next page goes, as it does under a finger */
    await page.locator(part).evaluate((p) => { const y = p.getBoundingClientRect().top + scrollY - 56; scrollTo({ top: y + 40, behavior: 'instant' }); }); await page.waitForTimeout(60);
    await page.locator(part).evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 56, behavior: 'instant' })); await page.waitForTimeout(60);
    if (k) await page.locator(part).locator(tab).nth(k).tap({ position: { x, y: 14 } });
    await page.waitForTimeout(250);
    const found = await page.locator(part).evaluate((p) => {
      const room = p.getBoundingClientRect(), out: string[] = [];
      if (room.height > innerHeight - 52) out.push(`${Math.round(room.height)}px high`);
      const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const from = n.parentElement!; if (!n.textContent!.trim() || from.closest('.rk-pop,.figures .pk-t,.pk-lt') || !from.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
        const range = document.createRange(); range.selectNodeContents(n); const b = range.getBoundingClientRect();
        if (b.bottom > room.bottom + 1 || b.right > room.right + 1 || b.top < room.top - 1) out.push(n.textContent!.trim().slice(0, 30));
      }
      return out;
    });
    expect(found, `${part} ${k}`).toEqual([]);
  }
  const bar = (await page.locator('.pk-dock').boundingBox())!; expect(bar.y + bar.height).toBeLessThanOrEqual(52);
  await context.close();
});

test('a swipe opens the next figure, sheet and reason; Chapters opens its list', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 744, height: 340 }, reducedMotion: 'reduce' }), page = await context.newPage();
  await open(page); await expect(page.locator('.pk-cs .pick')).toHaveCount(1);
  const finger = await context.newCDPSession(page);
  for (const [part, on] of [['.figures', '.pk-t:nth-child(2)[aria-current=true]'], ['.letters', '.pk-t:nth-child(2)[aria-current=true]'], ['.pk-sh', '.pk-s:nth-child(2).on'], ['.pk-cs', 'li:nth-child(2).pick']]) {
    await page.locator(part).evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' })); await page.waitForTimeout(200);
    const at = (type: string, x?: number) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 200 }] } as never);
    await at('touchStart', 420); for (let x = 400; x >= 180; x -= 20) await at('touchMove', x); await at('touchEnd');
    await expect(page.locator(part).locator(on), part).toHaveCount(1);
  }
  await page.waitForTimeout(500); /* the tap that ends a swipe is not one */
  await page.locator('.pk-dc').tap(); await expect(page.locator('.pk-dl')).toBeVisible();
  await context.close();
});
