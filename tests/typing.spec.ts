/** Typing on a phone (assets/ds/st-type.js): in every form of the site the field and its button stand above the keyboard. The Get in touch drawer: ask.spec.ts. */
import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 402, height: 714 }, hasTouch: true, isMobile: true });

type W = { keyboard: (h: number) => void; at: number[] };
const SEEN = 400;
const drawer = (q: string) => (page: Page) => page.evaluate((x) => { (window as unknown as { RK: { pop: (n: Element) => { open: () => void } } }).RK.pop(document.querySelector(x)!.closest('.rk-pop')!).open(); }, q);

const FORMS: [string, string, ((page: Page) => Promise<unknown>) | null, string[], string | null][] = [
  ['the name request of a case study', '/insights/case-studies/nurse-shift-booking', drawer('#ks-n'), ['#ks-n', '#ks-e', '#ks-q'], '.ks-send .btn'],
  ['a white paper', '/insights/white-papers', drawer('.wp-d input'), ['.wp-d.on input[name=name]', '.wp-d.on input[name=company]', '.wp-d.on input[type=email]'], '.wp-d.on form .btn'],
  ['Find your fit on Careers', '/careers', drawer('#crTa'), ['#crTa'], '#crGo'],
  ['the search on Careers', '/careers', null, ['#crQ'], null],
  ['Contact', '/contact', null, ['#ctMsg'], '#ctNext'],
  ['the calculator of a guide', '/insights/guides/digital-twin-cost', null, ['#gd-hours', '#gd-share', '#gd-run'], null],
  ['the Guides page', '/insights/guides', async (page) => { await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' })); await page.locator('.abd.on .btn').tap(); }, ['#gdMsg'], '#gdEnq form[data-step="1"] .btn'],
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
      await expect.poll(() => page.evaluate(([q, b, h, last]) => {
        const f = document.querySelector(q as string)!.getBoundingClientRect(), g = b ? document.querySelector(b as string)!.getBoundingClientRect() : f;
        // the button comes with the last field; before that it stands whole or not at all, and never over a field
        const cut = g.top < (h as number) && g.bottom > (h as number);
        return f.top >= 60 && f.bottom <= (h as number) && (!b || f.bottom <= g.top) && (last ? g.bottom <= (h as number) : !cut);
      }, [f, button, SEEN, f === fields.at(-1)]), { message: `${f} and its button` }).toBe(true);
    }
    // the key that hides the keyboard leaves the field active: everything goes back all the same, and the next tap on the field works again
    const last = page.locator(fields.at(-1)!), high = page.viewportSize()!.height;
    await page.evaluate((h) => (window as unknown as W).keyboard(h), high);
    await expect(page.locator('.keys,.typing')).toHaveCount(0);
    await last.tap();
    await expect(last).toBeFocused();
    await expect(page.locator('.keys,.typing')).toHaveCount(1);
    await page.evaluate((h) => (window as unknown as W).keyboard(h), SEEN);
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await expect(page.locator('.keys,.typing')).toHaveCount(0);
  });
}

test.describe('the Get in touch drawer, with the details open', () => {
  const kb = (page: Page, h: number) => page.evaluate((x) => (window as unknown as W).keyboard(x), h);
  const box = (page: Page, q: string) => page.evaluate((x) => { const b = document.querySelector(x)!.getBoundingClientRect(); return { top: b.top, bottom: b.bottom }; }, q);
  const body = '.ask-pop .rk-pop-b', send = '.ask-pop form[data-step="2"] .btn', keys = '.ask-pop.keys';
  const still = (page: Page) => page.waitForFunction(() => !document.getAnimations().some((a) => (a.effect as KeyframeEffect).target?.closest('.ask-pop')));
  test.beforeEach(async ({ page }) => {
    await keyboard(page);
    await page.route('**/api/**', async (r) => { await new Promise((f) => { setTimeout(f, 700); }); await r.fulfill({ status: 503, json: {} }); });
    await page.goto('/tech-startups/ai-engineering');
    await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' }));
    await page.locator(':is(.dk,.abd,.pk-dock).on a.btn').tap();
    await expect(page.locator('.ask-pop .rk-pop-x')).toBeFocused();
    await page.fill('#gdMsg', 'Our support team answers the same thirty questions every day.');
    await page.tap('.ask-pop form[data-step="1"] .btn');
    await expect(page.locator('#gdTel')).toBeVisible();
    await expect(page.locator('.ask-pop form[data-step="2"]')).toBeFocused(); // no field: nobody tapped one, so no keyboard opens
    await page.waitForTimeout(200);
    expect(await page.locator(keys).count(), 'the next step opens at full height').toBe(0);
  });

  test('the keyboard closes under the phone number: no empty half is left', async ({ page }) => {
    await page.tap('#gdTel');
    await kb(page, SEEN);
    await expect(page.locator(keys)).toHaveCount(1);
    await kb(page, 714);
    await expect(page.locator(keys)).toHaveCount(0);
    await still(page);
    expect((await box(page, body)).bottom, 'the form reaches the foot of the screen').toBeGreaterThan(700);
  });

  test('the keyboard closes: the button does not jump over the fields', async ({ page }) => {
    await page.tap('#gdTel');
    await kb(page, 383);
    await still(page);
    // the bars of the browser are back and the page is lower
    const before = await box(page, send);
    await page.setViewportSize({ width: 402, height: 684 });
    expect(Math.abs((await box(page, send)).top - before.top)).toBeLessThan(2);
    await kb(page, 684);
    await expect(page.locator(keys)).toHaveCount(0);
    // the same field again, then another one: each takes its place before the phone opens the keyboard
    for (const f of ['#gdTel', '#gdMail']) {
      await page.tap(f);
      await expect(page.locator(f)).toBeFocused();
      await expect(page.locator(keys)).toHaveCount(1);
      await kb(page, 383);
      await still(page);
      expect((await box(page, f)).bottom).toBeLessThanOrEqual((await box(page, send)).top);
      await kb(page, 684);
      await expect(page.locator(keys)).toHaveCount(0);
      await still(page);
    }
  });

  test('at no moment does the button stand over a field, and the drawer keeps its size', async ({ browser }) => {
    const page = await (await browser.newContext({ viewport: { width: 402, height: 684 }, hasTouch: true, isMobile: true, reducedMotion: 'no-preference' })).newPage();
    await keyboard(page);
    await page.route('**/api/**', async (r) => { await new Promise((f) => { setTimeout(f, 300); }); await r.fulfill({ status: 503, json: {} }); });
    await page.goto('/tech-startups/ai-engineering');
    await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' }));
    await page.locator(':is(.dk,.abd,.pk-dock).on a.btn').tap();
    await expect(page.locator('.ask-pop .rk-pop-x')).toBeFocused();
    await still(page);
    // every picture of what follows is looked at
    await page.evaluate(() => {
      const w = window as unknown as { bad: string[]; full: number[] }; w.bad = []; w.full = [];
      const look = () => {
        const form = [...document.querySelectorAll('.ask-pop form')].find((n) => n.getClientRects().length), panel = document.querySelector('.ask-pop.full .rk-pop-p');
        if (form) {
          const b = form.querySelector('.btn')!.getBoundingClientRect();
          for (const n of form.querySelectorAll('textarea,input:not(.gd-hp)')) { const f = n.getBoundingClientRect(); if (f.height && b.top - f.bottom < 20) w.bad.push(`${n.id} ${Math.round(b.top - f.bottom)}`); }
        }
        if (panel) w.full.push(Math.round(panel.getBoundingClientRect().top));
        requestAnimationFrame(look);
      };
      look();
    });
    const type = async (f: string) => { await page.tap(f); await page.waitForTimeout(150); await kb(page, 383); await page.waitForTimeout(200); await still(page); };
    await type('#gdMsg');
    await kb(page, 684); await page.waitForTimeout(300); await still(page);
    await type('#gdMsg');
    await page.keyboard.type('Our support team answers the same thirty questions.');
    await page.evaluate(() => { (window as unknown as { full: number[] }).full = []; });
    await page.tap('.ask-pop form[data-step="1"] .btn');
    await page.waitForTimeout(100); await kb(page, 684);
    await expect(page.locator('#gdTel')).toBeVisible();
    await page.waitForTimeout(600);
    for (const f of ['#gdName', '#gdMail', '#gdTel']) await type(f);
    await kb(page, 684); await page.waitForTimeout(300); await still(page);
    for (const f of ['#gdTel', '#gdName']) { await type(f); await kb(page, 684); await page.waitForTimeout(300); await still(page); }
    const seen = await page.evaluate(() => { const w = window as unknown as { bad: string[]; full: number[] }; return { bad: [...new Set(w.bad)], tops: [...new Set(w.full)] }; });
    expect(seen).toEqual({ bad: [], tops: [0] });
    await page.context().close();
  });

  test('from field to field the form stays where it is', async ({ page }) => {
    await page.tap('#gdName');
    expect(await page.evaluate(() => (window as unknown as W).at.at(-1)), 'in its place before the keyboard opens').toBeLessThan(SEEN);
    await kb(page, SEEN);
    await still(page);
    const before = await box(page, '#gdMail');
    expect(before.bottom).toBeLessThan(SEEN);
    await kb(page, 714); await kb(page, SEEN); // one keyboard makes way for another
    await page.tap('#gdMail');
    await page.waitForTimeout(300);
    expect(await box(page, '#gdMail')).toEqual(before);
    await expect(page.locator(keys)).toHaveCount(1);
  });

  test('the page gets its new height after the keyboard: the button still stands above it', async ({ page }) => {
    await page.tap('#gdName');
    await kb(page, SEEN);
    await still(page);
    await page.tap('#gdTel');
    await page.setViewportSize({ width: 402, height: 812 }); // the bars of the browser are gone; the keyboard covers as much of the glass as before
    await expect.poll(async () => (await box(page, send)).bottom).toBeLessThanOrEqual(SEEN);
  });

  test('a finger cannot pull the page along at the end of the form', async ({ page }) => {
    await page.tap('#gdName');
    await kb(page, SEEN);
    await still(page);
    const pull = (to: number, at: 'start' | 'end') => page.evaluate(([dy, where, q]) => {
      const n = document.querySelector(q as string)!, f = document.querySelector('#gdMail')!; n.scrollTop = where === 'end' ? n.scrollHeight : 0;
      const t = (y: number) => [new Touch({ identifier: 1, target: f, clientX: 200, clientY: y })];
      f.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: t(200) }));
      return !f.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: t(200 + (dy as number)) }));
    }, [to, at, body]);
    expect(await pull(-30, 'end'), 'on past the end').toBe(true);
    expect(await pull(30, 'start'), 'back past the start').toBe(true);
    expect(await pull(-30, 'start'), 'down the form').toBe(false);
    expect(await pull(30, 'end'), 'up the form').toBe(false);
  });

  test('a phone that is turned and a real keyboard leave no empty half either', async ({ page }) => {
    await page.tap('#gdName');
    await kb(page, SEEN);
    await still(page);
    await page.setViewportSize({ width: 714, height: 402 });
    await kb(page, 402);
    await expect(page.locator(keys)).toHaveCount(0);
    await page.tap('#gdName'); // no keyboard comes up on the glass
    await expect(page.locator(keys)).toHaveCount(1);
    await expect(page.locator(keys)).toHaveCount(0);
    await expect(page.locator('#gdName')).toBeFocused();
    await kb(page, 180); // now one does
    await expect(page.locator(keys)).toHaveCount(1);
  });
});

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
