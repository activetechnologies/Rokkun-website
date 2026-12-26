/** Typing on a phone (assets/ds/st-type.js): in every form of the site the field and its button stand above the keyboard. The Get in touch drawer: ask.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 402, height: 714 }, hasTouch: true, isMobile: true });

type W = { keyboard: (h: number) => void; at: number[] };
const SEEN = 400;
const drawer = (q: string) => (page: Page) => page.evaluate((x) => { (window as unknown as { RK: { pop: (n: Element) => { open: () => void } } }).RK.pop(document.querySelector(x)!.closest('.rk-pop')!).open(); }, q);

const FORMS: [string, string, ((page: Page) => Promise<unknown>) | null, string[], string | null][] = [
  ['the name request of a case study', '/insights/case-studies/nurse-shift-booking', drawer('#ks-n'), ['#ks-n', '#ks-e', '#ks-q'], '.ks-send .btn'],
  ['a white paper', '/insights/white-papers', drawer('.wp-d input'), ['.wp-d.on input[type=email]'], '.wp-d.on form .btn'],
  ['Find your fit on Careers', '/careers', drawer('#crTa'), ['#crTa'], '#crGo'],
  ['the search on Careers', '/careers', null, ['#crQ'], null],
  ['Contact', '/contact', null, ['#ctMsg'], '#ctNext'],
  ['the calculator of a guide', '/insights/guides/digital-twin-cost', null, ['#gd-hours', '#gd-share', '#gd-run'], null],
  ['the Guides page', '/insights/guides', null, ['#gdMsg'], '#gdEnq form[data-step="1"] .btn'],
];

/* A stand-in for the keyboard, as in ask.spec.ts: it covers the lower part of the screen and the page keeps its size */
const keyboard = (page: Page) => page.addInitScript(() => {
  const view = Object.assign(new EventTarget(), { height: innerHeight, scale: 1, offsetTop: 0 }), at: number[] = [], focus = HTMLElement.prototype.focus;
  Object.defineProperty(window, 'visualViewport', { value: view });
  HTMLElement.prototype.focus = function (o) { if (this.matches('input,textarea')) at.push(this.getBoundingClientRect().bottom); focus.call(this, o); };
  Object.assign(window, { at, keyboard: (h: number) => { view.height = h; view.dispatchEvent(new Event('resize')); } });
});

for (const [name, path, open, fields, button] of FORMS) {
  test(`${name}: field and button stand above the keyboard`, async ({ page }) => {
    await keyboard(page);
    await page.goto(path);
    if (open) { await open(page); await expect(page.locator('.rk-pop.on .rk-pop-x')).toBeFocused(); }
    for (const f of fields) {
      await page.locator(f).tap();
      await expect(page.locator(f)).toBeFocused();
      expect(await page.evaluate(() => (window as unknown as W).at.at(-1)), `${f}: above the keyboard before the focus, so an iPhone has nothing to move`).toBeLessThan(SEEN);
      await page.evaluate((h) => (window as unknown as W).keyboard(h), SEEN);
      await expect.poll(() => page.evaluate(([q, b, h]) => {
        const f = document.querySelector(q as string)!.getBoundingClientRect(), g = b ? document.querySelector(b as string)!.getBoundingClientRect() : f;
        return f.top >= 60 && f.bottom <= (h as number) && g.bottom <= (h as number) && (!b || f.bottom <= g.top);
      }, [f, button, SEEN]), { message: `${f} and its button` }).toBe(true);
    }
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await expect(page.locator('.keys,.typing')).toHaveCount(0);
  });
}

test('the list of countries on Contact stands above the keyboard', async ({ page }) => {
  await keyboard(page);
  await page.goto('/contact');
  await page.route('**/api/**', (r) => r.fulfill({ status: 503, json: {} }));
  await page.fill('#ctMsg', 'Our support team answers the same thirty questions every day.');
  await page.locator('#ctNext').tap();
  await page.locator('#ctLandB').tap();
  await page.locator('#ctPickI').tap();
  await page.evaluate((h) => (window as unknown as W).keyboard(h), SEEN);
  await page.fill('#ctPickI', 'India');
  await expect.poll(() => page.locator('#ctPickL [role=option]').first().evaluate((n) => n.getBoundingClientRect().bottom)).toBeLessThan(SEEN);
  await page.locator('#ctPickL [role=option]').first().tap();
  await expect(page.locator('#ctLandB')).toContainText('India');
  await expect(page.locator('#ctPick')).not.toHaveClass(/keys/);
});
