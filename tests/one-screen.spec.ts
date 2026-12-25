/**
 * A section's main part fits one screen (docs/STYLE.md, "One screen per section"; sizes: assets/ds/st-fit.css).
 * Computer: a window of 900 less the header and the chapter bar. Phone: Safari with its bars showing.
 * Listed here are the sections that many pages share. `part` is the main part; without it the whole section, less its space, is measured.
 */
import { test, expect } from '@playwright/test';
import { pages } from './pages';

const paths = pages.map((p) => p.path).filter((p) => /^\/(ai-transformation|digital-twins|ai-first-software|tech-startups|industries)\/./.test(p));
const screens = [
  { name: 'desktop', width: 1440, height: 900, room: 771, parts: { rokkun: '', offer: '.stb', software: '.st-head + *', 'use-cases': '.st-head + *', tech: '.tch-l', decides: '', founders: '.fn' } },
  { name: 'phone', width: 390, height: 664, room: 664, parts: { 'use-cases': '', offer: '.stb,.pk-sh', rokkun: '.rcp,.pk-cs', software: '.st-head + *', decides: '.ib' } },
] as const;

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
  });
}
