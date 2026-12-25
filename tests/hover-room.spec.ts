/**
 * A tint that comes with the pointer has room around the words and pictures in it (docs/STYLE.md, "Hover and motion"; Akshay, 25 Dec 2026).
 * Every `:hover` rule is turned into a class, so all of a page's hovers can be switched on one by one and measured without moving a mouse.
 */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

/** The least room at the left and right of words and pictures, and above and below words. */
const ROOM = { side: 7.5, end: 2.5 };

for (const width of [1440, 820, 390]) for (const { path } of pages) {
  test(`${width} ${path}: hovers keep their distance`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    const tight = await page.evaluate((room) => {
      type Q = '' | '::before' | '::after';
      const out = new Set<string>(), roots: (Document | ShadowRoot)[] = [document], hovered = new Set<HTMLElement>();
      const collect = (root: Document | ShadowRoot) => { for (const e of root.querySelectorAll('*')) if (e.shadowRoot) { roots.push(e.shadowRoot); collect(e.shadowRoot); } };
      collect(document);

      for (const root of roots) {
        const starts = new Set<string>();
        const read = (rules: CSSRuleList) => {
          for (const r of rules) {
            if (r instanceof CSSMediaRule && !matchMedia(r.media.mediaText).matches) continue;
            if (r instanceof CSSStyleRule) for (const s of r.selectorText.split(/,(?![^(]*\))/)) if (s.indexOf(':hover') > 0) starts.add(s.slice(0, s.indexOf(':hover')).trim());
            if ('cssRules' in r && !(r instanceof CSSKeyframesRule)) read(r.cssRules as CSSRuleList);
          }
        };
        for (const sheet of [...root.styleSheets]) {
          read(sheet.cssRules);
          const copy = document.createElement('style');
          copy.textContent = [...sheet.cssRules].map((r) => r.cssText).join('\n').replaceAll(':hover', '.hover-now');
          copy.media = sheet.media.mediaText;
          (sheet.ownerNode as Element).after(copy);
          sheet.disabled = true;
        }
        const still = document.createElement('style');
        still.textContent = '*,*::before,*::after{transition:none!important}';
        (root instanceof Document ? root.head : root).append(still);
        for (const s of starts) try { root.querySelectorAll<HTMLElement>(s).forEach((e) => hovered.add(e)); } catch { /* the start of a list inside :is(): the whole selector has its own entry */ }
      }

      const exists = (s: CSSStyleDeclaration, q: Q) => !q || (s.content !== 'none' && s.content !== 'normal' && s.position === 'absolute');
      const look = (e: Element, q: Q) => { const s = getComputedStyle(e, q); return exists(s, q) ? [s.backgroundColor, s.backgroundImage, s.opacity, s.transform, s.boxShadow].join() : ''; };
      const clear = (c: string) => { const n = c.match(/[\d.]+/g) ?? []; return n.length === 4 && Number(n[3]) < .03; };
      const tinted = (e: Element) => { const s = getComputedStyle(e); return Number(s.opacity) > .1 && !clear(s.backgroundColor); };
      const seen = (e: Element) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !(e instanceof HTMLElement && e.offsetWidth <= 1);
      /** The product screens in a case study run off their frame on purpose, and the cells of a table share one tint: only its outer ends count. */
      const exempt = (e: Element) => !!e.closest('.ks-pic') || (e.matches('td,th') && e.parentElement!.matches(':hover,.hover-now') && !e.matches(':first-child'));

      for (const e of hovered) {
        if (e.offsetWidth < 60 || e.offsetHeight < 24 || !seen(e)) continue;
        const parts = [e, ...e.querySelectorAll<HTMLElement>('*')].filter((x) => x instanceof HTMLElement), before = parts.map((x) => look(x, '')), chain: Element[] = [];
        for (let n: Element | null = e; n; n = n.parentElement) { chain.push(n); n.classList.add('hover-now'); }
        parts.forEach((part, i) => {
          if (look(part, '') === before[i] || !tinted(part) || exempt(part) || part.offsetWidth < 60 || part.offsetHeight < 24) return;
          const box = part.getBoundingClientRect(), s = getComputedStyle(part), spread = s.boxShadow.includes(s.backgroundColor) ? Number(/0px 0px 0px (\d+)px/.exec(s.boxShadow)?.[1] ?? 0) : 0;
          const check = (r: DOMRect, what: string, words: boolean) => {
            if (r.width < 3 || r.height < 3 || r.right < box.left || r.left > box.right || r.bottom < box.top || r.top > box.bottom) return;
            const side = Math.min(r.left - box.left, box.right - r.right) + spread, end = Math.min(r.top - box.top, box.bottom - r.bottom) + spread;
            // what runs past the edge is cut off or lies on top on purpose; what stands at the edge is the mistake
            if ((side > -2 && side < room.side) || (words && end > -2 && end < room.end)) out.add(`${part.className || part.tagName} in ${part.closest('section')?.id ?? 'page'}: ${what} ${Math.round(Math.min(side, words ? end : side))}px from the edge`);
          };
          const text = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
          for (let n = text.nextNode(); n; n = text.nextNode()) {
            if (!n.textContent!.trim() || !n.parentElement || n.parentElement.closest('svg') || !seen(n.parentElement)) continue;
            const range = document.createRange(); range.selectNodeContents(n);
            for (const r of range.getClientRects()) check(r, `"${n.textContent!.trim().slice(0, 24)}"`, true);
          }
          // art that fills its panel is meant to reach the edge; a small icon is not
          for (const g of part.querySelectorAll('svg')) { const r = g.getBoundingClientRect(); if (r.width <= 64 && seen(g)) check(r, 'icon', false); }
        });
        chain.forEach((n) => n.classList.remove('hover-now'));
      }
      return [...out];
    }, ROOM);
    expect(tight).toEqual([]);
  });
}
