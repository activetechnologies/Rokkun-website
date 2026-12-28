/**
 * A section's main part fits one screen (docs/STYLE.md, "One screen per section"; sizes: assets/ds/st-fit.css).
 * Computer: a window of 900 less the header and the chapter bar. Phone: Safari with its bars showing.
 * Listed first are the sections that many pages share, then the tall ones that stand on one page. `part` is the main part; without it the whole section, less its space, is measured.
 */
import { test, expect } from '@playwright/test';
import { pages } from './pages';

const paths = pages.map((p) => p.path).filter((p) => /^\/(ai-transformation|digital-twins|ai-first-software|tech-startups|industries)\/./.test(p));
const screens = [
  { name: 'desktop', width: 1440, height: 900, room: 771, parts: { rokkun: '', offer: '.stb', software: '.st-head + *', 'use-cases': '.st-head + *', decides: '', founders: '.fn' } },
  { name: 'phone', width: 390, height: 664, room: 664, parts: { 'use-cases': '.ug', offer: '.stb,.pk-sh', rokkun: '.rcp,.pk-cs', software: '.st-head + *', decides: '.ib' } },
] as const;

/** Main parts of sections that stand on one page: page, section and part. */
const single = {
  desktop: [
    ['/about/our-story', '#story', ''], ['/about/our-story', '#people', ''], ['/about/our-story', '#clients', '.cw'], ['/about/how-we-work', '#move', '#mvx'], ['/about/how-we-work', '#ways', '#wcx'], ['/about/how-we-work', '#ways', '#obp'],
    ['/about/trust-and-security', '#data', '#tsJ'], ['/about/trust-and-security', '#certs', '#tsBoard'], ['/about/life-at-rokkun', '#habits', '.la-hb-r'], ['/about/life-at-rokkun', '#moments', ''], ['/about/life-at-rokkun', '#care', ''],
    ['/contact', '#offices', '.ct-map'], ['/contact', '#offices', '.ct-ofs'], ['/industries', '#industries', '.ig'],
    ['/digital-twins/physical-assets', '#signs', '.wtw-b'], ['/digital-twins/physical-assets', '#signs', '.wtw-a'], ['/digital-twins/physical-assets', '#twin', '#t3'], ['/digital-twins/physical-assets', '#uses', '#pbd'], ['/digital-twins/operations', '#see', '.se'],
    ['/ai-transformation/private-and-sovereign-ai', '#value', '.vg'], ['/ai-transformation/put-ai-to-work', '#flow', '.bmd-w'], ['/ai-transformation/put-ai-to-work', '#loop', '#sx'], ['/ai-transformation/put-ai-to-work', '#decide', '.df-o'],
    ['/ai-transformation/run-and-scale', '#gap', '#mx'], ['/ai-transformation/run-and-scale', '#build', '.stb'], ['/ai-transformation/run-and-scale', '#portfolio', '#po'], ['/ai-transformation/run-and-scale', '#run', '#rm'],
    ['/tech-startups/product-and-software-engineering', '#design', ''], ['/tech-startups/product-and-software-engineering', '#reeng', '#rgx'], ['/tech-startups/product-and-software-engineering', '#build', '#pwr'],
    ['/tech-startups/devops-and-cloud-engineering', '#bill', '#rv'], ['/tech-startups/remote-engineering-teams', '#team', '#tmx'], ['/tech-startups/cybersecurity-and-ai-security', '#partners', '.pf-s.on'],
  ],
  phone: [
    ['/about/our-story', '#clients', '.sf-cl'], ['/about/how-we-work', '#people', '.hm-pr'], ['/about/trust-and-security', '#data', '#tmRt'], ['/about/life-at-rokkun', '#care', ''],
    ['/digital-twins/physical-assets', '#signs', '.wtw-b'], ['/digital-twins/physical-assets', '#signs', '.wtw-a'], ['/digital-twins/operations', '#signs', '.msg'], ['/tech-startups/product-and-software-engineering', '#design', '#dsnW'],
  ],
} as const;

for (const s of screens) {
  test.describe(s.name, () => {
    test.use({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 981, hasTouch: s.width < 981, contextOptions: { reducedMotion: 'reduce' } });
    for (const path of paths) {
      test(`${path} fits`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        const tall = await page.evaluate(({ parts, room }) => Object.entries(parts).flatMap(([id, part]) => {
          const section = document.getElementById(id); if (!section || !section.offsetHeight) return [];
          const box = part ? section.querySelector<HTMLElement>(part) : section; if (!box) return [`#${id} has no ${part}`];
          const inside = getComputedStyle(box), pad = part ? 0 : parseFloat(inside.paddingTop) + parseFloat(inside.paddingBottom);
          const h = Math.round(box.getBoundingClientRect().height - pad);
          return h > room ? [`#${id} ${h}`] : [];
        }), { parts: s.parts, room: s.room });
        expect(tall).toEqual([]);
      });
    }
    for (const path of new Set(single[s.name].map(([p]) => p))) {
      test(`${path} fits, its own sections`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        for (const [, id, part] of single[s.name].filter(([p]) => p === path)) {
          const h = await page.locator(`${id} ${part}`.trim()).first().evaluate((box, whole) => {
            const c = getComputedStyle(box); return Math.round(box.getBoundingClientRect().height - (whole ? parseFloat(c.paddingTop) + parseFloat(c.paddingBottom) : 0));
          }, !part);
          expect.soft(h, `${id} ${part}`).toBeGreaterThan(0);
          expect.soft(h, `${id} ${part}`).toBeLessThanOrEqual(s.room);
        }
      });
    }
  });
}
