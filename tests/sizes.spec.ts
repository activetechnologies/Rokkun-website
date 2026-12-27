/**
 * The same job has the same size on every page (docs/STYLE.md, "Type").
 * standards.spec.ts checks headlines, small titles and lead lines; this file checks names, buttons, tabs, sentences and figures.
 */
import { test, expect } from '@playwright/test';
import { pages, widths } from './pages';

/** What stands on a computer: the elements of one job, and their size. */
const DESKTOP: [job: string, where: string, size: number][] = [
  ['a name in a row of columns', '.rkh-l > li > h3, .hwh-c > h3, .wcx-h > h3, .rgx-og > li > h3, #believe li > div > h3, .qc > h3, .pb-c > h3, .vg-c > h3, #rokkun .rkw li > h3', 24],
  ['a tab, or a name in a list you pick from', '.stb-t button, .st-list .st-b, .pbd-gb > b, .ak-s > b', 20],
  ['a key figure', '.stat > b, .rkw-c > b, .rk-cell > b:not(#checks *)', 40],
  ['the figure of a case study', '.rkc-r > p > b', 36],
  ['a point in a list', '.stb-c li', 16],
];

for (const { name, width, height } of widths) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, isMobile: name === 'phone', hasTouch: name === 'phone', contextOptions: { reducedMotion: 'reduce' } });
    for (const { path } of pages) {
      test(`${path}: the same job, the same size`, async ({ page }) => {
        await page.goto(path);
        const jobs: typeof DESKTOP = [['the label of a button', '.btn .btn-lb', 16], ...(name === 'desktop' ? DESKTOP : [])];
        const wrong = await page.evaluate((list) => list.flatMap(([job, where, size]) => [...document.querySelectorAll(`main :is(${where})`)]
          .filter((e) => e.checkVisibility({ visibilityProperty: true }) && parseFloat(getComputedStyle(e).fontSize) !== size)
          .map((e) => `${job} is ${getComputedStyle(e).fontSize}, should be ${size}px: #${e.closest('section')?.id} "${e.textContent!.trim().slice(0, 30)}"`)), jobs);
        expect(wrong).toEqual([]);
      });
    }
  });
}

for (const width of [320, 344, 360, 375, 390, 430]) {
  test(`the chapter bar at ${width}px: its button stands 8px from the end`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    for (const path of ['/careers', '/about/our-story', '/ai-transformation/ai-strategy', '/tech-startups/ai-engineering']) {
      await page.goto(path);
      await page.evaluate(() => scrollTo({ top: 2500, behavior: 'instant' }));
      const bar = page.locator(':is(.abd,.pk-dock,.dk).on').first();
      await expect(bar).toBeVisible();
      const room = await bar.evaluate((x) => x.getBoundingClientRect().right - x.querySelector('.btn')!.getBoundingClientRect().right);
      expect(room, path).toBeGreaterThanOrEqual(7.5);
    }
  });
}
