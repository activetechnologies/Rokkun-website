/** Phones held sideways (Akshay, 26 Dec 2026): the homepage has a layout of its own, in files that no other screen uses. The parts of the MOVE pages: sideways-move.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

const low = { viewport: { width: 744, height: 340 }, isMobile: true, hasTouch: true };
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
      await expect(page.locator('.wyl .pick')).toHaveCount(1);
      await page.setViewportSize({ width, height }); await page.waitForTimeout(500);
      expect(await page402(), 'turned back, every section is as high as before').toEqual(first);
      await expect(page.locator('.wyl :is(.pick,[role=button])')).toHaveCount(0); await expect(page.locator('main [inert]')).toHaveCount(0);
    }
    await context.close();
  }
});

for (const [width, height] of [[744, 340], [874, 334], [874, 402], [932, 380]]) test(`${width} by ${height}: the banner fits the screen, Get in touch stands in the header, and every choice opens a part that fits under it`, async ({ browser }) => {
  const context = await browser.newContext({ ...low, viewport: { width, height } });
  const page = await context.newPage();
  await ready(page, '/');
  const button = (await page.locator('#hx a.btn').boundingBox())!;
  expect(button.y + button.height).toBeLessThanOrEqual(height);
  await page.locator('#enterprise').evaluate((s) => scrollTo({ top: s.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await expect.poll(async () => { const b = (await page.locator('.qt').boundingBox())!; return b.y + b.height; }).toBeLessThanOrEqual(52);
  for (const [tabs, part, count] of [['.mwn button', '.mwc', 4], ['.tr>.trt', 'main .tr >> nth=0', 3], ['.cfm .pg button', '.cfm .fr', 3], ['.wyl h3 span', '.wyl', 4]] as const) for (let k = 0; k < count; k++) {
    /* the first one is open already, and an open sheet is a link to its page */
    if (k) { await page.locator(tabs).nth(k).tap({ position: { x: 30, y: tabs.includes('.trt') ? 24 : 12 } }); await page.waitForTimeout(1100); }
    const box = (await page.locator(part).boundingBox())!;
    expect(box.height, `${tabs} ${k}`).toBeLessThanOrEqual(height - 52);
    const cut = await page.locator(part).evaluate((p) => [...p.querySelectorAll<HTMLElement>('a,.lk,.mwg')].filter((x) => x.checkVisibility({ visibilityProperty: true, opacityProperty: true })).filter((x) => !x.closest('[inert]')).filter((x) => x.getBoundingClientRect().bottom > p.getBoundingClientRect().bottom + 1).map((x) => x.textContent));
    expect(cut, `${tabs} ${k}`).toEqual([]);
  }
  await context.close();
});

test('a swipe opens the next sheet, trades the startup sheets and brings the next reason', async ({ browser }) => {
  const context = await browser.newContext({ ...low, viewport: { width: 402, height: 714 } });
  const page = await context.newPage();
  await ready(page, '/');
  await page.setViewportSize(low.viewport); await expect(page.locator('.wyl .pick')).toHaveCount(1);
  const finger = await context.newCDPSession(page);
  const swipe = async (part: string) => {
    await page.locator(part).evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' })); await page.waitForTimeout(200);
    const at = (type: string, x?: number) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 200 }] } as never);
    await at('touchStart', 420); for (let x = 400; x >= 180; x -= 20) await at('touchMove', x); await at('touchEnd'); await page.waitForTimeout(1200);
  };
  await swipe('.mwc'); await expect(page.locator('.mwc>li').nth(1)).toHaveClass(/now/); await expect(page.locator('.mwn button[aria-current=true]')).toHaveText(/Organise/);
  expect(await page.locator('.mwc>li').evaluateAll((l) => l.map((x) => getComputedStyle(x, '::after').content)), 'every sheet carries its name').toEqual(['"Measure"', '"Organise"', '"Validate"', '"Evolve"']);
  await swipe('main .tr >> nth=0'); await expect(page.locator('.tr>.trt').nth(1)).toHaveClass(/on/);
  await swipe('.wyl'); await expect(page.locator('.wyl li').nth(1)).toHaveClass(/pick/);
  await page.locator('.wyl h3 span').nth(3).tap(); await expect(page.locator('.wyl li').nth(3).locator('p')).toBeVisible(); await expect(page.locator('.wyl li').nth(1).locator('p')).toBeHidden();
  await context.close();
});

const STARTUP = ['ai-engineering', 'cybersecurity-and-ai-security', 'data-engineering', 'devops-and-cloud-engineering', 'forward-deployment-engineering', 'product-and-software-engineering', 'qa-engineering', 'remote-engineering-teams'];
const INNER = ['/industries', ...['education', 'fintech', 'healthcare', 'hospitality', 'legal', 'manufacturing', 'real-estate', 'recruitment'].map((s) => `/industries/${s}`),
  '/about/how-we-work', '/about/our-story', '/about/life-at-rokkun', '/about/trust-and-security', '/careers', '/contact',
  ...['', '/ai-implementation-cost-india', '/ai-for-existing-cctv-cameras', '/software-development-rates', '/digital-twin-cost'].map((s) => `/insights/guides${s}`),
  '/ai-first-software/build', '/ai-first-software/modernise', '/digital-twins/operations', '/digital-twins/physical-assets', '/ai-transformation/private-and-sovereign-ai', '/ai-transformation/company-in-india', '/digital-twins/company-in-india',
  '/insights/white-papers', ...['', '/dental-screening', '/press-monitoring', '/ai-cloud-platform'].map((s) => `/insights/case-studies${s}`)];
/* The sizes of a real phone: Chrome on an iPhone keeps the camera's strip free itself and shows 744 by 340 to 362, Safari the whole width, 402 high when its bars are hidden (Akshay's pictures, 26 Dec 2026). */
for (const [name, path] of [['homepage', '/'], ['AI strategy', '/ai-transformation/ai-strategy'], ['Prepare your data', '/ai-transformation/prepare-your-data-and-systems'], ['Put AI to work', '/ai-transformation/put-ai-to-work'], ['Run and scale', '/ai-transformation/run-and-scale'], ...STARTUP.map((s) => [s, `/tech-startups/${s}`]), ...INNER.map((s) => [s, s])]) for (const [width, height] of INNER.includes(path) ? [[744, 340], [874, 334], [667, 325]] : [[744, 340], [744, 362], [874, 334], [874, 402], [667, 325]]) for (const turned of [false, true]) test(`${name} at ${width} by ${height}${turned ? ', turned while it is open' : ''}: no words overlap, nothing is cut at the edge, all cards are whole`, async ({ browser }) => {
  const size = { width, height };
  const context = await browser.newContext({ ...low, viewport: turned ? { width: 402, height: 714 } : size, screen: { width: 402, height: 874 } });
  const page = await context.newPage();
  const camera = await context.newCDPSession(page);
  if (width > 700) await camera.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { left: 62, right: 62, top: 0, bottom: 21 } } as never);
  /* a phone reports the size of its glass, however it is held */
  await page.addInitScript(() => { Object.defineProperty(screen, 'width', { get: () => 402 }); Object.defineProperty(screen, 'height', { get: () => 874 }); });
  await ready(page, path);
  if (turned) { await page.setViewportSize(size); await page.waitForTimeout(600); }
  /* with movement on, as on a real phone: headlines and parts that come up have come up once the page was read */
  for (let y = 0, end = await page.evaluate(() => document.documentElement.scrollHeight); y < end; y += 200) { await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y); await page.waitForTimeout(80); }
  await page.waitForTimeout(1200);
  /* left out: the names of a table's columns, which stay in view while its rows pass under them; a check mark, whose word is for screen readers; the projects after the first, which wait at the side */
  const found = await page.evaluate(() => {
    const words: { text: string; box: DOMRect; from: Element }[] = [], out: string[] = [];
    for (const section of document.querySelectorAll('main>section:not(#clients)')) {
      const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        const parent = node.parentElement!;
        if (!node.textContent!.trim() || parent.closest('.vh,.pk-vh,.figures>.pk-ts,[hidden],[inert],[aria-hidden=true],.pc,.gd-t thead,.rc8-st,.ks-c~.ks-c,script,style') || !parent.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        for (const box of range.getClientRects()) if (box.width > 2) words.push({ text: node.textContent!.trim().slice(0, 30), box, from: parent });
      }
    }
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side')) || 20;
    for (const [k, a] of words.entries()) {
      if (a.box.right > innerWidth - side + 1 || a.box.left < side - 1) out.push(`outside: ${a.text}`);
      for (const b of words.slice(k + 1)) if (Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left) > 2 && Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top) > .3 * Math.min(a.box.height, b.box.height)) out.push(`${a.text} / ${b.text}`);
    }
    for (const h of document.querySelectorAll<HTMLElement>('main h2')) if (h.offsetHeight > 80) out.push(`headline of ${h.offsetHeight}px: ${h.textContent!.slice(0, 30)}`);
    for (const p of document.querySelectorAll('.wyl p')) { const range = document.createRange(); range.selectNodeContents(p); const box = range.getBoundingClientRect(), room = document.querySelector('.wyl')!.getBoundingClientRect(); if (box.height > room.height - 32 || box.right > room.right - 16) out.push(`too long for its panel: ${p.textContent!.slice(0, 30)}`); }
    for (const card of document.querySelectorAll('.inp>a,.ent .now,.tr,.pk-w>.pk-dk:not(.letters),.pk-sh,.pk-qs li,#stk,.stb,.rkh-c,.rkc-i,.rcp-i,.rk-rows,.dsn-l,.sg-p,.tmx-map,#hrm')) { const box = card.getBoundingClientRect(); if (box.right > innerWidth || box.left < 0 || card.scrollWidth > card.clientWidth + 1) out.push(`cut: ${card.textContent!.slice(0, 30)}`); }
    return [...new Set(out)];
  });
  expect(found).toEqual([]);
  await context.close();
});
