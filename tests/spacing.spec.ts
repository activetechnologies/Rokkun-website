/**
 * The space around sections never changes by accident (docs/STYLE.md, "Spacing").
 * Every section of every page is measured on desktop, tablet and phone and compared with tests/baselines/spacing.json.
 * On purpose? Run `npm run test:spacing:baseline` and commit the file: its diff shows exactly what moved.
 * Desktop is measured in a tall and a short window too: a section's space must not depend on the height of the window.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import { pages } from './pages';

const FILE = 'tests/baselines/spacing.json';
const PARTS = 'test-results/spacing';
const UPDATE = Boolean(process.env.UPDATE_SPACING);
const screens = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'tablet', width: 820, height: 1180 }, { name: 'phone', width: 390, height: 844 }];

/** Space inside the section's edges, then from its edges to the first and last words anyone can see. */
type Space = [paddingTop: number, paddingBottom: number, above: number, below: number];
type Measured = Record<string, Space>;
const baseline: Record<string, Measured> = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};

/** Sections that fill the window on purpose, so their space follows its height: page banners and the closing band. */
const FILLS_WINDOW = ['hx', 'top', 'contact'];

/** The page reloads itself when its window crosses 980px, so the window changes size on an empty page. */
async function open(page: Page, path: string, width: number, height: number): Promise<void> {
  await page.goto('about:blank');
  await page.setViewportSize({ width, height });
  await page.goto(path);
}

async function measure(page: Page): Promise<Measured> {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  return page.evaluate(() => {
    const out: Record<string, [number, number, number, number]> = {};
    const all = [...document.querySelectorAll<HTMLElement>('main section, main .lg-grid, main .wp-wall')];
    for (const s of all.filter((x) => !x.parentElement!.closest('section') && x.offsetHeight > 0)) {
      const box = s.getBoundingClientRect();
      let first = Infinity, last = -Infinity;
      const walk = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const el = walk.currentNode.parentElement!;
        if (!walk.currentNode.nodeValue!.trim() || el.closest('[aria-hidden="true"], script, style') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        if (el.offsetWidth < 2 && el.offsetHeight < 2) continue; // words for screen readers only
        const range = document.createRange();
        range.selectNodeContents(walk.currentNode);
        const r = range.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        first = Math.min(first, r.top);
        last = Math.max(last, r.bottom);
      }
      const css = getComputedStyle(s);
      const base = s.id || s.className.split(' ')[0] || 'section';
      let name = base;
      for (let n = 2; name in out; n++) name = `${base}-${n}`;
      out[name] = [css.paddingTop, css.paddingBottom].map((v) => Math.round(parseFloat(v))).concat(first === Infinity ? [0, 0] : [Math.round(first - box.top), Math.round(box.bottom - last)]) as [number, number, number, number];
    }
    return out;
  });
}

/** Padding must match; the space to the words may differ by up to 12px, because a changed word can move a line. */
function differences(now: Measured, was: Measured): string[] {
  const out: string[] = [];
  for (const id of new Set([...Object.keys(was), ...Object.keys(now)])) {
    if (!now[id] || !was[id]) { out.push(`#${id}: ${now[id] ? 'new section' : 'section is gone'}`); continue; }
    ['padding above', 'padding below', 'space above the words', 'space below the words'].forEach((label, i) => {
      if (Math.abs(now[id][i] - was[id][i]) > (i < 2 ? 1 : 12)) out.push(`#${id}: ${label} was ${was[id][i]}px, is ${now[id][i]}px`);
    });
  }
  return out;
}

for (const p of pages) {
  test(`${p.path} keeps its section spacing`, async ({ page }) => {
    for (const s of screens) {
      await open(page, p.path, s.width, s.height);
      const now = await measure(page);
      expect(Object.keys(now).length, `${s.name}: no sections found`).toBeGreaterThan(0);
      const key = `${p.path} ${s.name}`;
      if (UPDATE) {
        mkdirSync(PARTS, { recursive: true });
        writeFileSync(`${PARTS}/${key.replace(/\W+/g, '_')}.json`, JSON.stringify({ [key]: now }));
      } else {
        expect(baseline[key], `${key} is not recorded yet: run npm run test:spacing:baseline`).toBeDefined();
        expect.soft(differences(now, baseline[key]), `${key}: section spacing changed. On purpose? Run npm run test:spacing:baseline`).toEqual([]);
      }
    }
    await open(page, p.path, 1440, 1080);
    const tall = await measure(page);
    await page.setViewportSize({ width: 1440, height: 700 });
    await page.waitForTimeout(300);
    const short = await measure(page);
    for (const id of FILLS_WINDOW) { delete tall[id]; delete short[id]; }
    // a panel inside a section may grow with the window: more than the standard 96px is not a fault
    for (const m of [tall, short]) for (const v of Object.values(m)) for (const i of [2, 3]) v[i] = Math.min(v[i], 96);
    expect.soft(differences(short, tall), 'section spacing depends on the height of the window').toEqual([]);
  });
}

/* The homepage holds the MOVE section in place while its sheets slide. Everywhere else motion is reduced, so it is measured here with motion on. */
test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' } as object);
  for (const height of [700, 760, 900]) {
    test(`homepage: 96px around MOVE and startups in a window ${height}px high`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.setViewportSize({ width: 1440, height });
      await page.goto('/');
      await page.waitForTimeout(400);
      const box = (q: string) => page.locator(q).first().evaluate((e) => { const r = e.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY }; });
      const jump = (y: number) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      const section = await box('#enterprise');
      await jump(section.top - 200);
      expect(Math.round((await box('#enterprise .mh')).top - section.top)).toBe(96);
      await jump(section.bottom - height / 2);
      expect(Math.round(section.bottom - (await box('#enterprise .obl')).bottom)).toBe(96);
      expect(await page.locator('#startups').evaluate((e) => getComputedStyle(e).padding)).toBe('96px 0px');
    });
  }
});
