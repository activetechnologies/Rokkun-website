/** Everything that opens a drawer on a phone has the same arrow: up, in its pale square (docs/STYLE.md, "Accordions, drawers and taps"),
    and a drawer's top edge is plain: no blue line on it. */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

/* Fields that open a list, photos, papers on a shelf and Get in touch are not rows with an arrow. */
const OTHER = '.btn, .qt, .cr-dd-b, .tm-rg, .ks-ask, .ab-w, .lm-ph *, .wp-wall *, .wp-wall, .ct-code, .ct-in, [aria-haspopup=listbox]';

for (const { path } of pages) {
  test(`${path}: a drawer's arrow points up in its square, and its top edge is plain`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path, { waitUntil: 'load' });
    const wrong = await page.evaluate((other) => {
      const bad: string[] = [];
      for (const row of document.querySelectorAll<HTMLElement>('[aria-haspopup=dialog], .cr-cb')) {
        if (!row.offsetWidth || row.matches(other)) continue;
        /* the square: the component, or the same one drawn by st-fold.js and the page's own small tiles */
        const square = [...row.querySelectorAll<HTMLElement>('.rk-up, .cr-arr, .sf-row i, .txg-i, .bn6-pm, .nxp i, .abd-u, .dk-u')].find((e) => e.offsetWidth);
        const name = `${row.className || row.parentElement?.className}: ${row.innerText.trim().slice(0, 40)}`;
        if (!square) { bad.push(`${name}: no arrow in a square`); continue; }
        const look = getComputedStyle(square), box = square.getBoundingClientRect(), drawn = square.querySelector('svg'),
          line = drawn?.getClientRects().length ? drawn.querySelector('path')?.getAttribute('d') : null;
        const up = line ? line === 'M2.5 10.75l5.5-5.5 5.5 5.5' && look.rotate === 'none' : getComputedStyle(square, '::before').transform.startsWith('matrix(0.707107, 0.707107');
        if (!up) bad.push(`${name}: the arrow does not point up`);
        if (![28, 36].includes(Math.round(box.width)) || Math.round(box.width) !== Math.round(box.height)) bad.push(`${name}: the square is ${box.width} by ${box.height}`);
        if (look.borderRadius !== '0px' || !/^rgb\((234, 240, 255|247, 248, 251|255, 255, 255)\)$/.test(look.backgroundColor)) bad.push(`${name}: the square is ${look.backgroundColor}, corners ${look.borderRadius}`);
      }
      /* the top edge: nothing blue drawn over the first pixels of the panel, by itself or by a pseudo element */
      for (const panel of document.querySelectorAll<HTMLElement>('.rk-pop-p, .sh-p')) {
        for (const part of ['', '::before', '::after']) {
          const s = getComputedStyle(panel, part || undefined);
          if (part && ['none', 'normal'].includes(s.content)) continue;
          if (/gradient/.test(s.backgroundImage) || parseFloat(s.borderTopWidth) > 0) bad.push(`${panel.parentElement?.id || panel.parentElement?.className}: a line on top of the drawer`);
        }
      }
      return bad;
    }, OTHER);
    expect(wrong).toEqual([]);
  });
}
