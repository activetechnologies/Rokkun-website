/**
 * The same job has the same size on every page (docs/STYLE.md, "Type").
 * standards.spec.ts checks headlines, small titles and lead lines; this file checks names, buttons, tabs, sentences and figures.
 */
import { test, expect } from '@playwright/test';
import { pages, widths } from './pages';

/** Every size a text may have (docs/STYLE.md, "Type"). */
const SCREENS = [
  { name: 'computer', width: 1440, height: 900, sizes: [12, 13, 14, 16, 18, 20, 28, 36, 40, 44], banner: [60, 76] },
  { name: 'tablet', width: 820, height: 1180, sizes: [12, 13, 16, 17, 18, 20, 22, 26, 32, 40], banner: [40, 72] },
  { name: 'phone', width: 390, height: 844, sizes: [12, 13, 16, 17, 18, 20, 22, 26, 28, 32, 40], banner: [35, 44] },
];
/** The homepage is larger on a computer. */
const HOME = { sizes: [12, 13, 16, 18, 20, 24, 28, 36, 40, 52], banner: [60, 92] };
/** The exceptions of the rule book: a picture of a screen or a cover, and one figure or word that is the picture of its section. */
const PICTURES = '.shot, .wp-cv, .ks-ph, .dsn-ph, .rc-big > span, .cr-fy-when';

for (const { name, width, height, sizes, banner } of SCREENS) {
  test.describe(`all text, ${name}`, () => {
    test.use({ viewport: { width, height }, isMobile: name !== 'computer', hasTouch: name !== 'computer', contextOptions: { reducedMotion: 'reduce' } });
    for (const { path } of pages.filter((p) => !/^\/(privacy|terms)/.test(p.path))) {
      test(`${path}: every text has a size of the rule book`, async ({ page }) => {
        await page.goto(path);
        const wrong = await page.evaluate(({ sizes, banner, pictures }) => {
          for (const d of document.querySelectorAll('details')) d.open = true;
          const out = new Set<string>();
          const texts = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
          while (texts.nextNode()) {
            const words = texts.currentNode.textContent!.trim();
            const e = texts.currentNode.parentElement!;
            const box = e.getBoundingClientRect();
            if (words.length < 2 || box.width < 3 || box.height < 3 || !e.checkVisibility({ visibilityProperty: true }) || e.closest(`svg, script, style, ${pictures}`)) continue;
            const px = parseFloat(getComputedStyle(e).fontSize);
            if (px === 0) continue; // a name for screen readers beside its picture
            if (e.closest('h1') ? px >= banner[0] && px <= banner[1] : sizes.includes(px)) continue;
            out.add(`${px}px: #${e.closest('section')?.id} ${e.tagName.toLowerCase()}.${e.className} "${words.slice(0, 30)}"`);
          }
          return [...out];
        }, { sizes, banner, pictures: PICTURES, ...(path === '/' && name === 'computer' ? HOME : {}) });
        expect(wrong, 'take the size of its job from docs/STYLE.md, "Type"').toEqual([]);
      });
    }
  });
}

/** The large items: the white paper, a figure in a guide, the next story. */
const LARGE = '.stp-t > b, .gd-stats dt, .ks-door-b > h3';
const NAMES = '.stb-c > h4, .rkc-b > h3, .rkh-v h3, .fk h4, .ks-tech dt, .gd-by h3, .gd-rng b, #rokkun .rcp-i > li b, #rokkun .trk-h > b';
const PHONE: typeof DESKTOP = [['a name on a card', NAMES, 22], ['a large item', LARGE, 28]];

/** What stands on a computer: the elements of one job, and their size. */
const DESKTOP: [job: string, where: string, size: number][] = [
  ['a name in a row of columns', '.rkh-l > li > h3, .hwh-c > h3, .wcx-h > h3, .rgx-og > li > h3, #believe li > div > h3, .qc > h3, .pb-c > h3, .vg-c > h3, .lw > li > h3, .aw-pts > li > b, .ks-3 h3, .ks-tech dt, #rokkun .rkw li > h3', 18],
  ['a tab, or a name in a list you pick from', '.stb-t button, .st-list .st-b, .pbd-gb > b, .ak-s > b', 18],
  ['a key figure', '.stat > b, .rkw-c > b, .rk-cell > b:not(#checks *)', 40],
  ['the figure of a case study', '.rkc-r > p > b', 36],
  ['a large item', LARGE, 36],
  ['a point in a list', '.stb-c li', 14],
  ['the word of a gate that is passed', '.mvx-gt > b', 16],
];

for (const { name, width, height } of widths) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, isMobile: name === 'phone', hasTouch: name === 'phone', contextOptions: { reducedMotion: 'reduce' } });
    for (const { path } of pages) {
      test(`${path}: the same job, the same size`, async ({ page }) => {
        await page.goto(path);
        const jobs: typeof DESKTOP = [['the label of a button', '.btn .btn-lb', 16], ...(name === 'desktop' ? DESKTOP : PHONE)];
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
