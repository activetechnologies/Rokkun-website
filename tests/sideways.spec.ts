/** Phones held sideways and opened foldables (Akshay, 26 Dec 2026): wide and low screens have a layout of their own, also after the phone is turned. */
import { expect, test, type Page } from '@playwright/test';
import { pages } from './pages';

const low = { viewport: { width: 744, height: 340 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' as const };
const ready = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200); };

for (const { path } of pages) test(`${path}: held sideways the first screen holds its button, nothing moves sideways, and nothing floats over the page but the way on`, async ({ browser }) => {
  for (const viewport of [{ width: 667, height: 325 }, { width: 744, height: 340 }, { width: 932, height: 380 }]) {
    const context = await browser.newContext({ ...low, viewport });
    const page = await context.newPage();
    await ready(page, path);
    const found = await page.evaluate(() => {
      const first = document.querySelector('main section'), button = first && !first.querySelector('form') && [...first.querySelectorAll<HTMLElement>('a.btn')].find((b) => b.offsetHeight);
      return { wide: document.documentElement.scrollWidth - innerWidth, end: button ? button.getBoundingClientRect().bottom + scrollY : 0 };
    });
    expect(found.wide, `${viewport.width}px`).toBeLessThanOrEqual(0);
    expect(found.end, `${viewport.width}x${viewport.height}: the button of the banner`).toBeLessThanOrEqual(viewport.height);
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight * 0.4, behavior: 'instant' }));
    await page.waitForTimeout(400);
    const bars = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.dk.il,.abd,.pk-dock,.qt')].filter((b) => b.offsetHeight && getComputedStyle(b).visibility === 'visible').map((b) => Math.round(b.getBoundingClientRect().bottom)));
    for (const end of bars) expect(end, 'Get in touch and Chapters stand in the header').toBeLessThanOrEqual(52);
    await context.close();
  }
});

for (const turned of [false, true]) test(`homepage ${turned ? 'turned while it is open' : 'opened sideways'}: steps and startup offers are tabs, words stand beside their part`, async ({ browser }) => {
  const context = await browser.newContext({ ...low, ...(turned && { viewport: { width: 390, height: 664 } }) });
  const page = await context.newPage();
  await ready(page, '/');
  if (turned) { await page.setViewportSize(low.viewport); await page.waitForTimeout(500); }
  const steps = page.locator('.ent .mwn button');
  expect(new Set(await steps.evaluateAll((all) => all.map((b) => Math.round(b.getBoundingClientRect().top)))).size, 'the steps stand in one row').toBe(1);
  await steps.nth(2).click();
  await expect(steps.nth(2)).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('.ent .mwc>li').nth(2)).toHaveCSS('visibility', 'visible');
  const offers = page.locator('.sta .trn');
  expect(new Set(await offers.evaluateAll((all) => all.map((b) => Math.round(b.getBoundingClientRect().top)))).size, 'the offers stand in one row').toBe(1);
  await offers.nth(1).locator('button').click();
  await expect(page.locator('.sta .trl').nth(1)).toBeVisible();
  await expect(page.locator('.sta .trl').nth(0)).toBeHidden();
  const inside = await page.evaluate(() => { const box = document.querySelector('.sta .tr')!.getBoundingClientRect(), open = document.querySelector('.sta .on>.trl')!.getBoundingClientRect(); return Math.round(open.bottom - box.bottom); });
  expect(inside, 'the open offer keeps its own room').toBeLessThanOrEqual(0);
  const beside = await page.evaluate(() => (['.why .wyh', '.why .wyl'] as const).map((q) => Math.round(document.querySelector(q)!.getBoundingClientRect().top)));
  expect(Math.abs(beside[0] - beside[1]), 'the reasons beside their headline').toBeLessThan(80);
  await context.close();
});

test('an opened foldable: the whole footer line is on the screen', async ({ browser }) => {
  for (const width of [884, 861, 768]) {
    const context = await browser.newContext({ ...low, viewport: { width, height: 768 } });
    const page = await context.newPage();
    await ready(page, '/');
    const right = await page.locator('footer .rf-legal').evaluate((l) => Math.max(...[...l.querySelectorAll('a,button')].map((x) => x.getBoundingClientRect().right)));
    expect(right, `${width}px`).toBeLessThanOrEqual(width);
    await context.close();
  }
});

for (const width of [768, 884]) test(`an opened foldable, ${width}px: the way to the next page stands beside the bar with all its words`, async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width, height: 800 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await page.goto('/ai-transformation/ai-strategy');
  await page.evaluate(() => document.querySelector('footer.fz')!.scrollIntoView({ behavior: 'instant' }));
  const box = page.locator('.nxp.on');
  await expect(box).toBeVisible();
  await expect.poll(() => box.evaluate((n) => {
    const outer = n.getBoundingClientRect(); const link = [...n.querySelectorAll('a,button')].find((x) => x.getClientRects().length)!;
    const words = document.createRange(); words.selectNodeContents(link); const w = words.getBoundingClientRect();
    return w.top >= outer.top && w.bottom <= outer.bottom && w.left >= outer.left && w.right <= outer.right && outer.left >= 0;
  })).toBe(true);
  await page.close();
});
