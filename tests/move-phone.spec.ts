/** The four MOVE pages on phones: every choice opens in place, the page never moves by itself, and tablets keep their own layout. */
import { expect, test, type Page } from '@playwright/test';

const paths = ['ai-strategy', 'prepare-your-data-and-systems', 'put-ai-to-work', 'run-and-scale'].map((p) => `/ai-transformation/${p}`);
const height = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);

for (const path of paths) {
  for (const [width, tall] of [[320, 640], [390, 844], [430, 932]] as const) {
    test(`${path} at ${width}px: every choice opens in place`, async ({ page }) => {
      await page.setViewportSize({ width, height: tall });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState('load');
      const start = await height(page);

      const wrong = await page.evaluate(() => {
        const out: string[] = [], tall = document.documentElement.scrollHeight;
        document.querySelectorAll<HTMLElement>('[data-deck]').forEach((deck, d) => {
          const tabs = deck.querySelectorAll<HTMLElement>(':scope > .pk-ts > .pk-t'), panels = deck.querySelectorAll(':scope > .pk-ps > .pk-p');
          [...tabs].map((t, k) => ({ t, k })).reverse().forEach(({ t, k }) => {
            t.click();
            if (t.getAttribute('aria-current') !== 'true' || !panels[k].classList.contains('on') || deck.querySelectorAll(':scope > .pk-ps > .on').length !== 1) out.push(`deck ${d}, choice ${k + 1} does not open`);
            if (document.documentElement.scrollHeight !== tall) out.push(`deck ${d}, choice ${k + 1} moves the page`);
          });
        });
        return out;
      });
      expect(wrong).toEqual([]);

      for (const k of [2, 1, 0]) {
        const name = page.locator('.pk-sn button').nth(k);
        await name.click();
        await expect(name).toHaveAttribute('aria-expanded', 'true');
        await expect(page.locator('.pk-sn [aria-expanded=true]')).toHaveCount(1);
        await expect(page.locator('.pk-s').nth(k).locator('.pk-sc > .pk-go')).toBeVisible();
      }
      expect(await height(page), 'nothing below a choice may move').toBe(start);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

      const row = page.locator('#faq [data-rows] button').first(), answer = page.locator('#faq .pk-ra').first();
      await row.click();
      await expect(answer).toBeVisible();
      await row.click();
      await expect(answer).toBeHidden();
      expect(await height(page)).toBe(start);
    });
  }

  test(`${path}: with motion on, every part is shown once it is reached`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    await page.goto(path);
    const end = await height(page);
    for (let y = 0; y < end; y += 500) { await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y); await page.waitForTimeout(100); }
    await expect(page.locator('.pre')).toHaveCount(0);
    expect(await height(page)).toBe(end);
    await page.close();
  });

  test(`${path}: a tablet keeps its own layout`, async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(path);
    await expect(page.locator('html')).toHaveClass(/\bv-m\b/);
    await expect(page.locator('main.pk-m')).toHaveCount(0);
  });
}

test('the button under the choices leads on, and links open the right step', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(paths[0]);
  const deck = page.locator('#move [data-deck]'), next = deck.locator('.pk-nx');
  await next.click();
  await expect(deck).toHaveAttribute('data-step', '1');
  await expect(next).toContainText('Validate');
  await page.locator('#gap .pk-p.on a[data-step-to]').click();
  await expect(page.locator('#method [data-deck]')).toHaveAttribute('data-step', '2');
});

test('ticking the signs counts them', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(paths[1]);
  const card = page.locator('[data-signs]');
  await card.locator('label').nth(0).click();
  await card.locator('label').nth(3).click();
  await expect(card.locator('.pk-sgn')).toHaveText('2');
  await expect(card.locator('.pk-sgt')).toHaveText('Two to sort out first');
});
