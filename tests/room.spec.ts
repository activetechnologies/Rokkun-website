/**
 * Phones and upright tablets: a choice takes the room it needs (docs/STYLE.md, "Every other page on phones").
 * No choice leaves an empty space at the end of its section or card, and what was tapped stays under the finger. Behaviour: assets/ds/st-fold.js.
 */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

for (const [name, width, height] of [['phone', 390, 844], ['tablet', 768, 1024]] as const) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });
    for (const { path } of pages) {
      test(`${path}: no choice leaves an empty space`, async ({ page }) => {
        await page.addInitScript('window.__name = (f) => f');
        await page.goto(path);
        await page.waitForTimeout(600);
        const wrong = await page.evaluate(async () => {
          const out: string[] = [], seen = (e: Element) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
          /** The room between the last words or picture of a part and the end of that part, without its padding. */
          const empty = (part: Element) => {
            let low = 0;
            for (const e of part.querySelectorAll('*')) {
              if (e.closest('.rk-pop') || !seen(e)) continue;
              const own = e.matches('svg,img,canvas,button,input,textarea') || [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue!.trim());
              if (own || e.shadowRoot) low = Math.max(low, e.getBoundingClientRect().bottom);
            }
            return low ? Math.round(part.getBoundingClientRect().bottom - low - parseFloat(getComputedStyle(part).paddingBottom)) : 0;
          };
          const tabs = [...document.querySelectorAll<HTMLElement>('main section [role=tab], main section [role=radio], main section [aria-pressed]')].filter((b) => !b.closest('.rk-pop') && seen(b));
          for (const b of tabs.slice(0, 60)) {
            if (!seen(b)) continue;
            b.click();
            await new Promise((r) => setTimeout(r, 30));
            const sec = b.closest('section')!, panel = document.getElementById(b.getAttribute('aria-controls') ?? '');
            const said = `#${sec.id}, "${b.textContent!.trim().slice(0, 30)}"`;
            // the section's own space stands in the section or in the frame inside it: 64px at most, and a little air
            const all = Math.round(sec.getBoundingClientRect().bottom) && empty(sec); if (all > 100) out.push(`${said}: ${all}px empty at the end of the section`);
            if (innerWidth < 600 && panel && seen(panel)) { const own = empty(panel); if (own > 64) out.push(`${said}: ${own}px empty at the end of the card`); }
          }
          return out;
        });
        expect(wrong).toEqual([]);
      });
    }

    test('"Next" names the part that comes next, and stays under the finger', async ({ page }) => {
      await page.goto('/tech-startups/product-and-software-engineering');
      const part = page.locator('#build .pwm-p:visible'), next = page.locator('#mX'), name = page.locator('#mXn');
      await page.waitForTimeout(600);
      await part.nth(1).click();
      await expect(name).toHaveText('Back office');
      await part.nth(2).click();
      await expect(name).not.toHaveText('Back office');
      await part.nth(0).click();
      await expect(name).toHaveText('Mobile app');
      for (let i = 0; i < 6; i++) {
        await next.scrollIntoViewIfNeeded();
        const said = await name.textContent(), at = (await next.boundingBox())!.y;
        await next.click();
        await expect(page.locator('#mN')).toHaveText(said!);
        await page.waitForTimeout(100);
        expect(Math.abs((await next.boundingBox())!.y - at)).toBeLessThan(2);
      }
    });
  });
}

test('What we do on the startup pages: the sample card stands clear of "You get"', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const close: string[] = [];
  for (const name of ['product-and-software-engineering', 'ai-engineering', 'data-engineering', 'devops-and-cloud-engineering', 'cybersecurity-and-ai-security', 'qa-engineering', 'remote-engineering-teams', 'forward-deployment-engineering']) {
    await page.goto(`/tech-startups/${name}`);
    for (const id of [1, 2, 3]) {
      await page.locator(`#offer-${id}`).click();
      const panel = page.locator(`#offer-panel-${id}`);
      await expect(panel).toBeVisible();
      const gap = await panel.evaluate((p) => p.querySelector('dl')!.getBoundingClientRect().top - p.querySelector('.sts')!.getBoundingClientRect().bottom);
      if (gap < 12) close.push(`${name}, tab ${id}: ${Math.round(gap)}px`);
    }
  }
  expect(close).toEqual([]);
});

test('AI strategy on a phone: all five leaders stand in the row', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ai-transformation/ai-strategy');
  const row = page.locator('.ph-ld > .pk-ts');
  expect(await row.evaluate((x) => x.scrollWidth - x.clientWidth)).toBeLessThanOrEqual(0);
});
