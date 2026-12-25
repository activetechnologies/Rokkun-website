/**
 * The line under a link, a button's words or a card must be seen against what lies behind it, also while the pointer is on it
 * (docs/STYLE.md, "Lines under links"). A blue line on a blue surface cannot be seen: such a surface needs the class st-on-blue.
 */
import { test, expect, type Page } from '@playwright/test';
import { pages, widths } from './pages';

/** The least contrast between a line and its background, at the line's weakest point. */
const LEAST = 2.5;

type Line = { id: string; contrast: number; name: string };

/** Every line of at most 4px drawn as a background or as ::before / ::after, header and menu included, with its contrast as drawn now. */
const lines = (page: Page) => page.evaluate(() => {
  type C = [number, number, number, number];
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
  const parse = (s: string): C => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#000'; ctx.fillStyle = s; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const colours = (s: string) => (s.match(/rgba?\([^)]*\)/g) ?? []).map(parse);
  const lum = (c: C) => { const f = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a: C, b: C) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const over = (t: C, u: C): C => [0, 1, 2].map((i) => t[i] * t[3] + u[i] * (1 - t[3])).concat(1) as C;
  const thin = (s: CSSStyleDeclaration) => { const m = /\s([\d.]+)px$/.exec(s.backgroundSize.split(',')[0]); return s.backgroundImage.includes('gradient') && !!m && Number(m[1]) <= 4; };
  const fill = (s: CSSStyleDeclaration): C[] => { const g = thin(s) ? [] : colours(s.backgroundImage).filter((c) => c[3] > 0.5); if (g.length) return g; const k = parse(s.backgroundColor); return k[3] > 0 ? [k] : []; };
  /** The panel that grows over a button or a card on hover. */
  const panel = (el: Element): C[] => {
    const s = getComputedStyle(el, '::before'), box = el.getBoundingClientRect();
    if (s.content === 'none' || s.content === 'normal' || s.position !== 'absolute' || Number(s.opacity) < 0.9 || /matrix\(0,|, 0, 0, 0\)|matrix\(1, 0, 0, 0,/.test(s.transform)) return [];
    return parseFloat(s.width) > box.width * 0.9 && parseFloat(s.height) > box.height * 0.8 ? fill(s) : [];
  };
  const behind = (el: Element) => {
    const layers: C[][] = [];
    for (let n: Element | null = el; n; n = n.parentElement ?? (n.getRootNode() as ShadowRoot).host ?? null) {
      const found = [panel(n), fill(getComputedStyle(n))].filter((l) => l.length);
      layers.push(...found);
      if (found.some((l) => l.every((c) => c[3] > 0.98))) break;
    }
    let base: C[] = [[255, 255, 255, 1]];
    for (const l of layers.reverse()) base = l.flatMap((t) => base.map((u) => over(t, u))).slice(0, 8);
    return base;
  };
  const found: { id: string; contrast: number; name: string }[] = [];
  const visit = (root: Document | ShadowRoot) => {
    for (const el of root.querySelectorAll<HTMLElement>('*')) {
      if (el.shadowRoot) visit(el.shadowRoot);
      if (!(el instanceof HTMLElement) || !el.closest('a,button,summary') || !el.offsetWidth) continue;
      const add = (cs: C[]) => {
        const seen = cs.filter((c) => c[3] > 0.5); // see-through lines are dividers and rails, meant to be quiet
        if (!seen.length) return;
        const all = document as Document & { lines?: number };
        el.dataset.line ??= String(all.lines = (all.lines ?? 0) + 1);
        const contrast = Math.min(...behind(el).flatMap((b) => seen.map((c) => ratio(over(c, b), b))));
        found.push({ id: el.dataset.line, contrast: Number(contrast.toFixed(2)), name: `${el.closest('a,button,summary')!.className || el.tagName} "${(el.textContent ?? '').trim().slice(0, 40)}"` });
      };
      const s = getComputedStyle(el);
      if (thin(s)) add(colours(s.backgroundImage.split(/,(?=\s*(?:linear|radial))/)[0]));
      // under words only: on the link itself these are dividers, rails and the edge of a tab
      if (!el.matches('a,button,summary')) for (const q of ['::before', '::after']) {
        const t = getComputedStyle(el, q);
        // a line lies flat and is drawn from one side; plus signs, dots and rails are something else
        if (t.content !== 'none' && t.content !== 'normal' && t.position === 'absolute' && parseFloat(t.height) <= 4 && parseFloat(t.height) > 0 && parseFloat(t.width) >= 24) add([...colours(t.backgroundImage), parse(t.backgroundColor)]);
      }
    }
  };
  visit(document);
  return found;
}) as Promise<Line[]>;

/** Lines too faint at rest are looked at again with the pointer on them, because that is when most of them show. */
async function faint(page: Page) {
  const bad: string[] = [];
  for (const l of (await lines(page)).filter((x) => x.contrast < LEAST)) {
    const el = page.locator(`[data-line="${l.id}"]`);
    // the chapter bar comes in from below once the page has moved, and leaves again at the footer
    if (!(await el.evaluate((e) => e.getBoundingClientRect().top < innerHeight)) && await el.evaluate((e) => !!e.closest('.pk-dock,.abd'))) { await page.evaluate(() => scrollTo(0, innerHeight)); await expect(el).toBeInViewport(); }
    // on the phone layouts a closed row is blue and turns into a card once open, so the row is opened first
    const row = page.locator('.pk-s', { has: el });
    if (!(await el.isVisible()) && await row.count()) { await row.locator('.pk-sn button').first().click(); await expect(el).toBeVisible(); }
    // in a box that is still closed there is nothing to point at: the line counts as drawn, except on a button or box that a panel covers on hover
    if (!(await el.isVisible())) { if (!(await el.evaluate((e) => { const link = e.closest('a,button,summary')!, b = getComputedStyle(link, '::before'); return b.position === 'absolute' && b.content !== 'none'; }))) bad.push(`${l.name}: ${l.contrast}`); continue; }
    await el.hover({ force: true, timeout: 3000 });
    await expect.poll(async () => (await lines(page)).filter((x) => x.id === l.id).some((x) => x.contrast >= LEAST), { timeout: 1500 }).toBe(true)
      .catch(async () => { bad.push(`${l.name}: ${(await lines(page)).filter((x) => x.id === l.id).map((x) => x.contrast).join(', ')}`); });
  }
  return bad;
}

for (const w of widths) {
  test.describe(w.name, () => {
    test.use({ viewport: { width: w.width, height: w.height } });
    for (const p of pages) {
      for (const colorScheme of ['light', 'dark'] as const) {
        test(`${p.path} ${colorScheme}: every line under a link can be seen`, async ({ page }) => {
          await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
          await page.goto(p.path, { waitUntil: 'networkidle' });
          await page.waitForLoadState('load'); // on a busy machine the network can rest before the header is drawn
          expect(await faint(page)).toEqual([]);
        });
      }
    }
  });
}
