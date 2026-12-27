/**
 * Words stay with the words they belong to, and nothing runs over anything else (docs/STYLE.md, "You get" and the two rules above it).
 * On a computer, where the parts of a section stand side by side.
 */
import { test, expect } from '@playwright/test';
import { pages } from './pages';

test.use({ viewport: { width: 1440, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });

for (const { path } of pages) {
  test(`${path}: every part stands where it belongs`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const wrong = await page.evaluate(async () => {
      const out: string[] = [];
      const box = (e: Element) => e.getBoundingClientRect();
      const name = (e: Element) => `#${e.closest('section')?.id} ${e.tagName.toLowerCase()}.${e.className}`;

      // "You get" and "Built with" stand in the column of their text, under it, in every tab
      for (const panel of document.querySelectorAll('main .stb-p')) {
        const text = panel.querySelector('.stb-c'), list = panel.querySelector('dl');
        if (!text || !list || !box(text).width) continue;
        const t = box(text), l = box(list), above = list.previousElementSibling;
        if (l.left < t.left || l.right > t.right + 1 || l.bottom > t.bottom + 1) out.push(`${name(list)} stands outside its text`);
        if (above && l.top < box(above).bottom) out.push(`${name(list)} runs over the words above it`);
      }

      // a headline keeps its distance from what follows
      for (const head of document.querySelectorAll('main .st-head')) {
        if (!box(head).height) continue;
        let next = head.nextElementSibling;
        while (next && !box(next).height) next = next.nextElementSibling;
        if (!next || box(next).left > box(head).left + 200) continue;
        const gap = Math.round(box(next).top - box(head).bottom);
        if (gap < 28) out.push(`${name(next)} is ${gap}px from the headline`);
      }

      // no part of a section is taken out of it, for example by a class name that another part also uses
      for (const part of document.querySelectorAll('main section > * > *, main section > * > * > *')) {
        const style = getComputedStyle(part);
        if (style.position === 'fixed' && (part.textContent ?? '').trim().length > 20 && !part.closest('[aria-hidden=true],[role=dialog]')) out.push(`${name(part)} is not in its section`);
      }

      // the headline of the questions stays in view, and stops before the "right fit" box
      const head = document.querySelector('.faq-h'), fit = document.querySelector('.faq-f');
      if (head && fit) {
        const from = box(fit).top + scrollY;
        for (let y = from - 900; y < from; y += 60) {
          scrollTo({ top: y, behavior: 'instant' });
          await new Promise(requestAnimationFrame);
          if (box(head).bottom > box(fit).top) { out.push(`${name(head)} runs over the "right fit" box`); break; }
        }
      }
      return out;
    });
    expect(wrong).toEqual([]);
  });
}
