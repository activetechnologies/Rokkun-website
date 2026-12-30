/** The four MOVE pages on phones: every choice opens in place, only a card with the class `fit` changes its height, and upright tablets share it. */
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
            if (deck.classList.contains('fit')) { // as tall as its own words, without an empty space in it
              const on = panels[k] as HTMLElement; let end = on.getBoundingClientRect().top;
              if (on.parentElement!.offsetHeight !== on.offsetHeight) out.push(`deck ${d}, choice ${k + 1} is not as tall as its words`);
              for (const part of on.children) { const b = part.getBoundingClientRect(); if (b.top - end > 32) out.push(`deck ${d}, choice ${k + 1}: ${Math.round(b.top - end)}px empty`); end = b.bottom; }
            } else if (document.documentElement.scrollHeight !== tall) out.push(`deck ${d}, choice ${k + 1} moves the page`);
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

      const row = page.locator('#faq .faq-i button').first(), answer = page.locator('#faq .faq-a').first();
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
    await expect(bar.locator('.pk-dc b')).toHaveText(String(links.length));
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
  await page.locator('#faq .faq-l').evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
  await expect(page.locator('.pk-dock')).toHaveClass(/\bon\b/);
  await page.waitForTimeout(900); // the bar has arrived
  const places = await page.evaluate(async () => {
    const bar = document.querySelector('.pk-dock')!, row = document.querySelector<HTMLElement>('#faq .faq-i button')!, seen = new Set<number>();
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

for (const path of paths) test(`${path}: a swipe changes the card, and leaves scrolling, zooming and the phone's back gesture alone`, async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  await page.goto(path);
  const touch = await page.context().newCDPSession(page), card = page.locator('#faq .faq-f'), bar = page.locator('.pk-dock');
  const swipe = async (x: number, y: number, dx: number, dy = 0) => {
    const at = (k: number) => [{ x: x + dx * k, y: y + dy * k }];
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
    for (let k = 1; k <= 10; k += 1) { await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(k / 10) }); await page.waitForTimeout(16); }
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(700);
  };
  const place = async () => { await card.evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' })); await page.waitForTimeout(900); };
  await place();
  const tall = await height(page), y = 330;
  await swipe(300, y, -180);
  await expect(card, 'left: the next one').toHaveAttribute('data-step', '1');
  await swipe(300, y, -180);
  await expect(card, 'the last one stays').toHaveAttribute('data-step', '1');
  await swipe(8, y, 220);
  await expect(card, 'from the edge: the phone goes back, the card stays').toHaveAttribute('data-step', '1');
  await swipe(100, y, 25);
  await expect(card, 'too short').toHaveAttribute('data-step', '1');
  const before = await page.evaluate(() => scrollY);
  await swipe(200, 400, 20, -200);
  await expect(card, 'up: the page scrolls').toHaveAttribute('data-step', '1');
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before + 100);
  await place();
  await swipe(100, y, 180);
  await expect(card, 'right: the one before').toHaveAttribute('data-step', '0');
  expect(await height(page)).toBe(tall);
  expect(await page.evaluate(() => scrollX)).toBe(0);
  await page.locator('.pk-dc').tap();
  await page.waitForTimeout(700);
  const top = await page.locator('.rk-pop.on .rk-pop-h').evaluate((e) => e.getBoundingClientRect().top);
  await swipe(120, top + 20, 0, 160);
  await expect(page.locator('.rk-pop.on'), 'a pull on its bar closes the drawer').toHaveCount(0);
  const chapter = Number(await bar.locator('.pk-dc b').textContent());
  await swipe(100, 800, 150);
  await expect(bar.locator('.pk-dc b'), 'along the bar: the chapter before').toHaveText(String(chapter - 1));
  await touch.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
  await swipe(150, 200, -100);
  await touch.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
  await expect(card, 'zoomed: only taps').toHaveAttribute('data-step', '0');
  await page.close();
});

for (const reducedMotion of ['reduce', 'no-preference'] as const) test(`one row open at a time and the tapped one stays under the finger or goes up to show its text (motion: ${reducedMotion})`, async ({ browser }) => {
  test.setTimeout(180_000); /* it waits for every row of four pages */
  const page = await browser.newPage({ viewport: { width: 390, height: 700 }, isMobile: true, hasTouch: true, reducedMotion });
  for (const path of paths) {
    await page.goto(path);
    const start = await height(page), lists = page.locator('.pk-w > [data-rows]');
    for (let l = 0; l < await lists.count(); l += 1) {
      const rows = lists.nth(l).locator(':scope > .pk-r > h3 > button'), many = await rows.count();
      for (let k = 0; k < many; k += 1) {
        await rows.nth(k).scrollIntoViewIfNeeded();
        await rows.nth(k).evaluate((e) => window.scrollBy({ top: e.getBoundingClientRect().top - 300, behavior: 'instant' }));
        if (!k) await page.waitForTimeout(reducedMotion === 'reduce' ? 0 : 1300); /* the list has arrived */
        await rows.nth(k).evaluate((e) => (e as HTMLElement).click());
        await page.waitForTimeout(reducedMotion === 'reduce' ? 0 : 900); /* the movement is over (up to .64s) and the copy of the closed row is gone */
        const now = await rows.nth(k).evaluate((e) => ({ top: e.getBoundingClientRect().top }));
        expect(now.top, 'below the header').toBeGreaterThanOrEqual(79);
        expect(now.top, 'the row stays under the finger, or goes up to show its text').toBeLessThanOrEqual(301);
        await expect(lists.nth(l).locator('[aria-expanded=true]')).toHaveCount(1);
        await expect(rows.nth(k)).toHaveAttribute('aria-expanded', 'true');
        await expect(lists.nth(l).locator('.pk-ra:visible')).toHaveCount(1);
        await expect(rows.nth(k)).toBeInViewport({ ratio: 1 });
      }
      await rows.nth(many - 1).click();
    }
    await expect(page.locator('main .pk-ra:visible')).toHaveCount(0);
    expect(await height(page)).toBe(start);
  }
  await page.close();
});

test('a swipe on the picture changes the choice too', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto('/ai-transformation/run-and-scale');
  const card = page.locator('#gap .ph-nw');
  await card.evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY - 100, behavior: 'instant' }));
  await page.waitForTimeout(400);
  const y = await card.locator('svg').first().evaluate((e) => e.getBoundingClientRect().top + 60);
  const cdp = await page.context().newCDPSession(page);
  for (const [from, step, want] of [[300, -20, '1'], [90, 20, '0']] as const) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    for (let k = 1; k <= 7; k += 1) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + step * k, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(card).toHaveAttribute('data-step', want);
  }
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

/* the banner reaches from the top to the bottom of the screen, on every phone (Akshay, 25 Dec 2026) */
for (const path of ['/ai-transformation/ai-strategy', '/ai-transformation/prepare-your-data-and-systems', '/ai-transformation/put-ai-to-work', '/ai-transformation/run-and-scale']) {
  test(`${path}: the banner fills the screen`, async ({ page }) => {
    for (const size of [{ width: 375, height: 667 }, { width: 402, height: 682 }, { width: 430, height: 932 }, { width: 820, height: 1180 }]) {
      await page.setViewportSize(size); await page.goto(path);
      const box = await page.locator('.pk-hero').evaluate((e) => { const z = e.getBoundingClientRect(); return [z.left, z.top, z.right, z.bottom].map(Math.round); });
      expect(box).toEqual([0, 0, size.width, size.height]);
    }
  });
}
