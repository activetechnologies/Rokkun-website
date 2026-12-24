/** The homepage on phones: For tech startups and the case studies change in place, and the page never moves by itself. */
import { expect, test, type Page } from '@playwright/test';

const height = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);

for (const [width, tall] of [[320, 640], [390, 844], [430, 932]] as const) {
  test(`homepage at ${width}px: every choice opens in place`, async ({ page }) => {
    await page.setViewportSize({ width, height: tall });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const start = await height(page);

    for (const k of [2, 1, 0]) {
      const name = page.locator('.trt h3 button').nth(k);
      await name.click();
      await expect(name).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('.trt .trl:visible')).toHaveCount(1);
      await expect(page.locator('.trt').nth(k).locator('a.lk')).toBeVisible();
    }

    const tabs = page.locator('#work .pg');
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
  const at = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.sg-r')!).transform).e);
  const first = await at();
  await expect.poll(at).toBeLessThan(first - 5);
  await page.close();
});

test('with motion on, every part of the phone homepage is shown once it is reached', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto('/');
  const end = await height(page);
  for (let y = 0; y < end; y += 500) { await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y); await page.waitForTimeout(120); }
  await expect(page.locator('.pre')).toHaveCount(0);
  expect(await height(page)).toBe(end);
  await page.close();
});

test('Who we are: the figures count up and end on their real value', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto('/');
  const who = page.locator('#who'), figures = who.locator('.fc b');
  const go = (part: number) => who.evaluate((s: HTMLElement, p) => scrollTo({ top: s.offsetTop + p * (s.offsetHeight - innerHeight), behavior: 'instant' }), part);
  await go(0);
  await expect(figures.nth(2)).toHaveText(/^0\s*\+$/);
  await go(1);
  await expect(figures).toHaveText([/^19\s*\+$/, /^9\.2\s*\/10$/, /^100\s*\+$/]);
  await page.close();
});
