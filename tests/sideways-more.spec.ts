/** AI-first software, digital twins, private AI, a company in India, the case studies and the white papers on a phone held sideways (docs/STYLE.md, "Phones held sideways"). Overlaps are measured in sideways.spec.ts. */
import { readdirSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

/* each page's own parts: the part, and the names to tap in it */
type Parts = readonly (readonly [part: string, names?: string])[];
const SHARED: Parts = [['.stb', '.stb-t button'], ['.rkh-c', '.rkh-v h3'], ['.rcp-i', 'li>div>b']];
const STORY: Parts = [['.ks-id'], ['.ks-rows', 'button']];
const PAGES: Record<string, Parts> = {
  '/ai-first-software/build': [...SHARED, ['.tn5'], ['.ly5', '.ly5-b'], ['.fd5-g'], ['.rg8-c', '.rg8-sw button']],
  '/ai-first-software/modernise': [...SHARED, ['.ms6-stk', '.ms6-l'], ['.bn6', '.bn6-t'], ['.rc8', 'button'], ['.rg8-c', '.rg8-sw button']],
  '/digital-twins/operations': [...SHARED, ['.msg'], ['.dst'], ['.se', '.se-chips button'], ['.aq-stg'], ['.uhw-r', '.uh2-n']],
  '/digital-twins/physical-assets': [...SHARED, ['.wg-stk', '.wg-l'], ['.rk-rows', 'summary'], ['.uh', '.uh-tb'], ['.pb', '.sf-b']],
  '/ai-transformation/private-and-sovereign-ai': [...SHARED, ['#value .rk-rows', 'summary']],
  '/insights/case-studies': [['.ks-c']],
  '/insights/case-studies/dental-screening': [...STORY, ['.ks-app', '[role=tab]'], ['.ks-nums'], ['.ks-lay'], ['.ks-tech'], ['.ks-calls'], ['.ks-door-b']],
  '/insights/case-studies/press-monitoring': [...STORY, ['.ks-stage'], ['.ks-kv'], ['#how .ks-play', '[role=tab]'], ['.ks-tech'], ['.ks-door-b']],
  '/insights/case-studies/clinical-ai': [...STORY, ['.ks-nums'], ['.ks-ch'], ['.ks-how'], ['.ks-3'], ['.ks-tech'], ['.ks-door-b']],
};
const INDIA = ['/ai-transformation/company-in-india', '/digital-twins/company-in-india'];
const STORIES = readdirSync('out/insights/case-studies').filter((f) => f.endsWith('.html')).map((f) => `/insights/case-studies/${f.slice(0, -5)}`);
const upright = { width: 402, height: 714 }, phone = { isMobile: true, hasTouch: true, reducedMotion: 'reduce' } as const;
const open = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300); };
const turned = (page: Page) => page.waitForFunction(() => [...document.scripts].some((s) => /st-sideways-(startup|insight|inner)[^/]*\.js/.test(s.src))).then(() => page.waitForTimeout(400));
const heights = (page: Page) => page.evaluate(() => [...document.querySelectorAll('main section,footer.fz')].map((s) => Math.round(s.getBoundingClientRect().height)));
const inView = (page: Page, part: string) => page.locator(`main ${part}`).first().evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 56, behavior: 'instant' }));

for (const path of [...Object.keys(PAGES), ...INDIA, '/insights/white-papers']) test(`${path}: no other screen uses the files, and turned back the page is as before`, async ({ browser }) => {
  for (const [width, height, touch] of [[402, 714, true], [768, 1024, true], [884, 768, true], [744, 340, false], [1440, 900, false]] as const) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' }), page = await context.newPage();
    const asked: string[] = []; page.on('request', (r) => { if (/st-sideways[^/]*\.js/.test(r.url())) asked.push(r.url()); });
    await open(page, path);
    const links = page.locator('link[href*="st-sideways"]');
    await expect(links).toHaveCount(3);
    expect(await links.evaluateAll((l) => l.map((x) => matchMedia((x as HTMLLinkElement).media).matches)), `${width}x${height}`).toEqual([false, false, false]);
    expect(asked, `${width}x${height}`).toEqual([]);
    if (width === 402) {
      const first = await heights(page);
      await page.setViewportSize({ width: 744, height: 340 }); await turned(page);
      expect(await page.evaluate(() => scrollY), 'turning the phone leaves the page where it is').toBe(0);
      await page.setViewportSize(upright); await page.waitForTimeout(900);
      expect(await heights(page)).toEqual(first);
      expect(await page.evaluate(() => scrollY), 'and so does turning it back').toBe(0);
      await expect(page.locator('main :is(.rcp-i,.ms6-stk,.wg-stk) :is(.pick,[role=button])')).toHaveCount(0);
    }
    await context.close();
  }
});

for (const [path, parts] of Object.entries(PAGES)) for (const [width, height, loaded] of [[667, 325, false], [744, 340, false], [874, 334, true]] as const) test(`${path}, ${width} by ${height}${loaded ? ', opened sideways' : ''}: every part fits under the header and every choice shows all of its words`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: loaded ? { width, height } : upright }), page = await context.newPage();
  await open(page, path); if (!loaded) await page.setViewportSize({ width, height }); await turned(page);
  for (const [part, names] of parts) {
    const box = page.locator(`main ${part}`).first(); await expect(box, part).toHaveCount(1);
    const choices = names ? box.locator(names) : null, count = choices ? await choices.count() : 1;
    expect(count, part).toBeGreaterThan(0);
    for (let k = 0; k < count; k++) {
      await inView(page, part); await page.waitForTimeout(60);
      if (choices && (k || part === '.ks-rows')) await choices.nth(k).evaluate((b: HTMLElement) => b.click());
      await page.waitForTimeout(250);
      const found = await box.evaluate((p) => {
        const room = p.getBoundingClientRect(), out: string[] = [];
        if (room.height > innerHeight - 51) out.push(`${Math.round(room.height)}px high`);
        for (const e of p.querySelectorAll('*')) {
          /* drawings and sample screens, which run on under their lower edge */
          if (e.closest('.rk-pop,.shot,.shot-w,.vh,.t-v,.ks-pic,.ks-ph,.ks-box,.wd,.dg,.od,.aq-x,.rc8-st,.ucm-b,style') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
          for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent!.trim()) {
            const range = document.createRange(); range.selectNodeContents(n); const b = range.getBoundingClientRect();
            if (b.width > 2 && (b.bottom > room.bottom + 2 || b.right > room.right + 2 || b.left < room.left - 2)) out.push(n.textContent!.trim().slice(0, 30));
          }
        }
        return out;
      });
      expect(found, `${part} ${k}`).toEqual([]);
    }
  }
  await context.close();
});

/* one layout holds forty stories: the longest name, the longest list of facts and the longest answer decide whether it fits */
for (const [width, height, inset] of [[667, 325, 0], [744, 340, 0], [874, 334, 62]] as const) test(`the banner and the project in short fit at ${width} by ${height}, in every story`, async ({ browser }) => {
  test.setTimeout(180_000);
  const context = await browser.newContext({ ...phone, viewport: { width, height } }), page = await context.newPage(), all: string[] = [];
  const camera = await context.newCDPSession(page); if (inset) await camera.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { left: inset, right: inset, top: 0, bottom: 21 } } as never);
  expect(STORIES.length).toBeGreaterThan(30);
  for (const path of ['/insights/case-studies', '/insights/white-papers', ...Object.keys(PAGES).slice(0, 5), ...INDIA, ...STORIES]) {
    await open(page, path);
    all.push(...(await page.evaluate(async () => {
      const out: string[] = [], button = document.querySelector('main>section .btn');
      if (document.documentElement.scrollWidth > innerWidth) out.push('the page moves sideways');
      if (button && button.getBoundingClientRect().bottom + scrollY > innerHeight) out.push('the button is out of view');
      const facts = document.querySelector('.ks-id'); if (facts && facts.getBoundingClientRect().bottom + scrollY > innerHeight) out.push('the facts are out of view');
      const within = (e: Element, box: Element) => { const range = document.createRange(); range.selectNodeContents(e); const a = range.getBoundingClientRect(), b = box.getBoundingClientRect(); return !a.width || a.top >= b.top - 1 && a.bottom <= b.bottom + 1 && a.right <= b.right + 1; };
      for (const c of document.querySelectorAll('.ks-g .ks-c')) for (const e of c.querySelectorAll('.ks-b>*')) if (!within(e, c)) out.push(`cut in the list: ${e.textContent!.slice(0, 30)}`);
      const list = document.querySelector('.ks-rows');
      if (list) for (const name of list.querySelectorAll('button')) {
        name.click(); await new Promise((r) => setTimeout(r, 60));
        if (!within(name, name.closest('li')!)) out.push(`cut name: ${name.textContent}`);
        const text = [...list.querySelectorAll('li>div')].find((d) => d.checkVisibility()); if (!text || !within(text, list)) out.push(`cut answer: ${name.textContent}`);
      }
      return out;
    })).map((x) => `${path}: ${x}`));
  }
  expect(all).toEqual([]);
  await context.close();
});

/* "Breakdowns" stood as "Breakdow-ns" on its narrow door (28 Dec 2026) */
for (const [path, name] of [['/digital-twins/physical-assets', '.wg-l'], ['/ai-first-software/modernise', '.ms6-l']] as const) test(`${path}: no word on a closed door is broken in two`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 667, height: 325 } }), page = await context.newPage();
  await open(page, path); await turned(page);
  for (const door of [0, 1]) {
    await page.locator(name).nth(door).evaluate((n: HTMLElement) => n.click()); await page.waitForTimeout(700);
    expect(await page.locator(name).evaluateAll((all) => all.flatMap((l) => {
      const out: string[] = [], walk = document.createTreeWalker(l, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) for (const word of n.textContent!.matchAll(/[^\s-]+/g)) { const r = document.createRange(); r.setStart(n, word.index); r.setEnd(n, word.index + word[0].length); if (r.getClientRects().length > 1) out.push(word[0]); }
      return out;
    }))).toEqual([]);
  }
  await context.close();
});

test('a tap and a swipe open the next entry, one is always open, and another filter starts at its first project', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 744, height: 340 } }), page = await context.newPage();
  const finger = await context.newCDPSession(page);
  const swipe = async (part: string, on: string) => {
    await inView(page, part); await page.waitForTimeout(200);
    const at = (type: string, x?: number) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 200 }] } as never);
    await at('touchStart', 420); for (let x = 400; x >= 180; x -= 20) await at('touchMove', x); await at('touchEnd');
    await expect(page.locator(`main ${part}`).first().locator(on), part).toHaveCount(1); await page.waitForTimeout(500); /* the tap that ends a swipe is not one */
  };
  await open(page, '/ai-first-software/modernise'); await turned(page); await swipe('.ms6-stk', '.ms6-c:nth-child(2).pick');
  await open(page, '/ai-first-software/build'); await turned(page); await swipe('.ly5', 'li:nth-child(2) .ly5-b[aria-expanded=true]');
  await open(page, '/digital-twins/physical-assets'); await turned(page); await swipe('.wg-stk', '.wg-c:nth-child(2).pick');
  await open(page, '/insights/case-studies/dental-screening'); await turned(page);
  await swipe('.ks-rows', 'li:nth-child(2) [aria-expanded=true]'); await swipe('.ks-app', '[role=tab]:nth-child(2)[aria-selected=true]');
  for (let k = 0; k < 2; k++) { await page.locator('.ks-rows button').nth(2).tap(); await expect(page.locator('.ks-rows [aria-expanded=true]')).toHaveCount(1); await expect(page.locator('.ks-rows button').nth(2)).toHaveAttribute('aria-expanded', 'true'); }
  await open(page, '/insights/case-studies'); await turned(page);
  await page.locator('.ks-g').evaluate((l) => { l.scrollLeft = 900; }); expect(await page.locator('.ks-g').evaluate((l) => l.scrollLeft)).toBeGreaterThan(300);
  await context.close();
});

test('forward deployment: what each customer has fits inside its own box', async ({ browser }) => {
  for (const [width, height] of [[667, 325], [744, 340], [874, 334]] as const) {
    const context = await browser.newContext({ ...phone, viewport: { width, height } }), page = await context.newPage();
    await open(page, '/tech-startups/forward-deployment-engineering'); await turned(page);
    const names = page.locator('#fit .rk-row>summary'); await expect(names).toHaveCount(5);
    for (let k = 0; k < 5; k++) {
      await names.nth(k).evaluate((b: HTMLElement) => b.click()); await page.waitForTimeout(150);
      const boxes = page.locator('#fit .rk-row[open] .fxm-r'); await expect(boxes).toHaveCount(6);
      expect(await boxes.evaluateAll((l) => l.filter((b) => b.scrollHeight > b.clientHeight || b.scrollWidth > b.clientWidth).map((b) => (b as HTMLElement).innerText)), `${width}, customer ${k + 1}`).toEqual([]);
    }
    await context.close();
  }
});
