/** Phones and upright tablets, every page: nothing moves sideways, zoom does not disturb the layout, and drawers, rows, swipe cards and the chapter bar work. */
import { expect, test, type Page } from '@playwright/test';
import { pages } from './pages';

const paths = pages.map((p) => p.path);
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const ready = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200); };
/** Where every section stands, to compare before and after. */
const layout = (page: Page) => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('section, footer')].map((s) => `${s.id || s.className.slice(0, 20)} ${s.offsetWidth}x${s.offsetHeight}`).join('\n'));

for (const path of paths) {
  test(`${path}: no sideways movement, and two-finger zoom keeps the layout`, async ({ browser }) => {
    for (const width of [320, 390, 820]) {
      const context = await browser.newContext({ ...phone, viewport: { width, height: width > 640 ? 1180 : 844 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await ready(page, path);
      const sideways = () => page.evaluate(() => { scrollTo({ left: 200, top: 300, behavior: 'instant' }); const x = scrollX; scrollTo({ left: 0, top: 0, behavior: 'instant' }); return x + document.documentElement.scrollWidth - document.documentElement.clientWidth; });
      expect(await sideways(), `${width}px`).toBe(0);
      if (width === 390) {
        const before = await layout(page), cdp = await context.newCDPSession(page);
        await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
        await expect(page.locator('html')).toHaveClass(/\bzoomed\b/);
        expect(await layout(page), 'zoomed in').toBe(before);
        await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
        await expect(page.locator('html')).not.toHaveClass(/\bzoomed\b/);
        expect(await layout(page), 'zoomed back out').toBe(before);
        expect(await sideways(), 'after zoom').toBe(0);
        // a form field under 16px makes an iPhone zoom in by itself
        const small = await page.evaluate(() => [...document.querySelectorAll('input:not([type=file],[type=range],[type=checkbox],[type=radio]),select,textarea')].filter((f) => parseFloat(getComputedStyle(f).fontSize) < 16).length);
        expect(small, 'form fields under 16px').toBe(0);
      }
      expect(errors).toEqual([]);
      await context.close();
    }
  });

  test(`${path}: every drawer opens and closes, and the page stays where it was`, async ({ browser }) => {
    test.setTimeout(60_000);
    const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await ready(page, path);
    const rows = page.locator('.sf-row > button:visible');
    for (let k = 0, n = await rows.count(); k < n; k++) {
      const row = rows.nth(k);
      await row.evaluate((b) => b.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const y = await page.evaluate(() => scrollY);
      await row.click();
      const panel = page.locator('.sf-pop.on .rk-pop-p');
      await expect(panel).toHaveCount(1);
      await expect(panel).toBeInViewport();
      expect((await panel.locator('.rk-pop-b').innerText()).trim().length, 'the drawer has words').toBeGreaterThan(10);
      expect(await panel.evaluate((p) => p.scrollWidth - p.clientWidth), 'nothing runs off the drawer').toBeLessThanOrEqual(0);
      // rows inside a drawer were moved there from the page: each must still open, and close the one before it
      const inside = panel.locator('button[aria-expanded]:not([aria-haspopup]):visible');
      for (let j = 0, m = await inside.count(); j < m; j++) {
        const one = inside.nth(j);
        if (await one.getAttribute('aria-expanded') === 'true') continue;
        await one.click();
        await expect(one, 'a row in a drawer opens').toHaveAttribute('aria-expanded', 'true');
        await expect(panel.locator('button[aria-expanded=true]:not([aria-haspopup]):visible')).toHaveCount(1);
        expect(await one.evaluate((b) => (document.getElementById(b.getAttribute('aria-controls') ?? '') ?? b.nextElementSibling ?? b.parentElement!.nextElementSibling)!.clientHeight), 'its words show').toBeGreaterThan(20);
      }
      if (k % 2) await page.keyboard.press('Escape'); else await panel.locator('.rk-pop-x').click();
      await expect(page.locator('.sf-pop.on')).toHaveCount(0);
      expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(1);
      await expect(row).toBeFocused();
    }
    await context.close();
  });
}

test('the bar with Get in touch shows after the banner, opens its chapters and replaces the closing section', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
  for (const [path, bar] of [['/', '.abd'], ['/industries', '.abd'], ['/about/our-story', '.abd'], ['/tech-startups/ai-engineering', '.dk'], ['/digital-twins/operations', '.dk'], ['/privacy', '.abd']]) {
    const page = await context.newPage();
    await ready(page, path);
    await expect(page.locator('#contact')).toBeHidden();
    await page.evaluate(() => scrollTo({ top: 1200, behavior: 'instant' }));
    await expect(page.locator(bar).first()).toBeInViewport();
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(page.locator(bar).first(), `${path}: the last lines of the footer are free`).toBeHidden();
    await page.close();
  }
  await context.close();
});

test('What we build: one box at a time, its details in a drawer', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await ready(page, '/tech-startups/ai-engineering');
  const box = page.locator('#rk-bento');
  const tall = await box.evaluate((b) => (b as HTMLElement).offsetHeight);
  await box.locator('.nxb').click();
  await expect(box.locator('.nm button').nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(box.locator('.t.sel')).toHaveCount(1);
  expect(await box.evaluate((b) => (b as HTMLElement).offsetHeight), 'a choice never changes the height').toBe(tall);
  await box.locator('.t.sel .t-tx .pm').click();
  await expect(page.locator('.sf-pop.on')).toHaveCount(1);
  await expect(page.locator('.sf-pop.on .sheet .x-ul li').first()).toBeVisible();
  await context.close();
});

test('cards to swipe say where you are', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await ready(page, '/tech-startups/ai-engineering');
  const nav = page.locator('.sf-nav').first();
  await expect(nav.locator('span')).toHaveText('1 of 4');
  await nav.locator('button').nth(1).click();
  await expect(nav.locator('span')).toHaveText('2 of 4');
  await expect(nav.locator('button').first()).toBeEnabled();
  await context.close();
});

/* Akshay, 26 Dec 2026: the shadow of the cards ended in a straight line behind "1 of 4" and the arrows, as if two sections met there */
const swipes = ['/tech-startups/ai-engineering', '/tech-startups/cybersecurity-and-ai-security', '/ai-first-software/build', '/ai-first-software/modernise', '/digital-twins/physical-assets', '/digital-twins/operations', '/industries/education', '/about/our-story', '/about/life-at-rokkun'];
for (const path of swipes) for (const colorScheme of ['light', 'dark'] as const) {
  test(`${path}, ${colorScheme}: the row under the swipe cards stands on one plain background`, async ({ browser }) => {
    for (const width of [390, 820]) {
      const context = await browser.newContext({ ...phone, viewport: { width, height: 844 }, colorScheme, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await ready(page, path);
      const rows = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.sf-nav')].filter((n) => n.offsetHeight).map((n) => {
        const list = n.previousElementSibling as HTMLElement, end = list.getBoundingClientRect().bottom, top = n.getBoundingClientRect().top;
        let shadow = 0;
        for (const e of list.querySelectorAll('*')) for (const one of getComputedStyle(e).boxShadow.split(/,(?![^(]*\))/)) {
          if (one === 'none' || one.includes('inset')) continue;
          const [, y, blur, spread] = one.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g)!.map(parseFloat);
          shadow = Math.max(shadow, e.getBoundingClientRect().bottom + y + blur + spread - end);
        }
        const cards = Math.max(...[...list.children].map((c) => c.getBoundingClientRect().bottom));
        return { row: list.className, shadow: Math.round(shadow), overlap: Math.round(end - top), room: Math.round(top - cards), solid: [...n.querySelectorAll('button')].every((b) => getComputedStyle(b).opacity === '1') };
      }));
      if (width === 390) expect(rows.length).toBeGreaterThan(0); // on tablets some of these rows stand side by side
      for (const r of rows) {
        expect(r.shadow, `${r.row} at ${width}px: the shadow is cut off`).toBeLessThanOrEqual(0);
        expect(r.overlap, `${r.row} at ${width}px: the arrows stand on the row of cards`).toBeLessThanOrEqual(0);
        expect(r.room, `${r.row} at ${width}px: room between the cards and the arrows`).toBeGreaterThanOrEqual(24);
        expect(r.solid, `${r.row} at ${width}px: an arrow lets the background through`).toBe(true);
      }
      await context.close();
    }
  });
}

test('a sideways swipe turns tabs, steps and boxes, and stops at the ends; an up or down swipe does not', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
  const page = await context.newPage(), cdp = await context.newCDPSession(page);
  const swipe = async (selector: string, dx: number, dy = 0) => {
    await page.locator(selector).first().evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
    const b = (await page.locator(selector).first().boundingBox())!, x = 195 - dx / 2, y = b.y + Math.min(b.height / 2, 60);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let k = 1; k <= 4; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * k) / 4, y: y + (dy * k) / 4 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  await ready(page, '/tech-startups/ai-engineering');
  const box = page.locator('#rk-bento .nm button');
  await swipe('#rk-bento .t.sel .t-tx', -120);
  await expect(box.nth(1)).toHaveAttribute('aria-current', 'true');
  await swipe('#rk-bento .t.sel .t-tx', 120);
  await swipe('#rk-bento .t.sel .t-tx', 120);
  await expect(box.nth(0)).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('.sf-pop.on')).toHaveCount(0);
  await swipe('.rkh-c.on', -120);
  await expect(page.locator('.rkh-c.on')).toContainText('Step 2 of 4');
  const story = page.locator('.rkc-ts [role=tab]');
  await swipe('.rkc-m.on .rkc-b', -120);
  await expect(story.nth(1)).toHaveAttribute('aria-selected', 'true');
  await swipe('.rkc-m.on .rkc-b', 120);
  await expect(story.nth(0)).toHaveAttribute('aria-selected', 'true');
  await ready(page, '/about/trust-and-security');
  await swipe('#tmCp0', -120);
  await expect(page.locator('#tmCt [role=tab]').nth(1)).toHaveAttribute('aria-selected', 'true');
  await swipe('#tmCp1', 30, -160);
  await expect(page.locator('#tmCt [role=tab]').nth(1)).toHaveAttribute('aria-selected', 'true');
  await context.close();
});

// the four MOVE pages have their own parts: tests/move-phone.spec.ts
for (const path of paths.filter((p) => !/ai-strategy|prepare-your|put-ai|run-and/.test(p))) {
  test(`${path}: opening an accordion row closes the others, and the tapped row stays on the screen`, async ({ browser }) => {
    const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await ready(page, path);
    const wrong = await page.evaluate(async () => {
      const out: string[] = [], row = 'button[aria-expanded]:not([aria-haspopup])', wait = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
      const lists = new Set<Element>();
      document.querySelectorAll<HTMLElement>(`main ${row}, footer ${row}`).forEach((b) => {
        if (!b.offsetWidth || b.closest('.rk-pop')) return;
        const own = document.getElementById(b.getAttribute('aria-controls') ?? '');
        for (let p = b.parentElement; p && !p.matches('section, footer, main'); p = p.parentElement) if ([...p.querySelectorAll<HTMLElement>(row)].some((x) => x !== b && x.offsetWidth && !own?.contains(x))) { lists.add(p); break; }
      });
      for (const list of lists) {
        const rows = [...list.querySelectorAll<HTMLElement>(row)].filter((b) => b.offsetWidth).slice(0, 3);
        for (const b of rows) {
          if (b.getAttribute('aria-expanded') === 'true' || !b.offsetWidth) continue;
          b.scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(30);
          b.click(); await wait(60);
          const name = `${list.className || list.id}: ${b.textContent!.trim().slice(0, 30)}`;
          if (rows.filter((x) => x.getAttribute('aria-expanded') === 'true').length > 1) out.push(`${name} leaves another row open`);
          const top = b.getBoundingClientRect().top; if (top < 79 || top > innerHeight) out.push(`${name} stands at ${Math.round(top)}px`);
        }
      }
      return out;
    });
    expect(wrong).toEqual([]);
    await context.close();
  });
}

test('a wide screen keeps the desktop page', async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 });
  await ready(page, '/tech-startups/ai-engineering');
  await expect(page.locator('html')).not.toHaveClass(/\bsfon\b/);
  await expect(page.locator('.sf-row, .sf-nav, .sf-dock .abd:visible')).toHaveCount(0);
  await expect(page.locator('#contact')).toBeVisible();
});

for (const [path, width] of [['/tech-startups/qa-engineering', 390], ['/ai-first-software/build', 320], ['/tech-startups/ai-engineering', 320], ['/tech-startups/data-engineering', 820]] as const) {
  test(`${path} at ${width}px: one case study at a time, by tab, button or key, and nothing moves below it`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await ready(page, path);
    const card = page.locator('[data-rkc-m]:visible'), tabs = card.getByRole('tab'), next = card.locator('.rkc-nx'), shown = card.locator('.rkc-m:visible');
    const height = () => card.evaluate((e) => (e as HTMLElement).offsetHeight);
    await expect(tabs).toHaveCount(3);
    const names = await tabs.allTextContents(), tall = await height();
    for (const [act, k] of [[() => tabs.nth(1).click(), 1], [() => (width > 640 ? next : tabs.nth(2)).click(), 2], [() => (width > 640 ? next : tabs.nth(0)).click(), 0], [() => tabs.nth(0).press('ArrowRight'), 1]] as const) {
      await act();
      await expect(tabs.nth(k)).toHaveAttribute('aria-selected', 'true');
      await expect(shown).toHaveCount(1);
      await expect(shown).toHaveAttribute('id', `rkc-m${k}`);
      if (width > 640) await expect(next).toContainText(names[(k + 1) % 3]);
      else await expect(next).toBeHidden(); // no room for it: the section fits one screen
      expect(await height()).toBe(tall);
    }
    expect(await tabs.evaluateAll((ts) => ts.filter((t) => { const word = document.createElement('span'); word.style.cssText = 'position:absolute;white-space:nowrap'; t.append(word); const wide = (t.firstChild!.textContent ?? '').split(' ').some((x) => { word.textContent = x; return word.offsetWidth > t.clientWidth; }); word.remove(); return wide; }).length), 'names with a word that does not fit').toBe(0);
  });
}
