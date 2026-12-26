/**
 * An open tab and the panel under it share one straight edge, and the blue line over an open choice is as wide as the choice (docs/STYLE.md, "Lines").
 * The edge is read from a photograph: the sizes in the page are right even when the browser rounds a moving layer to a wider pixel.
 */
import { expect, test } from '@playwright/test';
import { pages, widths } from './pages';

for (const width of [375, 390, 393, 402, 430, 768]) {
  test(`MOVE tabs: one straight edge with the panel at ${width}px`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width, height: 860 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    for (const [path, row] of [['/', '#enterprise .mwn'], ['/ai-transformation/ai-strategy', '#move .pk-ts']] as const) {
      if (path === '/' && width > 600) continue; // the homepage shows its rows there, no tabs
      await page.goto(path);
      for (const [side, tab] of [['left', page.locator(`${row} button`).first()], ['right', page.locator(`${row} button`).last()]] as const) {
        await tab.scrollIntoViewIfNeeded();
        await tab.click();
        await page.waitForTimeout(900);
        const box = (await tab.boundingBox())!;
        const photo = await page.screenshot({ clip: { x: Math.round(side === 'left' ? box.x : box.x + box.width) - 10, y: Math.round(box.y + box.height) - 10, width: 20, height: 20 } });
        // the first and last coloured pixel of a line through the tab and of one through the panel
        const [over, under] = await page.evaluate(async (src) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }).getContext('2d')!;
          c.drawImage(img, 0, 0);
          return [9, img.height - 9].map((y) => {
            const line = [...c.getImageData(0, y, img.width, 1).data].filter((_, i) => i % 4 === 0).map((red, x) => (red < 240 ? x : -1)).filter((x) => x >= 0);
            return [line[0], line[line.length - 1]].join(' to ');
          });
        }, `data:image/png;base64,${photo.toString('base64')}`);
        expect(over, `${path}: ${side} edge of the tab against the panel`).toBe(under);
      }
    }
    await page.close();
  });
}

for (const w of [...widths, { name: 'tablet', width: 768, height: 1024 }]) {
  test.describe(w.name, () => {
    test.use({ viewport: { width: w.width, height: w.height } });
    for (const { path } of pages) {
      test(`${path}: the line over a choice is as wide as the choice`, async ({ page }) => {
        await page.goto(path);
        await page.waitForTimeout(300);
        const short = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main section :is(button, [role=tab], [role=radio])')].filter((b) => b.checkVisibility() && b.clientWidth > 40)
          .flatMap((b) => [...(['::before', '::after'] as const).map((at) => getComputedStyle(b, at)), ...[...b.children].map((e) => getComputedStyle(e))]
            .filter((c) => c.content !== 'none' && c.display !== 'none' && c.position === 'absolute' && (parseFloat(c.top) === 0 || parseFloat(c.bottom) === 0) && parseFloat(c.height) >= 1.5 && parseFloat(c.height) <= 3 && (parseFloat(c.left) > 0.5 || parseFloat(c.right) > 0.5))
            .map((c) => `#${b.closest('section')!.id} "${b.textContent!.trim().slice(0, 24)}": ${c.left} short on the left, ${c.right} on the right`)));
        expect(short).toEqual([]);
      });
    }
  });
}
