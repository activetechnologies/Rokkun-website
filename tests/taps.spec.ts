/**
 * What a finger feels, on every page of a phone (Akshay, 25 Dec 2026): nothing jerks while a row or a button is tapped, and no hover is left behind.
 * Every frame after the tap is measured, with movement on. The other tests look before and after, or with movement off, and missed the jerks.
 */
import { expect, test, type Page } from '@playwright/test';
import { pages } from './pages';

const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' as const };
const ready = async (page: Page, path: string) => { await page.goto(path); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400); };

for (const { path } of pages) {
  test(`${path}: rows and buttons move without a jerk`, async ({ browser }) => {
    test.setTimeout(120_000);
    const context = await browser.newContext(phone), page = await context.newPage();
    await ready(page, path);
    const wrong = await page.evaluate(async () => {
      const ROW = 'button[aria-expanded]:not([aria-haspopup]),[role=button][aria-expanded]:not([aria-haspopup]),summary', out: string[] = [];
      /** The blocks under the tapped row, to see that they do not snap to another place when the glide ends. */
      const under = (b: HTMLElement) => [...document.querySelectorAll<HTMLElement>('main section,main section>.w>*')].filter((e) => e.offsetHeight > 0 && (b.compareDocumentPosition(e) & 4) > 0);
      let snap = 0;
      const wait = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
      /** Taps and notes where the tapped thing and the page stand in every frame. */
      const tap = async (b: HTMLElement, ms: number) => {
        b.scrollIntoView({ block: 'center', behavior: 'instant' });
        for (let k = 0, same = 0, at = NaN; k < 25 && same < 3; k++) { const now = b.getBoundingClientRect().top; same = now === at ? same + 1 : 0; at = now; await wait(80); }
        // its entrance is over: a slow machine can stand still for a moment in the middle of one
        const comesIn = () => { for (let n: Element | null = b; n; n = n.parentElement) if (n.getAnimations().some((x) => x.playState === 'running' && x.timeline === document.timeline && Number.isFinite(x.effect?.getComputedTiming().endTime))) return true; return false; };
        for (let k = 0; k < 40 && comesIn(); k++) await wait(50);
        const blocks = under(b); let before: number[] = []; snap = 0; const start = performance.now();
        const seen: [number, number, number][] = [[b.getBoundingClientRect().top, scrollY, performance.now()]]; b.focus({ preventScroll: true }); b.click();
        for (const end = performance.now() + ms; performance.now() < end;) { await new Promise((r) => { requestAnimationFrame(r); }); seen.push([b.getBoundingClientRect().top, scrollY, performance.now()]);
          const now = blocks.map((e) => (Number(getComputedStyle(e).opacity) > .6 ? e.getBoundingClientRect().top : NaN)), n = seen.length; // one that is only just coming in cannot be seen yet
          if (seen[n - 1][2] - start > 620 && seen[n - 1][2] - seen[n - 2][2] < 34) now.forEach((t, i) => { const d = Math.abs(t - before[i]); if (t < innerHeight && d > snap) snap = d; });
          before = now;
        }
        return seen;
      };
      // .lm-hw is a wheel of names: the chosen one turns to the top
      const shown = (b: HTMLElement) => b.offsetWidth > 0 && !b.closest('.lm-hw,.rk-pop,[inert],[aria-hidden=true],dialog,form') && getComputedStyle(b).visibility !== 'hidden';
      const name = (b: HTMLElement) => `${b.closest('section,footer')?.id || 'footer'} "${b.textContent!.trim().slice(0, 28)}"`;
      const some = (list: HTMLElement[]) => { const from = new Map<Element, number>(); return list.filter((b) => { const s = b.parentElement!.parentElement!.parentElement!, n = from.get(s) ?? 0; from.set(s, n + 1); return n < 3; }); };

      for (const b of some([...document.querySelectorAll<HTMLElement>(`main :is(${ROW}),footer :is(${ROW})`)].filter(shown))) {
        if (!shown(b)) continue;
        const seen = await tap(b, 900), tops = seen.map((x) => x[0]), first = tops[0], last = tops[tops.length - 1], low = Math.min(first, last) - 2, high = Math.max(first, last) + 2;
        const off = tops.find((t) => t < low || t > high); if (off !== undefined) out.push(`${name(b)}: from ${Math.round(first)} to ${Math.round(last)} by way of ${Math.round(off)}`);
        if (snap > 9) out.push(`${name(b)}: a block under it snapped ${Math.round(snap)}px at the end`);
        const turns = new Set(seen.slice(1).map((x) => x[1])).size; if (turns > 2) out.push(`${name(b)}: the page scrolled ${turns} times`);
        if (last < 0 || last > innerHeight) out.push(`${name(b)}: left the screen`);
        // a slow test machine may skip frames; only a jump between two frames in a row is one
        const jump = Math.max(0, ...tops.slice(1).map((t, i) => (seen[i + 1][2] - seen[i][2] < 34 ? Math.abs(t - tops[i]) : 0))), way = Math.abs(last - first);
        if (way > 60 && jump > way * .5) out.push(`${name(b)}: jumped ${Math.round(jump)}px in one frame`);
      }
      // a tab, a step, a choice: it stays where it is and the page does not scroll
      const choice = ':is([role=tab],[aria-pressed],[role=radio],[aria-current],.pk-t,.pk-nx,.rkh-nx,.nxb):is(button)';
      for (const b of some([...document.querySelectorAll<HTMLElement>(`main ${choice}:not([aria-expanded],[aria-haspopup],[data-go])`)].filter(shown))) {
        if (!shown(b) || (b as HTMLButtonElement).disabled) continue;
        const seen = await tap(b, 420), y = seen[0][1], bad = seen.find((x) => Math.abs(x[0] - seen[0][0]) > 2 || Math.abs(x[1] - y) > 1);
        if (bad) out.push(`${name(b)}: moved from ${Math.round(seen[0][0])} to ${Math.round(bad[0])}, the page from ${Math.round(y)} to ${Math.round(bad[1])}`);
      }
      return out;
    });
    expect(wrong).toEqual([]);
    await context.close();
  });

  test(`${path}: a finger leaves no hover behind`, async ({ browser }) => {
    const context = await browser.newContext(phone), page = await context.newPage();
    await ready(page, path); await page.waitForTimeout(1000);
    const left = await page.evaluate(() => {
      const out: string[] = [];
      const walk = (rules: CSSRuleList) => { for (const r of rules) {
        if (r instanceof CSSMediaRule && !matchMedia(r.conditionText).matches) continue;
        if (r instanceof CSSStyleRule && /:hover/.test(r.selectorText)) out.push(r.selectorText.slice(0, 120));
        if ('cssRules' in r) walk(r.cssRules as CSSRuleList);
      } };
      const parts = [document, ...[...document.querySelectorAll('*')].flatMap((e) => (e.shadowRoot ? [e.shadowRoot] : []))];
      parts.forEach((p) => [...p.styleSheets].forEach((s) => { if (!s.disabled && matchMedia(s.media.mediaText || 'all').matches) try { walk(s.cssRules); } catch { /* from elsewhere */ } }));
      return out.slice(0, 5);
    });
    expect(left).toEqual([]);
    await context.close();
  });
}

/* the focus comes before the click: a card that already opens on the focus moves away under the finger */
test('/careers: the last benefit card opens in place while the first one closes', async ({ browser }) => {
  const context = await browser.newContext(phone), page = await context.newPage();
  await ready(page, '/careers');
  const cards = page.locator('#join .cr-pn>button'), last = cards.last();
  await expect(cards.first()).toHaveAttribute('aria-expanded', 'true');
  await last.evaluate((b) => { scrollBy({ top: b.getBoundingClientRect().top - innerHeight * .6, behavior: 'instant' }); }); await page.waitForTimeout(700);
  const tops = await last.evaluate(async (b: HTMLElement) => {
    const out = [b.getBoundingClientRect().top]; b.focus({ preventScroll: true }); b.click();
    for (const end = performance.now() + 900; performance.now() < end;) { await new Promise((r) => { requestAnimationFrame(r); }); out.push(b.getBoundingClientRect().top); }
    return out;
  });
  await expect(last).toHaveAttribute('aria-expanded', 'true'); await expect(cards.first()).toHaveAttribute('aria-expanded', 'false');
  expect(Math.abs(tops[1] - tops[0])).toBeLessThan(Math.max(60, Math.abs(tops[tops.length - 1] - tops[0]) * .5));
  expect(tops[tops.length - 1]).toBeGreaterThanOrEqual(78);
  await context.close();
});

/* Akshay, 25 Dec 2026: accordions opened too fast. A row takes its time, starts softly and never overlaps the next one, on a computer and on a phone */
for (const [name, path, rows, size] of [
  ['questions on a computer', '/ai-transformation/ai-strategy', '#faq .faq-i button', { viewport: { width: 1440, height: 900 } }],
  ['a case study on a computer', '/insights/case-studies/ai-workspace', '.ks-rows button', { viewport: { width: 1440, height: 900 } }],
  ['questions on a phone', '/about/how-we-work', '#faq .faq-i button', phone],
  ['the footer on a phone', '/privacy-policy', 'footer .rf-b', phone],
] as const) {
  test(`${name}: a row opens softly`, async ({ browser }) => {
    const context = await browser.newContext({ ...size, reducedMotion: 'no-preference' }), page = await context.newPage();
    await ready(page, path);
    const row = page.locator(rows).nth(1);
    await row.evaluate((b) => b.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(1000);
    const seen = await row.evaluate(async (b, sel) => {
      const all = [...document.querySelectorAll<HTMLElement>(sel)], next = all[all.indexOf(b as HTMLElement) + 1], top = () => next.getBoundingClientRect().top;
      const from = top(), start = performance.now(); (b as HTMLElement).click();
      const clipped = document.getAnimations().some((a) => (a.effect as KeyframeEffect).getKeyframes().some((k) => k.clipPath || k.height));
      const times = document.getAnimations().filter((a) => (a.effect as KeyframeEffect).getKeyframes().some((k) => k.translate && k.translate !== 'none')).map((a) => Number(a.effect!.getComputedTiming().duration));
      const out: [number, number][] = [], over: number[] = [0];
      const part = (document.getElementById(b.getAttribute('aria-controls') ?? '') ?? b.closest('.rf-g')!.querySelector('.rf-ls'))!; // the frame that uncovers the text
      while (performance.now() - start < 1000) { await new Promise((r) => { requestAnimationFrame(r); }); out.push([performance.now() - start, top() - from]); over.push(part.getBoundingClientRect().bottom - top()); }
      return { out, clipped, times, over: Math.max(...over) };
    }, rows);
    const way = seen.out[seen.out.length - 1][1];
    expect(way).toBeGreaterThan(40);
    expect(seen.clipped, 'only what a phone moves by itself: no clip-path, no height').toBe(false);
    expect(seen.over, 'the text is uncovered, never laid over the next row').toBeLessThan(2);
    expect(Math.min(...seen.times)).toBeGreaterThanOrEqual(480);
    expect(seen.out.find((x) => x[1] >= way / 2)![0], 'half open').toBeGreaterThan(90);
    await context.close();
  });
}

test('the footer on a phone: one group is open at a time', async ({ browser }) => {
  const context = await browser.newContext(phone), page = await context.newPage();
  await ready(page, '/privacy-policy');
  const rows = page.locator('footer .rf-b');
  await rows.nth(1).click(); await page.waitForTimeout(900); await rows.nth(0).click();
  await expect(rows.nth(0)).toHaveAttribute('aria-expanded', 'true'); await expect(rows.nth(1)).toHaveAttribute('aria-expanded', 'false');
  await context.close();
});

/* a busy phone can start a movement a frame late: until then every row stands where it stood, never at its new place for one frame */
test('the footer on a phone: nothing flashes when the movement starts late', async ({ browser }) => {
  const context = await browser.newContext(phone), page = await context.newPage();
  await ready(page, '/privacy-policy');
  const rows = page.locator('footer .rf-b');
  await rows.nth(0).click(); await page.waitForTimeout(900);
  const tops = await rows.nth(1).evaluate((b: HTMLElement) => {
    b.scrollIntoView({ block: 'center', behavior: 'instant' });
    const before = b.getBoundingClientRect().top, y = scrollY; b.click();
    document.getAnimations().filter((a) => a.timeline === document.timeline && !(a instanceof CSSTransition) && !(a instanceof CSSAnimation)).forEach((a) => { a.pause(); a.currentTime = -1; });
    return [before, b.getBoundingClientRect().top, scrollY - y];
  });
  expect(Math.abs(tops[1] - tops[0]), `the row before and after the tap: ${tops.join(', ')}`).toBeLessThan(2);
  await context.close();
});

/* Akshay, 26 Dec 2026: the row ran away from the finger, or its text opened behind the chapter bar */
for (const [name, path, rows] of [
  ['questions', '/ai-transformation/ai-strategy', '#faq h3>button'], ['questions of a service page', '/about/how-we-work', '#faq .faq-i button'], ['What we do', '/ai-first-software/build', '#offer .stb-t button'],
  ['the sheets', '/ai-transformation/ai-strategy', '#offer .pk-sn button'], ['the homepage sheets', '/', '#startups .trn button'], ['the legal pages', '/privacy', 'main .sf-h>button'],
] as const) {
  test(`${name}: the row stays under the finger and its text can be read`, async ({ browser }) => {
    const context = await browser.newContext(phone), page = await context.newPage();
    await ready(page, path);
    const list = page.locator(rows), count = Math.min(3, await list.count());
    for (const from of [200, 560]) for (let k = 0; k < count; k++) {
      const row = list.nth(k); if (await row.getAttribute('aria-expanded') === 'true') continue;
      await row.evaluate((b, y) => { b.scrollIntoView({ block: 'center', behavior: 'instant' }); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); }, from); await page.waitForTimeout(700);
      const at = await row.evaluate((b) => { const y = b.getBoundingClientRect().top; (b as HTMLElement).click(); return y; }); await page.waitForTimeout(900);
      const now = await row.evaluate((b) => {
        let text: Element | null | undefined = document.getElementById(b.getAttribute('aria-controls') ?? '') ?? b.closest('.pk-s')?.querySelector('.pk-sb');
        for (let e: Element | null = b; !text && e; e = e.parentElement) text = e.nextElementSibling;
        const bar = [...document.querySelectorAll('.pk-dock,.qt,.abd,.dk')].filter((e) => { const s = getComputedStyle(e); return s.position === 'fixed' && s.visibility !== 'hidden'; }).map((e) => e.getBoundingClientRect().top);
        return { top: b.getBoundingClientRect().top, end: text!.getBoundingClientRect().bottom, free: Math.min(innerHeight, ...bar) };
      });
      expect(now.top, `row ${k + 1}, tapped at ${Math.round(at)}: it never goes down`).toBeLessThan(at + 2);
      expect(now.top, `row ${k + 1}: below the header`).toBeGreaterThanOrEqual(79);
      if (now.top > 82) expect(now.end, `row ${k + 1}: its text ends above the chapter bar`).toBeLessThanOrEqual(now.free + 1);
      if (now.top < at - 2 && now.top > 82) expect(now.end, `row ${k + 1}: it went up no further than its text needs`).toBeGreaterThan(now.free - 30);
    }
    await context.close();
  });
}
