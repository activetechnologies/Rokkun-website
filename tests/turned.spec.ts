/** After a phone is turned, Chrome on an iPhone can keep the old height in the units svh and lvh (Akshay, 26 Dec 2026: the banner "becomes shorter").
    A simulated phone has right units, so the test writes the sideways heights into the styles and expects the banner to fill the upright screen all the same. */
import { expect, test } from '@playwright/test';

const paths = ['/', '/ai-transformation/ai-strategy', '/tech-startups/ai-engineering', '/about/our-story', '/industries'];
const phone = { isMobile: true, hasTouch: true, reducedMotion: 'reduce' } as const, up = { width: 402, height: 714 }, side = { width: 744, height: 340 };
const banner = 'main section >> nth=0';

for (const path of paths) test(`${path}: the banner fills the screen when the browser kept the height from before the turn`, async ({ browser }) => {
  const context = await browser.newContext({ viewport: up, ...phone });
  const page = await context.newPage();
  await page.route(/\.(css|js)$|\/[a-z-]*$/, async (route) => {
    const answer = await route.fetch();
    await route.fulfill({ response: answer, body: (await answer.text()).replaceAll('100svh', '340px').replaceAll('100lvh', '402px').replace("'position:absolute;visibility:hidden;width:0;height:100' + u", "'position:absolute;height:' + { svh: '340px', lvh: '402px' }[u]") });
  });
  await page.goto(path);
  await page.setViewportSize(side); await page.waitForTimeout(300); await page.setViewportSize(up);
  await expect.poll(async () => Math.round((await page.locator(banner).boundingBox())!.height)).toBeGreaterThanOrEqual(up.height);
  // the next page in the same tab opens with the old height too
  await page.goto(path);
  await expect.poll(async () => Math.round((await page.locator(banner).boundingBox())!.height)).toBeGreaterThanOrEqual(up.height);
  await context.close();
});

test('turning the phone four times changes no height, and the guard stays out of the way', async ({ browser }) => {
  for (const path of paths) {
    const context = await browser.newContext({ viewport: up, ...phone });
    const page = await context.newPage();
    await page.goto(path);
    const height = async () => Math.round((await page.locator(banner).boundingBox())!.height);
    await page.waitForTimeout(400);
    const first = await height();
    for (const size of [side, up, side, up]) { await page.setViewportSize(size); await page.waitForTimeout(350); }
    await expect.poll(height, path).toBe(first);
    await expect(page.locator('[data-tall]')).toHaveCount(0);
    await context.close();
  }
});

test('the code for a turned phone is not fetched before the first turn, and never on a computer', async ({ browser }) => {
  for (const device of [{ viewport: up, ...phone }, { viewport: { width: 1440, height: 900 } }]) {
    const context = await browser.newContext(device);
    const page = await context.newPage();
    const fetched: string[] = [];
    page.on('request', (r) => { if (/\/turned\./.test(r.url())) fetched.push(r.url()); });
    await page.goto('/');
    await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
    await page.setViewportSize({ ...device.viewport, height: device.viewport.height - 90 }); // the browser's bars or a keyboard
    await page.waitForTimeout(400);
    expect(fetched).toEqual([]);
    await page.setViewportSize(device.viewport.width > 1000 ? { width: 1200, height: 800 } : side);
    await page.waitForTimeout(400);
    expect(fetched).toHaveLength(device.viewport.width > 1000 ? 0 : 1);
    await context.close();
  }
});
