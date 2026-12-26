/** The homepage on a phone held sideways (Akshay, 26 Dec 2026): a layout of its own, in two files that no other screen uses. */
import { expect, test, type Page } from '@playwright/test';

const low = { viewport: { width: 744, height: 340 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' as const };
const ready = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200); };

test('no other screen uses the sideways files, and the script comes only when the phone is turned', async ({ browser }) => {
  for (const [width, height, touch] of [[402, 714, true], [768, 1024, true], [884, 768, true], [1024, 700, true], [744, 340, false], [1440, 900, false]] as const) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
    const page = await context.newPage();
    const asked: string[] = []; page.on('request', (r) => { if (/sideways-home[^/]*\.js/.test(r.url())) asked.push(r.url()); });
    await ready(page, '/');
    const link = page.locator('link[href*="sideways-home"]');
    await expect(link).toHaveCount(1);
    expect(await link.evaluate((l: HTMLLinkElement) => matchMedia(l.media).matches), `${width}x${height}: the stylesheet`).toBe(false);
    expect(asked, `${width}x${height}: the script`).toEqual([]);
    if (width === 402) {
      const page402 = () => page.evaluate(() => [...document.querySelectorAll('main>section,footer.fz')].map((s) => Math.round(s.getBoundingClientRect().height)));
      const first = await page402();
      await page.setViewportSize({ width: 744, height: 340 }); await expect.poll(() => asked.length).toBe(1);
      await page.setViewportSize({ width, height }); await page.waitForTimeout(500);
      expect(await page402(), 'turned back, every section is as high as before').toEqual(first);
    }
    await context.close();
  }
});

test('the banner fits the screen, Get in touch stands in the header, and every tab opens a part that fits under it', async ({ browser }) => {
  for (const [width, height] of [[744, 340], [874, 334], [932, 380]]) {
    const context = await browser.newContext({ ...low, viewport: { width, height } });
    const page = await context.newPage();
    await ready(page, '/');
    const button = (await page.locator('#hx a.btn').boundingBox())!;
    expect(button.y + button.height).toBeLessThanOrEqual(height);
    await page.locator('#enterprise').evaluate((s) => scrollTo({ top: s.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
    await expect.poll(async () => { const b = (await page.locator('.qt').boundingBox())!; return b.y + b.height; }).toBeLessThanOrEqual(52);
    for (const [tabs, part, count] of [['.mwn button', '.mwc', 4], ['.trn button', 'main .tr >> nth=0', 3], ['.cfm .pg button', '.cfm .fr', 3]] as const) for (let k = 0; k < count; k++) {
      await page.locator(tabs).nth(k).click(); await page.waitForTimeout(tabs.includes('.pg') ? 900 : 100);
      const box = (await page.locator(part).boundingBox())!;
      expect(box.height, `${tabs} ${k}`).toBeLessThanOrEqual(height - 52);
      const cut = await page.locator(part).evaluate((p) => [...p.querySelectorAll<HTMLElement>('a,.lk,.mwg')].filter((x) => x.checkVisibility({ visibilityProperty: true, opacityProperty: true })).filter((x) => x.getBoundingClientRect().bottom > p.getBoundingClientRect().bottom + 1).map((x) => x.textContent));
      expect(cut, `${tabs} ${k}`).toEqual([]);
    }
    await context.close();
  }
});

/* The sizes of a real phone: Chrome on an iPhone keeps the camera's strip free itself and shows 744 by 340 to 362, Safari the whole width (Akshay's pictures, 26 Dec 2026). */
for (const [width, height] of [[744, 340], [744, 362], [874, 334], [667, 325]]) for (const turned of [false, true]) test(`homepage at ${width} by ${height}${turned ? ', turned while it is open' : ''}: no words overlap, nothing is cut at the edge, all cards are whole`, async ({ browser }) => {
  const size = { width, height };
  const context = await browser.newContext({ ...low, viewport: turned ? { width: 402, height: 714 } : size, screen: { width: 402, height: 874 } });
  const page = await context.newPage();
  const camera = await context.newCDPSession(page);
  if (width > 700) await camera.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { left: 62, right: 62, top: 0, bottom: 21 } } as never);
  await ready(page, '/');
  if (turned) { await page.setViewportSize(size); await page.waitForTimeout(600); }
  const found = await page.evaluate(() => {
    const words: { text: string; box: DOMRect; from: Element }[] = [], out: string[] = [];
    for (const section of document.querySelectorAll('main>section:not(#clients)')) {
      const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        const parent = node.parentElement!;
        if (!node.textContent!.trim() || parent.closest('.vh,[hidden],[aria-hidden=true],.pc,script,style') || !parent.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        for (const box of range.getClientRects()) if (box.width > 2) words.push({ text: node.textContent!.trim().slice(0, 30), box, from: parent });
      }
    }
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side')) || 20;
    for (const [k, a] of words.entries()) {
      if (a.box.right > innerWidth - side + 1 || a.box.left < side - 1) out.push(`outside: ${a.text}`);
      for (const b of words.slice(k + 1)) if (Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left) > 2 && Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top) > .3 * Math.min(a.box.height, b.box.height)) out.push(`${a.text} / ${b.text}`);
    }
    for (const card of document.querySelectorAll('.wyl li,.inp>a,.ent .now,.tr')) { const box = card.getBoundingClientRect(); if (box.right > innerWidth || box.left < 0 || card.scrollWidth > card.clientWidth + 1) out.push(`cut: ${card.textContent!.slice(0, 30)}`); }
    return [...new Set(out)];
  });
  expect(found).toEqual([]);
  await context.close();
});
