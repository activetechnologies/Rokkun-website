/** The four MOVE pages on phones: every choice opens in place, the page never moves by itself, and upright tablets share it. */
import { expect, test, type Page } from '@playwright/test';

const paths = ['ai-strategy', 'prepare-your-data-and-systems', 'put-ai-to-work', 'run-and-scale'].map((p) => `/ai-transformation/${p}`);
const height = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);

for (const path of paths) {
  for (const [width, tall] of [[320, 640], [390, 844], [430, 932], [768, 1024]] as const) {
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

  test(`${path}: drawers and the chapter bar`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    const bar = page.locator('.pk-dock'), open = page.locator('.rk-pop.on');
    await expect(page.locator('#contact')).toHaveCount(0); // the bar replaces the closing next step section
    await expect(bar).not.toHaveClass(/\bon\b/);
    for (const button of await page.locator('.pk-w [data-drawer]').all()) {
      if (!(await button.isVisible())) continue; // in a part that is closed
      await button.click();
      await expect(open).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(open).toHaveCount(0);
      await expect(button).toBeFocused();
    }
    await page.locator('#offer').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await expect(bar).toHaveClass(/\bon\b/);
    expect(await bar.evaluate((e) => [...e.children].some((x) => x.getBoundingClientRect().right > e.getBoundingClientRect().right || (x as HTMLElement).scrollWidth > (x as HTMLElement).offsetWidth))).toBe(false);
    await bar.locator('.pk-dc').click();
    const sections = await page.locator('main.pk-m > section[id]:not(#top)').evaluateAll((all) => all.map((e) => `#${e.id}`));
    const links = await open.locator('a').evaluateAll((all) => all.map((e) => e.getAttribute('href')));
    expect(links, 'one chapter for every section').toEqual(sections);
    await open.locator('a').last().click();
    await expect(open).toHaveCount(0);
    await expect(page.locator('#faq')).toBeInViewport();
    await expect(bar.locator('b')).toHaveText(String(links.length));
    await page.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }));
    await expect(bar).not.toHaveClass(/\bon\b/);
  });

  test(`${path}: with motion on, every part is shown once it is reached`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    await page.goto(path);
    const end = await height(page);
    for (let y = 0; y < end; y += 500) { await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y); await page.waitForTimeout(100); }
    await expect(page.locator('.pre')).toHaveCount(0);
    expect(await height(page)).toBe(end);
    await page.close();
  });

  test(`${path}: upright tablets share the phone layout, wide ones the desktop layout`, async ({ page }) => {
    for (const [width, layout] of [[980, 'v-p'], [1024, 'v-d']] as const) {
      await page.goto('about:blank'); // crossing 981px reloads the page
      await page.setViewportSize({ width, height: 768 });
      await page.goto(path);
      await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${layout}\\b`));
      await expect(page.locator('main.pk-m')).toHaveCount(layout === 'v-p' ? 1 : 0);
    }
  });
}

for (const path of paths) test(`${path}: the chapter bar stands still while a row opens and closes`, async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto(path);
  await page.locator('#faq [data-rows]').evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
  await expect(page.locator('.pk-dock')).toHaveClass(/\bon\b/);
  await page.waitForTimeout(900); // the bar has arrived
  const places = await page.evaluate(async () => {
    const bar = document.querySelector('.pk-dock')!, row = document.querySelector<HTMLElement>('#faq [data-rows] button')!, seen = new Set<number>();
    for (let turn = 0; turn < 2; turn += 1) {
      row.click();
      const end = performance.now() + 700;
      while (performance.now() < end) { await new Promise(requestAnimationFrame); seen.add(Math.round(bar.getBoundingClientRect().top)); }
    }
    return [...seen];
  });
  expect(places).toHaveLength(1);
  await page.close();
});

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

for (const path of paths) test(`${path}: zooming in and out leaves the page as it was`, async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto(path);
  await page.waitForLoadState('load');
  const bar = page.locator('.pk-dock'), zoom = await page.context().newCDPSession(page);
  const scale = (pageScaleFactor: number) => zoom.send('Emulation.setPageScaleFactor', { pageScaleFactor });
  const state = () => page.evaluate(() => ({ x: scrollX + visualViewport!.offsetLeft, screen: visualViewport!.width, wide: document.documentElement.scrollWidth, places: [...document.querySelectorAll('main > section')].map((e) => [e.getBoundingClientRect().left, e.getBoundingClientRect().width, (e as HTMLElement).offsetTop]) }));
  await page.locator('#offer').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
  await expect(bar).toHaveClass(/\bon\b/);
  const before = await state();
  await scale(2.5);
  await expect(bar, 'the bar steps aside').not.toHaveClass(/\bon\b/);
  await page.evaluate(() => scrollBy(400, 0));
  await scale(1);
  await expect(bar).toHaveClass(/\bon\b/);
  expect(await state()).toEqual(before);
  await page.close();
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
