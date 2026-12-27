/** The For tech startups pages on a phone held sideways (docs/STYLE.md, "Phones held sideways"). Overlaps are measured in sideways.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

/* each page's own parts: the part, and the names to tap in it ("shadow" = the names of What we build, which draws itself in a shadow root) */
const PAGES: Record<string, readonly (readonly [part: string, names?: string])[]> = {
  'ai-engineering': [['#rk-bento', 'shadow']],
  'cybersecurity-and-ai-security': [['#attack .rk-rows', 'summary'], ['#redteam .rk-rows', 'summary'], ['#partners .rk-rows', 'summary']],
  'data-engineering': [['#rk-bento', 'shadow'], ['#sg', '.sg-s']],
  'devops-and-cloud-engineering': [['#rk-bento', 'shadow'], ['#rvm']],
  'forward-deployment-engineering': [['#rk-bento', 'shadow'], ['#fit .rk-rows', 'summary'], ['#loop .rk-rows', 'summary']],
  'product-and-software-engineering': [['#pwr', '.pwm-p'], ['#design .dsn-l', '.sf-b'], ['#reeng .rk-rows', 'summary']],
  'qa-engineering': [['#rk-bento', 'shadow'], ['#catch .rk-rows', 'summary'], ['.cv-card', '.cv-t']],
  'remote-engineering-teams': [['#rk-bento', 'shadow'], ['.tmx-map'], ['#hrm', '.hrm-c']],
};
const SHARED = [['#stk', '.sc h3'], ['.stb', '.stb-t button'], ['.rkh-c', '.rkh-v h3'], ['.rkc-i', '[role=tab]'], ['.rcp-i', 'li>div>b'], ['#paper .stp'], ['#txg']] as const;
const upright = { width: 402, height: 714 }, phone = { isMobile: true, hasTouch: true, reducedMotion: 'reduce' } as const;
const open = async (page: Page, slug: string) => { await page.goto(`/tech-startups/${slug}`); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300); };
const heights = (page: Page) => page.evaluate(() => [...document.querySelectorAll('main section,footer.fz')].map((s) => Math.round(s.getBoundingClientRect().height)));

for (const slug of Object.keys(PAGES)) test(`${slug}: no other screen uses the files, and turned back the page is as before`, async ({ browser }) => {
  for (const [width, height, touch] of [[402, 714, true], [768, 1024, true], [884, 768, true], [744, 340, false], [1440, 900, false]] as const) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' }), page = await context.newPage();
    const asked: string[] = []; page.on('request', (r) => { if (/st-sideways[^/]*\.js/.test(r.url())) asked.push(r.url()); });
    await open(page, slug);
    const links = page.locator('link[href*="st-sideways"]');
    await expect(links).toHaveCount(2);
    expect(await links.evaluateAll((l) => l.map((x) => matchMedia((x as HTMLLinkElement).media).matches)), `${width}x${height}`).toEqual([false, false]);
    expect(asked, `${width}x${height}`).toEqual([]);
    if (width === 402) {
      const first = await heights(page);
      await page.setViewportSize({ width: 744, height: 340 }); await expect(page.locator('#stk .pick')).toHaveCount(1);
      await page.setViewportSize(upright); await page.waitForTimeout(600);
      expect(await heights(page)).toEqual(first);
      await expect(page.locator('#m :is(#stk,.rcp-i) :is(.pick,[role=button])')).toHaveCount(0);
    }
    await context.close();
  }
});

for (const [slug, own] of Object.entries(PAGES)) for (const [width, height, loaded] of [[667, 325, false], [744, 340, false], [874, 334, true], [874, 402, false]] as const) test(`${slug}, ${width} by ${height}${loaded ? ', opened sideways' : ''}: every part fits under the header and every choice shows all of its words`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: loaded ? { width, height } : upright }), page = await context.newPage();
  await open(page, slug); if (!loaded) await page.setViewportSize({ width, height }); await expect(page.locator('#stk .pick')).toHaveCount(1);
  const button = (await page.locator('.hx .btn').first().boundingBox())!;
  expect(button.y + button.height).toBeLessThanOrEqual(height);
  for (const [part, names] of [...SHARED, ...own]) {
    const box = page.locator(`#m ${part}`).first();
    if (!(await box.count())) { expect(['.rkc-i', '#paper .stp', '#txg'], `${part} is missing`).toContain(part); continue; }
    const choices = names === 'shadow' ? box.locator('.nm button') : names ? box.locator(names) : null, count = choices ? await choices.count() : 1;
    expect(count, part).toBeGreaterThan(0);
    for (let k = 0; k < count; k++) {
      await box.evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 56, behavior: 'instant' })); await page.waitForTimeout(60);
      if (choices && k) await choices.nth(k).evaluate((b: HTMLElement) => b.click());
      await page.waitForTimeout(250);
      const found = await box.evaluate((p) => {
        const room = p.getBoundingClientRect(), out: string[] = [];
        if (room.height > innerHeight - 51) out.push(`${Math.round(room.height)}px high`);
        for (const e of (p.shadowRoot ?? p).querySelectorAll('*')) {
          /* drawings, sheets that are closed, and the tools line that stands under its card */
          if (e.closest('.rk-pop,.shot,.vh,.t-v,.pwm-st,.dsn-w,.sg-tl,.sg-two+.sg-k,.tm-ring,style') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
          for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent!.trim()) {
            const range = document.createRange(); range.selectNodeContents(n); const b = range.getBoundingClientRect();
            /* the small print of the day drawing stands under it */
            if (b.width > 2 && !/^Hours are agreed/.test(n.textContent!.trim()) && (b.bottom > room.bottom + 2 || b.right > room.right + 2 || b.left < room.left - 2)) out.push(n.textContent!.trim().slice(0, 30));
          }
        }
        return out;
      });
      expect(found, `${part} ${k}`).toEqual([]);
    }
  }
  await context.close();
});

test('a tap and a swipe open the next entry, and one is always open', async ({ browser }) => {
  const context = await browser.newContext({ ...phone, viewport: { width: 744, height: 340 } }), page = await context.newPage();
  await open(page, 'cybersecurity-and-ai-security'); await expect(page.locator('#stk .pick')).toHaveCount(1);
  const finger = await context.newCDPSession(page);
  for (const [part, on] of [['#stk', '.sc:nth-child(2).pick'], ['.stb', 'h3:nth-of-type(2).on'], ['.rcp-i', 'li:nth-child(2).pick'], ['#attack .rk-rows', '.rk-row:nth-child(2)[open]']] as const) {
    await page.locator(part).first().evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' })); await page.waitForTimeout(200);
    const at = (type: string, x?: number) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 200 }] } as never);
    await at('touchStart', 420); for (let x = 400; x >= 180; x -= 20) await at('touchMove', x); await at('touchEnd');
    await expect(page.locator(part).first().locator(on), part).toHaveCount(1);
    await page.waitForTimeout(500); /* the tap that ends a swipe is not one */
  }
  const rows = page.locator('#attack .rk-rows');
  await rows.locator('summary').nth(3).tap(); await expect(rows.locator('[open]')).toHaveCount(1); await expect(rows.locator('.rk-row').nth(3)).toHaveAttribute('open');
  await rows.locator('summary').nth(3).tap(); await expect(rows.locator('[open]')).toHaveCount(1);
  await context.close();
});

/* a movement of the upright page gave the parts of a step another place to stand for half a second: "You own" jumped over the headline (27 Dec 2026) */
for (const [slug, own] of Object.entries(PAGES)) test(`${slug}, with movement on: nothing jumps while a choice opens`, async ({ browser }) => {
  const context = await browser.newContext({ ...phone, reducedMotion: 'no-preference', viewport: upright }), page = await context.newPage();
  await open(page, slug); await page.setViewportSize({ width: 874, height: 402 }); await expect(page.locator('#stk .pick')).toHaveCount(1);
  for (const [part, names] of [...SHARED, ...own]) {
    const box = page.locator(`#m ${part}`).first();
    if (!names || names === 'shadow' || part === '.stb' || !(await box.count())) continue; /* the sheets of What we do trade places on purpose */
    await box.evaluate((p) => scrollTo({ top: p.getBoundingClientRect().top + scrollY - 56, behavior: 'instant' })); await page.waitForTimeout(900);
    const jumps = await box.evaluate(async (p, q) => {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      const places = () => new Map([...p.querySelectorAll('p,h3,b,span,small,li')].filter((e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('.shot,.dsn-w,.pwm-st')).map((e) => [e, e.getBoundingClientRect().top - p.getBoundingClientRect().top]));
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
