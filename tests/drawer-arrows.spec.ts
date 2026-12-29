/** Everything that opens a drawer on a phone has the same arrow: up, in its pale square (docs/STYLE.md, "Accordions, drawers and taps"),
    and every drawer has the same thin blue line on top. */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

/* Fields that open a list, photos, papers on a shelf and Get in touch are not rows with an arrow. */
const OTHER = '.btn, .qt, .cr-dd-b, .tm-rg, .ks-ask, .ab-w, .lm-ph *, .wp-wall *, .wp-wall, .ct-code, .ct-in, [aria-haspopup=listbox]';

for (const { path } of pages) {
  test(`${path}: a drawer's arrow points up in its square, and the drawer has the blue line on top`, async ({ page }) => {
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
        const look = getComputedStyle(square), box = square.getBoundingClientRect();
        const up = getComputedStyle(square, '::before').transform.startsWith('matrix(0.707107, 0.707107') && look.rotate === 'none' && !square.querySelector('svg')?.getClientRects().length;
        if (!up) bad.push(`${name}: the arrow does not point up`);
        if (![28, 36].includes(Math.round(box.width)) || Math.round(box.width) !== Math.round(box.height)) bad.push(`${name}: the square is ${box.width} by ${box.height}`);
        if (look.borderRadius !== '0px' || !/^rgb\((234, 240, 255|247, 248, 251|255, 255, 255)\)$/.test(look.backgroundColor)) bad.push(`${name}: the square is ${look.backgroundColor}, corners ${look.borderRadius}`);
      }
      /* inside an open row (What we do): on a pale panel within the text, in the type of a label, so that it never looks like the next row */
      for (const button of document.querySelectorAll<HTMLElement>('.stb-p.on .stb-c>.sf-row>button, .pk-s.on .pk-sc .pk-do')) {
        const panel = button.closest<HTMLElement>('.sf-row, .pk-dr')!, text = getComputedStyle(button);
        const name = button.innerText.trim().slice(0, 40);
        if (getComputedStyle(panel).backgroundColor !== 'rgb(234, 240, 255)') bad.push(`${name}: not on the pale panel`);
        if (panel.previousElementSibling?.matches('.pk-dr') && getComputedStyle(panel).borderTopWidth !== '1px') bad.push(`${name}: no line between two drawers`);
        if (text.fontSize !== '16px' || !text.fontFamily.startsWith('Inter')) bad.push(`${name}: looks like the name of a row (${text.fontSize} ${text.fontFamily})`);
      }
      /* the top edge: the shared line, the whole width of the panel */
      for (const panel of document.querySelectorAll<HTMLElement>('.rk-pop-p, .sh-p, .ct-pick')) {
        const line = getComputedStyle(panel, '::after');
        if (line.content !== '""' || line.height !== '2px' || line.top !== '0px' || line.left !== '0px' || line.right !== '0px' || line.backgroundImage !== 'linear-gradient(90deg, rgb(20, 61, 178), rgb(56, 106, 248))')
          bad.push(`${panel.parentElement?.id || panel.parentElement?.className}: no blue line on top of the drawer (${line.height}, ${line.backgroundImage})`);
      }
      return bad;
    }, OTHER);
    expect(wrong).toEqual([]);
  });
}
