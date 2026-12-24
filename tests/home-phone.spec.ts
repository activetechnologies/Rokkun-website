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
    await expect(open.locator('h3')).toHaveText('Prove it on live work.');
    await expect(steps.nth(2)).toHaveAttribute('aria-current', 'true');
    await page.locator('.mwx').click();
    await expect(open.locator('h3')).toHaveText('Scale what works.');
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
    await expect(page.locator('#work .se.vis h3')).toHaveText('A CRM the firm owns, in place of one it rented.');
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
  await who.locator('ul').evaluate((u) => scrollTo({ top: u.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
  await expect(figures).toHaveText([/^19\s*\+$/, /^9\.2\s*\/10$/, /^100\s*\+$/]);
  await page.close();
});

test('a tap on a figure draws its gradient line, one at a time', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto('/');
  for (const row of ['.say .gr > ul > li', '.why .fx > li']) {
    const cells = page.locator(row);
    const line = (k: number) => cells.nth(k).evaluate((x) => { const s = getComputedStyle(x, '::after'); return s.transform === 'none' ? 1 : new DOMMatrix(s.transform).a; });
    await expect(cells).toHaveCount(3);
    expect(await line(0)).toBe(0);
    await cells.nth(0).tap();
    await expect.poll(() => line(0)).toBe(1);
    await cells.nth(2).tap();
    await expect.poll(() => line(2)).toBe(1);
    await expect.poll(() => line(0)).toBe(0);
  }
  await page.close();
});
