/** The homepage on phones: MOVE, For tech startups and the case studies change in place, and the page never moves by itself. */
import { expect, test, type Page } from '@playwright/test';

const height = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);

for (const [width, tall] of [[320, 640], [390, 844], [430, 932]] as const) {
  test(`homepage at ${width}px: every choice opens in place`, async ({ page }) => {
    await page.setViewportSize({ width, height: tall });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const start = await height(page);

    const steps = page.locator('.mwn button'), open = page.locator('.mwc > li.vis');
    await steps.nth(2).click();
    await expect(open).toHaveCount(1);
    await expect(open.locator('h3')).toHaveText('Prove the value of AI.');
    await expect(steps.nth(2)).toHaveAttribute('aria-current', 'true');
    await page.locator('.mwx').click();
    await expect(open.locator('h3')).toHaveText('Roll it out, team by team.');
    await expect(page.locator('.mwx')).toContainText('Back to Measure');

    for (const k of [2, 1, 0]) {
      const name = page.locator('.trt h3 button').nth(k);
      await name.click();
      await expect(name).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('.trt .trl:visible')).toHaveCount(1);
      await expect(page.locator('.trt').nth(k).locator('a.lk')).toBeVisible();
    }

    const tabs = page.locator('#work .pg'), story = page.locator('#work .fr');
    expect((await tabs.boundingBox())!.y).toBeLessThan((await story.boundingBox())!.y);
    await tabs.locator('button').nth(1).click();
    await expect(page.locator('#work .se.vis h3')).toHaveText('The whole debt case on one screen.');
    await expect(page.locator('#work .se.vis')).toHaveCount(1);

    expect(await height(page), 'nothing below a choice may move').toBe(start);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('the logos keep moving after a finger has touched them', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto('/');
  const rows = page.locator('.sg-m');
  await rows.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200); // the page glides to the rows
  const box = (await rows.boundingBox())!;
  await page.touchscreen.tap(box.x + 100, box.y + 40);
  const at = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.sg-r span')!).transform).e);
  const first = await at();
  await expect.poll(at).toBeLessThan(first - 5);
  await page.close();
});

test('with motion on, every part of the phone homepage is shown once it is reached', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto('/');
  const end = await height(page);
  for (let y = 0; y < end; y += 500) { await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y); await page.waitForTimeout(120); }
  await expect(page.locator('.pre:visible')).toHaveCount(0);
  expect(await height(page)).toBe(end);
  await page.close();
});

test('Who we are scrolls freely and its figures end on their real value', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto('/');
  const who = page.locator('#who'), figures = who.locator('.fc b');
  await expect(figures.nth(2)).toHaveText(/^0\s*\+$/);
  expect(await who.evaluate((s: HTMLElement) => s.offsetHeight), 'no scene that holds the page').toBeLessThan(844);
  // half way up, the thousands count too: a figure with a comma is still a number
  await who.locator('ul').evaluate((u) => scrollTo({ top: u.getBoundingClientRect().top + scrollY - innerHeight * .85, behavior: 'instant' }));
  await expect(figures.nth(2)).toHaveText(/^[12],\d{3}\s*\+$/);
  await who.locator('ul').evaluate((u) => scrollTo({ top: u.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
  await expect(figures).toHaveText([/^19\s*\+$/, /^9\.2\s*\/10$/, /^3,500\s*\+$/]);
  await page.close();
});

test('a figure is not a button: a tap leaves it as it is', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto('/');
  for (const row of ['.say .gr > ul > li', '.why .fx > li']) {
    const cells = page.locator(row), look = () => cells.nth(0).evaluate((x) => [getComputedStyle(x).backgroundColor, getComputedStyle(x, '::after').transform].join());
    await expect(cells).toHaveCount(3);
    await cells.nth(0).scrollIntoViewIfNeeded();
    const before = await look();
    await cells.nth(0).tap(); await page.waitForTimeout(600);
    expect(await look()).toBe(before);
  }
  await page.close();
});

test('a sideways swipe turns the MOVE card, the case studies and the reasons', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  const page = await context.newPage(), cdp = await context.newCDPSession(page);
  await page.goto('/'); await page.waitForLoadState('load');
  const swipe = async (selector: string, dx: number, dy = 0) => {
    const box = page.locator(selector).first();
    await box.evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
    await page.waitForTimeout(900);
    const b = (await box.boundingBox())!, x = 195 - dx / 2, y = b.y + Math.min(b.height / 2, 90);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let k = 1; k <= 8; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * k) / 8, y: y + (dy * k) / 8 }] }); await page.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(700);
  };
  const ent = page.locator('#enterprise'), cases = page.locator('#work .pg button');
  await swipe('.mwc', -140); await expect(ent).toHaveAttribute('data-step', '1');
  await swipe('.mwc', 140); await expect(ent).toHaveAttribute('data-step', '0');
  await swipe('.mwc', 140); await expect(ent, 'it stops at the first').toHaveAttribute('data-step', '0');
  await swipe('.mwc', 10, -140); await expect(ent, 'up and down scrolls the page').toHaveAttribute('data-step', '0');
  await swipe('#work .fr', -140); await expect(cases.nth(1)).toHaveAttribute('aria-current', 'true');
  await swipe('#work .fr', 140); await expect(cases.nth(0)).toHaveAttribute('aria-current', 'true');
  await swipe('.wyl', -220); expect(await page.locator('.wyl').evaluate((e) => e.scrollLeft)).toBeGreaterThan(200);
  await context.close();
});

test('no bar: only a quiet Get in touch, blue when it is tapped. It opens the drawer, as the banner and the menu do', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', colorScheme });
    const page = await context.newPage(); await page.goto('/'); await page.waitForLoadState('load');
    const touch = page.locator('.qt'), fill = () => touch.evaluate((e) => getComputedStyle(e).backgroundImage), pop = page.locator('.ask-pop.on'), close = page.locator('.ask-pop .rk-pop-x');
    await expect(page.locator('.abd, .dk, .pk-dock')).toHaveCount(0);
    await expect(touch, 'not over the banner').toBeHidden();
    await page.locator('main a.btn[href="/contact"]').first().tap();
    await expect(pop, 'from the banner').toHaveCount(1); expect(await page.locator('.ask-pop form[data-step="1"] .btn').evaluate((e) => getComputedStyle(e).borderTopWidth), 'no edge from the browser').toBe('0px');
    await close.tap(); await expect(pop).toHaveCount(0);
    await page.evaluate(() => scrollTo({ top: 2400, behavior: 'instant' }));
    await expect(touch).toBeInViewport(); expect(await fill()).toBe('none');
    const box = (await touch.boundingBox())!; expect(box.height).toBeGreaterThanOrEqual(44); expect(box.width).toBeLessThan(180);
    expect(await touch.evaluate((e) => { (e as HTMLElement).click(); return getComputedStyle(e).backgroundImage; }), 'blue once tapped').toContain('gradient');
    await expect(pop).toHaveCount(1); await expect.poll(fill, 'quiet again').toBe('none');
    await close.tap(); await expect(pop).toHaveCount(0);
    await page.locator('#mb').tap(); await page.locator('.rk-gt:visible').last().tap();
    await expect(pop, 'from the menu').toHaveCount(1);
    await expect(page.locator('#mb'), 'the menu has closed').toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.documentElement.style.overflow), 'the page stands still behind it').toBe('hidden');
    await expect(page).toHaveURL(/\/$/);
    await context.close();
  }
});

test('an overview without chapters has the bar with Get in touch alone', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage(); await page.goto('/insights/guides');
  const bar = page.locator('.abd.solo'); await expect(bar).toBeHidden();
  await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' }));
  await expect(bar).toBeInViewport(); expect((await bar.boundingBox())!.width).toBe(366); expect((await bar.locator('.btn').boundingBox())!.width).toBeGreaterThan(340);
  await context.close();
});
