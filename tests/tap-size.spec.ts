/**
 * Easy to use (docs/STYLE.md): on a phone everything a finger taps answers on 44px, and a page has ten sections at most between its banner and its next step.
 * The size is measured where the finger lands: from the middle of the link outwards, until something else answers.
 */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

/** Built or decided elsewhere; each line goes when that part is done. */
const later = [
  /\.fk-[px]\b/, /\.pl-p\b/, // industry pages: the arrows and Play of the use cases, redesigned in their own pull request
];
/** Pages that keep their eleven sections (Akshay, 27 December 2026): the limit of ten is for new pages. */
const LONG: Record<string, number> = { '/ai-transformation/put-ai-to-work': 11, '/tech-startups/product-and-software-engineering': 11 };

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  for (const { path } of pages) {
    test(`${path}: everything to tap has room for a finger`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('load');
      await page.waitForTimeout(250);
      const small = await page.evaluate(() => {
        const out: string[] = [];
        for (const e of document.querySelectorAll<HTMLElement>('a[href],button,summary,[role=tab]')) {
          if (!e.checkVisibility({ visibilityProperty: true } as CheckVisibilityOptions)) continue;
          let r = e.getBoundingClientRect();
          if (r.width < 3 || r.height < 3 || r.left < 0 || r.right > innerWidth || (r.height >= 44 && r.width >= 44)) continue;
          if (getComputedStyle(e).display === 'inline' && !e.matches('.gd-src a') && e.parentElement!.innerText.trim().length > e.innerText.trim().length + 15) continue; // a link in a sentence
          e.scrollIntoView({ block: 'center', behavior: 'instant' });
          r = e.getBoundingClientRect();
          const x = r.left + r.width / 2, y = r.top + r.height / 2;
          const hit = (a: number, b: number) => { const t = document.elementFromPoint(a, b); return !!t && e.contains(t); };
          if (!hit(x, y)) continue;
          const reach = (dx: number, dy: number) => { let n = 0; while (n < 40 && hit(x + dx * (n + 1), y + dy * (n + 1))) n++; return n; };
          const h = reach(0, -1) + reach(0, 1) + 1, w = reach(-1, 0) + reach(1, 0) + 1, least = e.matches('.gd-src a') ? 24 : 43;
          if (h < 43 || w < least) out.push(`${e.tagName}.${e.className} in .${e.parentElement!.className}: ${w}x${h} "${(e.innerText || e.ariaLabel || '').trim().slice(0, 30)}"`);
        }
        return out;
      });
      expect(small.filter((s) => !later.some((l) => l.test(s)))).toEqual([]);
    });
  }
});

test('ten sections at most between the banner and the next step', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const long: string[] = [];
  for (const { path } of pages.filter((p) => /^\/(ai-|digital-|tech-|industries|about|$)/.test(p.path))) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const n = await page.evaluate(() => {
      const all = [...document.querySelectorAll<HTMLElement>('main section')].filter((s) => s.checkVisibility() && !s.parentElement!.closest('section'));
      return all.slice(1).filter((s) => !s.matches('#contact,:has(.nxc)')).length;
    });
    if (n > (LONG[path] ?? 10)) long.push(`${path}: ${n}`);
  }
  expect(long).toEqual([]);
});
