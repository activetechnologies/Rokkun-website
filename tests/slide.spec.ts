/** Every switch slides: the slab and the blue line glide from the old choice to the new one (docs/STYLE.md, "Every switch slides"; ds/st-slide.js). */
import { expect, test, type Page } from '@playwright/test';
import { pages, widths } from './pages';

/** Rows whose mark is not a slab or a line that belongs to one choice. */
const NOT = '.up,.uh-sb'; // bars that show an amount; bars that fill one after another

/** Chooses another item in every switch in view and names those in which nothing glides; then what is left behind when they have arrived. */
const slides = (page: Page) => page.evaluate(async (not) => {
  const ITEM = '[role=tab],[role=radio],button[aria-pressed],.stb-t,.pwm-t';
  const wait = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
  const isOn = (e: Element) => (e.matches('.stb-t,.pwm-t') ? e.classList.contains('on') : ['aria-selected', 'aria-checked', 'aria-pressed'].some((a) => e.getAttribute(a) === 'true'));
  const clear = (c: string) => c === 'transparent' || c.endsWith(', 0)');
  const marked = (on: Element, off: Element) => {
    const line = (['::before', '::after'] as const).some((at) => { const c = getComputedStyle(on, at), h = parseFloat(c.height); return c.content !== 'none' && c.display !== 'none' && c.position === 'absolute' && h >= 1.5 && h <= 3; })
      || [...on.children].some((i) => i.tagName === 'I' && getComputedStyle(i).position === 'absolute' && (i as HTMLElement).offsetHeight === 2);
    return line || (!clear(getComputedStyle(on).backgroundColor) && clear(getComputedStyle(off).backgroundColor));
  };
  const rows = new Map<Element, HTMLElement[]>();
  for (const e of document.querySelectorAll<HTMLElement>(`main :is(${ITEM})`)) {
    const row = e.closest('.stb,.pwm-tb,[role=tablist],[role=radiogroup],[role=group]');
    if (row && e.checkVisibility()) rows.set(row, [...(rows.get(row) ?? []), e]);
  }
  const still: string[] = [], left: string[] = [];
  let count = 0;
  for (const [row, items] of rows) {
    const on = items.find(isOn), off = items.filter((e) => !isOn(e)).pop();
    if (!on || !off || row.matches(not) || (row.matches('.stb') && innerWidth <= 980) || !row.checkVisibility()) continue;
    const [a, b] = items.map((e) => e.getBoundingClientRect());
    const wraps = row.matches('.ug-t') || Math.abs(a.top - b.top) < 4;
    if (!wraps || !marked(on, off)) continue; // a list one under the other marks its choice with the colour of the name
    count += 1;
    const name = `#${row.closest('section')?.id} .${row.className}`;
    (off.matches('button') ? off : off.querySelector('button')!).click();
    await Promise.resolve();
    const ghost = row.querySelector('.st-slide');
    if (!ghost || !ghost.getAnimations().length) still.push(name);
    await wait(650);
    if (row.querySelector('.st-slide') || items.some((e) => e.isConnected && (e.style.zIndex || e.style.overflow))) left.push(name);
  }
  return { still, left, count };
}, NOT);

for (const w of widths) {
  test.describe(w.name, () => {
    test.use({ viewport: { width: w.width, height: w.height } });
    for (const { path } of pages.filter((p) => p.parent !== 'guides')) {
      test(`${path}: every switch slides`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.goto(path);
        await page.waitForTimeout(300);
        const { still, left } = await slides(page);
        expect(still, 'nothing glides from the old choice to the new one').toEqual([]);
        expect(left, 'something is left behind after the glide').toEqual([]);
      });
    }
  });
}

test('the currency of the calculator slides', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/insights/guides/digital-twin-cost');
  const row = page.locator('.gd-cur>div');
  await row.locator('label:not(:has(:checked))').last().click();
  await expect(row.locator('.st-slide')).toHaveCount(1, { timeout: 450 });
  await expect(row.locator('.st-slide')).toHaveCount(0);
});

test('fast choices end on the last one, and with less motion nothing moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/tech-startups/remote-engineering-teams');
  const row = page.locator('.tmx-seg').filter({ visible: true }), tabs = row.locator('[role=tab]');
  for (const i of [1, 2, 3, 0, 2]) await tabs.nth(i).click({ noWaitAfter: true });
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  expect(await row.locator('.st-slide').count()).toBeLessThanOrEqual(2);
  await expect(row.locator('.st-slide')).toHaveCount(0);
  await expect(tabs.nth(2)).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await tabs.nth(0).click();
  await expect(row.locator('.st-slide')).toHaveCount(0);
});
