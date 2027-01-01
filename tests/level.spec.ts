/** Columns side by side stand level on a computer (docs/STYLE.md, "Columns side by side stand level"): names, sentences and links start at one height. */
import { test, expect } from '@playwright/test';
import { pages } from './pages';

const ROWS = '.rkw-cols, .mg4, .pb-cards, .hwh, .lw, .rgx-og, .aw-pts, .os-pr, .ks-3, .mvx-tr, .wcx, #waysList, .gd-flow:not([data-n="6"])';
/** What has to start at one height: the first of each kind in every column. */
const PARTS = ['h3, .mvx-n > b, .aw-pts > li > b', 'h3 + p, .wcx-d, .w-x', '.mfit, .pb-f, .hwh-l, .wcx-lk, .mvx-n > small'];

for (const width of [1440, 1024]) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });
    for (const { path } of pages) {
      test(`${path}: columns stand level`, async ({ page }) => {
        await page.goto(path);
        const wrong = await page.evaluate(({ rows, parts }) => [...document.querySelectorAll(rows)].filter((r) => r.checkVisibility()).flatMap((row) => parts.flatMap((part) => {
          const lines = new Map<number, number[]>();
          for (const column of row.children) {
            const e = column.querySelector(part);
            if (!e?.checkVisibility()) continue;
            const top = Math.round(column.getBoundingClientRect().top);
            const line = [...lines.keys()].find((k) => Math.abs(k - top) < 3) ?? top;
            lines.set(line, [...(lines.get(line) ?? []), e.getBoundingClientRect().top]);
          }
          return [...lines.values()].filter((tops) => Math.max(...tops) - Math.min(...tops) > 1.5)
            .map((tops) => `#${row.closest('section')?.id} .${row.className}: ${part} at ${tops.map(Math.round).join(', ')}`);
        })), { rows: ROWS, parts: PARTS });
        expect(wrong).toEqual([]);
      });
    }
  });
}

test('a name in a column stays on the edge of its words under the pointer', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about/how-we-work');
  for (const [column, name] of [['.mvx-t:nth-child(2)', 'b'], ['.wcx-c:nth-child(3)', 'h3'], ['.hwh-c:nth-child(2)', 'h3']]) {
    const e = page.locator(`${column} ${name}`).first();
    await e.scrollIntoViewIfNeeded();
    const before = (await e.boundingBox())!.x;
    await e.hover();
    await page.waitForTimeout(500);
    expect((await e.boundingBox())!.x, column).toBeCloseTo(before, 0);
  }
});

test('the four tabs of Rokkun MOVE take one line each: label and name', async ({ page }) => {
  for (const width of [1440, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/about/how-we-work');
    const lines = await page.locator('.mvx-t :is(small, b)').evaluateAll((all) => all.map((e) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight))));
    expect(lines, `${width}px`).toEqual(Array(8).fill(1));
  }
});

/** The link under the questions: when it takes two lines, its arrow follows the last word (docs/STYLE.md). */
for (const width of [390, 1024, 1160]) {
  test(`the arrow under the questions follows the last word at ${width}px`, async ({ page }) => {
    test.setTimeout(240_000);
    await page.setViewportSize({ width, height: 800 });
    const apart: string[] = [];
    let seen = 0;
    for (const p of pages) {
      await page.goto(p.path);
      await page.evaluate(() => document.fonts.ready);
      const gaps = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.faq-go')].filter((a) => a.checkVisibility() && a.querySelector('span') && a.querySelector('b')).map((a) => {
        const words = document.createRange();
        words.selectNodeContents(a.querySelector('span')!);
        const last = [...words.getClientRects()].pop()!;
        const arrow = a.querySelector('b')!.getBoundingClientRect();
        return { gap: Math.round(arrow.left - last.right), off: Math.round((arrow.top + arrow.bottom - last.top - last.bottom) / 2) };
      }));
      seen += gaps.length;
      for (const g of gaps) if (g.gap < 4 || g.gap > 14 || Math.abs(g.off) > 5) apart.push(`${p.path}: ${g.gap}px after the last word, ${g.off}px lower`);
    }
    expect(seen).toBeGreaterThan(0);
    expect(apart).toEqual([]);
  });
}
