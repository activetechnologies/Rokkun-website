/** The industry pages, About, Careers, Contact and the guides on a phone held sideways (docs/STYLE.md, "Phones held sideways"). Overlaps are measured in sideways.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

/* each page's own parts: the part, and the names to tap in it ("shadow" = the names of What we build, "page:" = the names stand outside the part) */
type Parts = readonly (readonly [part: string, names?: string])[];
const INDUSTRY: Parts = [['.hv', ':scope>li>h3'], ['.ug', '.ug-t button'], ['#rk-bento', 'shadow'], ['.ib', '.ib-h'], ['.or', '.or-m button'], ['.mv', '.rk-sw button'], ['.rcp-i', 'li>div>b']];
const PAGES: Record<string, Parts> = {
  '/industries': [['.ig>li:nth-child(8)'], ['.sp', '.sp-t button'], ['.rcp-i', 'li>div>b']],
  ...Object.fromEntries(['education', 'fintech', 'healthcare', 'hospitality', 'legal', 'real-estate', 'recruitment'].map((s) => [`/industries/${s}`, [...INDUSTRY, ['.fk', 'page:.fk-x']] as Parts])),
  '/industries/manufacturing': INDUSTRY,
  '/about/how-we-work': [['.hm-dk'], ['.hm-sg', '.hm-wd button'], ['.hm-wl', 'h3>button'], ['.hm-dl', 'page:#hmD1'], ['.hm-pr'], ['.hm-ck', 'li>button'], ['.hm-ow', '.up button']],
  '/about/our-story': [['#numbers .sm-num'], ['.sm-why'], ['.sm-sg', '.sm-ly li'], ['.sm-pp', 'page:#smPt button'], ['.sm-bl'], ['#clients .sm-cl'], ['.sm-ce']],
  '/about/life-at-rokkun': [['.la-spec'], ['.lm-hw', '.wh button'], ['.lm-wk', '.lm-dy button'], ['.lm-ro', 'summary'], ['.lm-ph'], ['.la-care']],
  '/about/trust-and-security': [['.tm-rt'], ['.tm-cp', 'page:#tmCt button'], ['.tm-q', 'summary'], ['.tm-pk']],
  '/careers': [['.cr-pn', 'button'], ['.cr-hp', '.cr-hp-s'], ['.cr-fy', '.cr-fy-tk button']],
  '/contact': [['#offices .ct-ofs', 'page:#ctTabs button']],
};
const GUIDES = ['ai-agents-for-business', 'ai-consulting-australia', 'ai-consulting-uae-saudi-arabia-oman', 'ai-for-existing-cctv-cameras', 'ai-for-recruitment-agencies', 'ai-implementation-cost-india', 'ai-in-manufacturing', 'ai-pilots-to-production', 'digital-twin-cost', 'digital-twin-existing-plc-data', 'digital-twin-in-manufacturing', 'digital-twin-uk-manufacturers', 'forward-deployed-engineer', 'predictive-maintenance-in-manufacturing', 'rag-vs-fine-tuning', 'software-development-rates'];
const upright = { width: 402, height: 714 }, phone = { isMobile: true, hasTouch: true, reducedMotion: 'reduce' } as const;
const open = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300); };
const turned = (page: Page) => page.waitForFunction(() => [...document.scripts].some((s) => /st-sideways-inner[^/]*\.js/.test(s.src))).then(() => page.waitForTimeout(400));
const heights = (page: Page) => page.evaluate(() => [...document.querySelectorAll('main section,footer.fz')].map((s) => Math.round(s.getBoundingClientRect().height)));
const inView = (page: Page, part: string) => page.locator(`#main ${part}`).first().evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 56, behavior: 'instant' }));

for (const path of ['/industries', '/industries/healthcare', '/about/how-we-work', '/about/our-story', '/about/life-at-rokkun', '/about/trust-and-security', '/careers', '/contact', '/insights/guides', '/insights/guides/ai-implementation-cost-india']) test(`${path}: no other screen uses the files, and turned back the page is as before`, async ({ browser }) => {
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
      await page.setViewportSize(upright); await page.waitForTimeout(900);
      expect(await heights(page)).toEqual(first);
      await expect(page.locator('#main :is(.rcp-i,.hv) :is(.pick,[role=button])')).toHaveCount(0);
    }
    await context.close();
  }
});

for (const [path, parts] of Object.entries(PAGES)) for (const [width, height, loaded] of [[667, 325, false], [744, 340, false], [874, 334, true], [874, 402, false]] as const) test(`${path}, ${width} by ${height}${loaded ? ', opened sideways' : ''}: every part fits under the header and every choice shows all of its words`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: loaded ? { width, height } : upright }), page = await context.newPage();
  await open(page, path); if (!loaded) await page.setViewportSize({ width, height }); await turned(page);
  if (path !== '/contact') { /* there the form stands under the headline */
    const button = (await page.locator('#main>section').first().locator('.btn').first().boundingBox())!;
    expect(button.y + button.height, 'the button of the banner').toBeLessThanOrEqual(height);
  }
  for (const [part, names] of parts) {
    const box = page.locator(`#main ${part}`).first(); await expect(box, part).toHaveCount(1);
    const choices = names === 'shadow' ? box.locator('.nm button') : names?.startsWith('page:') ? page.locator(names.slice(5)) : names ? box.locator(names) : null, count = choices ? await choices.count() : 1;
    expect(count, part).toBeGreaterThan(0);
    for (let k = 0; k < count; k++) {
      await inView(page, part); await page.waitForTimeout(60);
      if (choices && k) await choices.nth(k).evaluate((b: HTMLElement) => b.click());
      await page.waitForTimeout(300);
      const found = await box.evaluate((p) => {
        const room = p.getBoundingClientRect(), out: string[] = [];
        if (room.height > innerHeight - 51) out.push(`${Math.round(room.height)}px high`);
        for (const e of (p.shadowRoot ?? p).querySelectorAll('*')) {
          /* drawings, sheets that are closed, the cards under the top one, the wheel of names, the row of logos and the mark that travels over the steps */
          if (e.closest('.rk-pop,.vh,.t-v,.la-g,.sm-mq,.wh,.was,.ug-v,.od,.fk li:not(.on),.cr-hp-you,style') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
          for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent!.trim() && !/^(→|Sample)/.test(n.textContent!.trim())) {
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

/* a guide is read: its tables, price lists and lists of questions may run on. What is worked with fits, and no word is cut or lies on another */
for (const [width, height, loaded] of [[667, 325, false], [744, 340, false], [874, 334, true]] as const) test(`the guides at ${width} by ${height}${loaded ? ', opened sideways' : ''}: the button of the banner is in view, the answer stays beside what is filled in, nothing is cut`, async ({ browser }) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ ...phone, viewport: { width, height } }), page = await context.newPage(), all: string[] = [];
  for (const slug of GUIDES) {
    if (!loaded) await page.setViewportSize(upright);
    await open(page, `/insights/guides/${slug}`); if (!loaded) { await page.setViewportSize({ width, height }); await page.waitForTimeout(300); }
    all.push(...(await page.evaluate(() => {
      const out: string[] = [], room = innerHeight - 52, button = document.querySelector('.gd-hero .btn')!.getBoundingClientRect();
      if (button.bottom > innerHeight || button.right > innerWidth) out.push('the button is out of view');
      if (document.documentElement.scrollWidth > innerWidth) out.push('the page moves sideways');
      for (const c of document.querySelectorAll<HTMLElement>('.gd-calc')) {
        const [form, answer] = [...c.children] as HTMLElement[]; if (answer.getBoundingClientRect().left < form.getBoundingClientRect().right - 1) out.push('the answer stands under the form');
        const high = c.matches('.gd-check') ? (answer.firstElementChild as HTMLElement).offsetHeight : c.offsetHeight; if (high > room + 24) out.push(`${c.className} ${high}px high`);
        for (const i of c.querySelectorAll<HTMLElement>('input:not([type]),.btn')) if (i.scrollWidth > i.clientWidth + 1) out.push(`no room for ${(i as HTMLInputElement).value || i.textContent}`);
      }
      for (const f of document.querySelectorAll<HTMLElement>('.gd-flow,.gd-stats')) if (f.offsetHeight > room) out.push(`${f.className} ${f.offsetHeight}px high`);
      /* the number of a source has a little room around it to tap */
      for (const e of document.querySelectorAll<HTMLElement>('.gd-sizes li,.gd-stats>div,.gd-form>div:not(.gd-cur),.gd-ticks label,.gd-out,.gd-flow li,.gd-ask li,.gd-links a,.gd-t :is(th,td)')) if (e.scrollWidth > e.clientWidth + 5) out.push(`cut: ${e.textContent!.slice(0, 30)}`);
      return out;
    })).map((x) => `${slug}: ${x}`));
  }
  expect(all).toEqual([]);
  await context.close();
});

test('guides: three across, the filters open inside the screen, a table keeps the names of its columns in view', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 744, height: 340 } }), page = await context.newPage();
  await open(page, '/insights/guides');
  expect(new Set(await page.locator('.gl-i:visible').evaluateAll((l) => l.slice(0, 3).map((x) => Math.round(x.getBoundingClientRect().top)))).size).toBe(1);
  for (let k = 0; k < 4; k++) { await inView(page, '.gl-fil'); await page.locator('.gl-pick-b').nth(k).tap(); const list = (await page.locator('.gl-pick>ul').nth(k).boundingBox())!; expect(list.x).toBeGreaterThanOrEqual(18); expect(list.x + list.width).toBeLessThanOrEqual(726); expect(list.y + list.height, `filter ${k}`).toBeLessThanOrEqual(340); await page.locator('.gl-pick-b').nth(k).tap(); }
  await open(page, '/insights/guides/digital-twin-cost');
  await page.locator('.gd-t').first().evaluate((t) => scrollTo({ top: t.getBoundingClientRect().top + scrollY + 160, behavior: 'instant' })); await page.waitForTimeout(200);
  expect(Math.round((await page.locator('.gd-t').first().locator('th').first().boundingBox())!.y)).toBe(52);
  await context.close();
});

test('a tap and a swipe open the next entry, and one is always open', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 744, height: 340 } }), page = await context.newPage();
  const finger = await context.newCDPSession(page);
  const swipe = async (part: string, on: string) => {
    await inView(page, part); await page.waitForTimeout(200);
    const at = (type: string, x?: number) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 200 }] } as never);
    await at('touchStart', 420); for (let x = 400; x >= 180; x -= 20) await at('touchMove', x); await at('touchEnd');
    await expect(page.locator(`#main ${part}`).first().locator(on), part).toHaveCount(1); await page.waitForTimeout(500); /* the tap that ends a swipe is not one */
  };
  await open(page, '/industries/healthcare'); await turned(page);
  await swipe('.hv', 'li:nth-child(2).pick'); await swipe('.rcp-i', 'li:nth-child(2).pick');
  await page.locator('.hv>li>h3').nth(0).tap(); await expect(page.locator('.hv>li').nth(0)).toHaveClass(/pick/);
  await open(page, '/about/trust-and-security'); await turned(page);
  await swipe('.tm-q .bd', '.rk-row:nth-child(2)[open]');
  for (let k = 0; k < 2; k++) { await page.locator('.tm-q summary').nth(3).tap(); await expect(page.locator('.tm-q [open]')).toHaveCount(1); await expect(page.locator('.tm-q .rk-row').nth(3)).toHaveAttribute('open'); }
  await open(page, '/careers'); await turned(page);
  for (let k = 0; k < 2; k++) { await page.locator('.cr-pn button').nth(1).tap(); await expect(page.locator('.cr-pn [aria-expanded=true]')).toHaveCount(1); await expect(page.locator('.cr-pn button').nth(1)).toHaveAttribute('aria-expanded', 'true'); }
  await open(page, '/about/our-story'); await turned(page);
  await page.locator('.sm-ly>li').nth(1).tap(); await expect(page.locator('.sm-ly>li').nth(1)).toHaveClass(/now/);
  await context.close();
});

/* a movement of the upright page can give the parts of an entry another place to stand for half a second (27 Dec 2026) */
for (const path of ['/industries', '/industries/healthcare', '/about/how-we-work', '/about/our-story', '/about/life-at-rokkun', '/about/trust-and-security', '/careers', '/contact']) test(`${path}, with movement on: nothing jumps while a choice opens`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'no-preference', viewport: upright }), page = await context.newPage();
  await open(page, path); await page.setViewportSize({ width: 874, height: 402 }); await turned(page);
  for (const [part, names] of PAGES[path]) {
    if (!names || names === 'shadow' || names.startsWith('page:')) continue;
    await inView(page, part); await page.waitForTimeout(1200);
    const jumps = await page.locator(`#main ${part}`).first().evaluate(async (p, q) => {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      const places = () => new Map([...p.querySelectorAll('p,h3,b,span,small,li')].filter((e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('.wh,.la-g,.cr-hp-you')).map((e) => [e, e.getBoundingClientRect().top - p.getBoundingClientRect().top]));
      const out: string[] = [];
      for (const name of [...p.querySelectorAll<HTMLElement>(q)].slice(1, 3)) {
        name.click(); await wait(350); const early = places(); await wait(900); const late = places();
        for (const [e, y] of late) if (early.has(e) && Math.abs(early.get(e)! - y) > 40) out.push(`${e.textContent!.trim().slice(0, 30)} by ${Math.round(early.get(e)! - y)}`);
      }
      return out;
    }, names);
    expect(jumps, part).toEqual([]);
  }
  await context.close();
});
