/**
 * The questions of a page are one component (docs/STYLE.md, "Questions"): on every page they look, open and close the same.
 * Each page is measured and compared with the first one. And no upright blue line stands beside a row, a list or a text ("Lines").
 */
import fs from 'node:fs';
import path from 'node:path';
import { test, expect, type Page } from '@playwright/test';
import { pages } from './pages';

const OUT = path.resolve(import.meta.dirname, '../out');
const html = (p: string) => [`${p}.html`, `${p}/index.html`].map((f) => path.join(OUT, f)).find((f) => fs.existsSync(f));
const withFaq = pages.map((p) => p.path).filter((p) => { const f = html(p); return f && /id="faq"/.test(fs.readFileSync(f, 'utf8')); });
const screens = [{ name: 'computer', width: 1440, height: 900 }, { name: 'upright tablet', width: 820, height: 1100 }, { name: 'phone', width: 390, height: 844 }];

/** Everything a visitor can see of the questions, apart from the words. */
const look = (page: Page) => page.evaluate(async () => {
  const faq = document.querySelector('#faq')!, rows = [...faq.querySelectorAll('.faq-i')], row = rows[1], button = row.querySelector('button')!;
  button.click();
  await new Promise((r) => setTimeout(r, 150));
  for (const a of document.getAnimations()) if (Number.isFinite(Number(a.effect?.getComputedTiming().endTime))) a.finish();
  await new Promise((r) => setTimeout(r, 30));
  const of = (e: Element | null, ...names: string[]) => { if (!e) return null; const c = getComputedStyle(e); return names.map((n) => c.getPropertyValue(n)).join(' | '); };
  const text = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'color'], box = ['padding', 'margin', 'background-color', 'border-top', 'border-bottom', 'border-left'];
  const r = (e: Element) => e.getBoundingClientRect(), h2 = faq.querySelector('h2')!, list = faq.querySelector('.faq-l')!, eyebrow = faq.querySelector('.faq-e')!, small = innerWidth < 981;
  const marks = [row, button, row.querySelector('.faq-a')!, row.querySelector('h3')!].flatMap((e) => ['::before', '::after'].map((q) => getComputedStyle(e, q).content)).filter((c) => c !== 'none');
  return {
    section: of(faq, ...box), eyebrow: of(eyebrow, ...text), headline: of(h2, ...text), 'under the eyebrow': Math.round(r(h2).top - r(eyebrow).bottom),
    'headline from the left': Math.round(r(h2).left), list: `${Math.round(r(list).left)} ${Math.round(r(list).width)}`, stays: of(faq.querySelector('.faq-h'), 'position', 'top'),
    question: of(button.querySelector('span'), ...text), open: button.getAttribute('aria-expanded'), row: of(row, ...box), button: of(button, 'padding', 'min-height', 'gap', 'background-color'),
    'closed question': of(rows[2].querySelector('button span'), ...text), number: of(button.querySelector('small'), 'display', 'font-size', 'color'), plus: of(button.querySelector('i'), 'width', 'height', 'background-color'),
    'question from the row': Math.round(r(button.querySelector('span')!).left - r(row).left), answer: of(row.querySelector('.faq-a p'), ...text), 'answer from the row': Math.round(r(row.querySelector('.faq-a p')!).left - r(row).left),
    'lines beside the row': marks.length, 'open rows': faq.querySelectorAll('.faq-i.open').length,
    'rows in the page': small ? rows.filter((x) => x.checkVisibility()).length <= 7 : rows.every((x) => x.checkVisibility()),
  };
});

for (const s of screens) test.describe(s.name, () => {
  test.use({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 981, hasTouch: s.width < 981, reducedMotion: 'reduce' });
  test('the questions look and open the same on every page', async ({ page }) => {
    test.setTimeout(180_000);
    expect(withFaq.length).toBeGreaterThan(40);
    let first: Awaited<ReturnType<typeof look>> | undefined;
    for (const p of withFaq) {
      await page.goto(p);
      await expect(page.locator('#faq'), p).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      const now = await look(page);
      first ??= now;
      expect.soft(now, `${p} is not like ${withFaq[0]}`).toEqual(first);
    }
    expect(first!['lines beside the row']).toBe(0);
    expect(first!['open rows']).toBe(1);
  });
});

/** docs/STYLE.md: "An arrow up in its square: a drawer comes up." */
test('the row that opens the drawer has the arrow up in its square', async ({ browser }) => {
  test.setTimeout(120_000);
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  let seen = 0;
  for (const p of withFaq.filter((x) => /class="faq-m"/.test(fs.readFileSync(html(x)!, 'utf8')))) {
    await page.goto(p);
    const mark = await page.locator('.faq-m i').evaluate((i) => {
      const c = getComputedStyle(i), svg = i.querySelector('svg')!, a = getComputedStyle(svg), b = i.getBoundingClientRect(), v = svg.getBoundingClientRect();
      const mid = (m: number, n: number) => Math.round((m + n) / 2);
      return { square: `${c.width} ${c.height}`, tint: c.backgroundColor, arrow: `${a.width} ${a.height} ${a.stroke} ${a.strokeWidth}`, 'other marks': ['::before', '::after'].filter((q) => getComputedStyle(i, q).content !== 'none').length, 'in the middle': mid(v.left, v.right) === mid(b.left, b.right) && mid(v.top, v.bottom) === mid(b.top, b.bottom) };
    });
    expect.soft(mark, p).toEqual({ square: '36px 36px', tint: 'rgb(234, 240, 255)', arrow: '16px 16px rgb(20, 61, 178) 1.6px', 'other marks': 0, 'in the middle': true });
    seen++;
  }
  expect(seen).toBeGreaterThan(0);
  await page.close();
});

test('a question has its own address, also when it stands in the drawer', async ({ browser }) => {
  for (const s of [screens[0], screens[2]]) {
    const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 981, hasTouch: s.width < 981, reducedMotion: 'reduce' });
    for (const p of ['/about/how-we-work', '/ai-transformation/run-and-scale']) {
      await page.goto('about:blank');
      await page.goto(`${p}#faq-9`);
      await expect(page.locator('#faq-9 button')).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('#faq-9 .faq-a')).toBeInViewport();
    }
    await page.close();
  }
});

test('on a computer the headline stays while the questions pass, and it has room to', async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const p of withFaq) {
    await page.goto(p);
    const room = await page.evaluate(() => (document.querySelector('.faq-l') as HTMLElement).offsetHeight - (document.querySelector('.faq-h') as HTMLElement).offsetHeight);
    expect.soft(room, `${p}: the questions are too short beside the headline`).toBeGreaterThanOrEqual(200);
  }
});

/** Lines that join the steps of a timeline or the parts of a picture. They stand between two marks, not beside a row. */
const joins = '.gd-flow,.dsn-hd,.tmx-ms,.wt-d,.pk-ox,#cs8s,#data .ln,#start li,#tsJ .ln';
for (const s of screens) for (let part = 0; part < 4; part += 1) test(`${s.name}: no upright blue line beside a row, a list or a text (${part + 1} of 4)`, async ({ browser }) => {
  test.setTimeout(180_000);
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 981, hasTouch: s.width < 981, reducedMotion: 'reduce' });
  for (const p of pages.map((x) => x.path).filter((_, i) => i % 4 === part)) {
    await page.goto(p);
    await page.waitForTimeout(200);
    const found = await page.evaluate(async (skip) => {
      const got = new Set<string>();
      const blue = (c: string) => [...c.matchAll(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/g)].some(([, r, g, b, a]) => Number(a ?? 1) > 0.35 && +b > 120 && +b - +r > 60 && +b - +g > 30);
      const name = (e: Element) => `${e.closest('section[id]')?.id ?? ''} ${e.tagName.toLowerCase()}.${String(e.className).split(' ').join('.')}`;
      const scan = () => {
        for (const e of document.querySelectorAll('main *, .rk-pop *')) {
          if (e.closest('svg') || e.closest(skip)) continue;
          const c = getComputedStyle(e);
          if (c.display === 'none' || c.visibility === 'hidden') continue;
          const box = e.getBoundingClientRect(), side = parseFloat(c.borderLeftWidth), inset = /(rgba?\([^)]*\)) ([2-6])px 0px 0px 0px inset/.exec(c.boxShadow);
          if (box.height < 28) continue;
          if ((side >= 1.5 && c.borderLeftStyle !== 'none' && blue(c.borderLeftColor) && !blue(c.borderTopColor)) || (inset && blue(inset[1]))) got.add(name(e));
          if (box.width >= 1 && box.width <= 4 && (blue(c.backgroundColor) || blue(c.backgroundImage))) got.add(name(e));
          for (const q of ['::before', '::after']) {
            const d = getComputedStyle(e, q), w = parseFloat(d.width);
            if (d.content !== 'none' && d.display !== 'none' && w >= 1 && w <= 4 && parseFloat(d.height) >= 28 && (blue(d.backgroundColor) || blue(d.backgroundImage))) got.add(`${name(e)}${q}`);
          }
        }
      };
      scan();
      const buttons = [...document.querySelectorAll<HTMLElement>('main button[aria-expanded], main [role=tab], main button[aria-pressed], main button[aria-current]')].filter((b) => b.checkVisibility() && !b.hasAttribute('aria-haspopup')).slice(0, 60);
      for (const [i, b] of buttons.entries()) { b.click(); if (i % 6 === 5 || i === buttons.length - 1) { await new Promise((r) => setTimeout(r, 100)); scan(); } }
      return [...got];
    }, joins);
    expect.soft(found, `${p}: the name turns #143DB2 instead`).toEqual([]);
  }
  await page.close();
});
