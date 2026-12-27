/** The enquiry form with our AI outside the guides (docs/STYLE.md, "Enquiry form"): in the next step section on a computer, in a drawer behind Get in touch on phones. */
import { expect, test, type Page } from '@playwright/test';
import { routes } from '../src/config/routes';
import { askOn, drawer } from '../src/content/site/ask';
import { company } from '../src/content/site/company';
import { form } from '../src/content/pages/contact';
import { pages } from './pages';

const services = routes.filter((r) => ['enterprise', 'twins', 'software', 'startups'].includes(r.group) && askOn(r));
const TEXT = 'Our support team answers the same questions every day.';
const phone = { width: 390, height: 844 };

async function api(page: Page) {
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/enquiry/read', (r) => r.fulfill({ json: { kind: 'enquiry', need: 'AI', industry: '', timing: '', summary: 'You want an assistant for support.', question: 'Which system holds the answers?', answers: ['Zendesk', 'Email'] } }));
  await page.route('**/api/enquiry', (r) => { sent.push(r.request().postDataJSON()); return r.fulfill({ json: { sent: true } }); });
  return sent;
}
async function fill(page: Page) {
  await page.fill('#gdMsg', TEXT);
  await page.click('#gdEnq form[data-step="1"] .btn');
  await expect(page.locator('.ask-w'), 'nothing leads away from the details').toBeHidden();
  await page.getByRole('button', { name: 'Zendesk', exact: true }).click();
  await page.fill('#gdName', 'Asha Rao');
  await page.fill('#gdMail', 'asha@plant.example');
  await page.click('#gdEnq form[data-step="2"] .btn');
  await expect(page.locator('#gdEnq [data-step="3"]')).toContainText('Thank you, Asha.');
}
/** Brings the chapter bar up and presses its Get in touch. */
async function open(page: Page) {
  await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' }));
  const button = page.locator(':is(.dk,.abd,.pk-dock).on a.btn');
  await button.click();
  await expect(page.locator('.ask-pop.on')).toHaveCount(1);
  return button;
}

test('17 service pages have the form in their next step, each with a topic the email knows', () => {
  expect(services).toHaveLength(17);
  const topics = form.topics.map((t) => t.label);
  for (const r of services) expect(topics, r.id).toContain(askOn(r)!.need);
});

for (const r of services) {
  test(`${r.path}: one form on every screen`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(r.path);
    await expect(page.locator('#contact #gdEnq')).toHaveCount(1);
    await expect(page.locator('#gdEnq')).toHaveCount(1);
    await expect(page.locator('.ask-w'), 'only in the drawer').toHaveCount(0);
    await expect(page.locator('#contact label[for=gdMsg]')).toHaveText(askOn(r)!.question);
    const [words, ask, card] = await page.evaluate(() => ['.gd-enq-h .eb', 'label[for=gdMsg]', '#gdEnq'].map((q) => { const b = document.querySelector(`#contact ${q}`)!.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; }));
    expect(ask.x, 'the form stands on the right').toBeGreaterThan(words.x + 400);
    expect(Math.abs(card.w - 1080)).toBeLessThan(2);
    expect(card.h, 'the size of every next step card, or a little more').toBeLessThan(560);
    const end = await page.evaluate(() => Math.max(...[...document.querySelectorAll('#contact .gd-enq-h *')].map((e) => { const x = document.createRange(); x.selectNodeContents(e); return x.getBoundingClientRect().right; })));
    expect(end, 'the words end before the form').toBeLessThanOrEqual(ask.x - 32);
    await page.goto('about:blank'); // crossing 981px reloads a page
    await page.setViewportSize(phone);
    await page.goto(r.path);
    await expect(page.locator('#gdEnq')).toHaveCount(0);
    await open(page);
    await expect(page.locator('#gdEnq')).toHaveCount(1);
    await expect(page.locator('.ask-pop label[for=gdMsg]')).toHaveText(askOn(r)!.question);
  });
}

test('on a computer the enquiry goes out from the page, and says which one', async ({ page }) => {
  const sent = await api(page);
  await page.goto('/ai-transformation/ai-strategy');
  await fill(page);
  expect(sent[0]).toMatchObject({ name: 'Asha Rao', need: 'AI', answer: 'Zendesk' });
  expect(sent[0].message).toContain('Sent from the page: AI strategy');
});

for (const path of ['/ai-transformation/ai-strategy', '/tech-startups/ai-engineering', '/industries/manufacturing', '/about/our-story', '/insights/case-studies/press-monitoring', '/privacy']) {
  test(`${path}: Get in touch opens the drawer, keeps what is typed and sends`, async ({ page }) => {
    const sent = await api(page);
    await page.setViewportSize(phone);
    await page.goto(path);
    const button = await open(page), pop = page.locator('.ask-pop'), y = await page.evaluate(() => scrollY);
    await expect(pop.locator('#gdEnqT')).toHaveText(drawer.title);
    await expect(pop.locator('form[data-step="1"] .btn')).toBeInViewport({ ratio: 1 });
    expect(await pop.locator('form[data-step="1"] .btn').evaluate((b) => getComputedStyle(b).padding), 'the button of every drawer').toBe('0px 6px 0px 20px');
    await expect(pop.locator('.ask-w')).toHaveAttribute('href', company.whatsapp);
    await expect(pop.locator('.ask-w')).toBeInViewport({ ratio: 1 });
    expect(await pop.locator('.rk-pop-b').evaluate((b) => b.scrollWidth <= b.clientWidth)).toBe(true);
    await page.fill('#gdMsg', 'Half a sentence');
    await page.keyboard.press('Escape');
    await expect(pop).not.toHaveClass(/\bon\b/);
    expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThanOrEqual(1);
    await button.click();
    await expect(page.locator('#gdMsg')).toHaveValue('Half a sentence');
    await fill(page);
    expect(sent).toHaveLength(1);
    await pop.locator('.rk-pop-x').click();
    await button.click();
    await expect(page.locator('#gdMsg'), 'ready for another message').toHaveValue('');
  });
}

/* Chapters stand only where a page needs them, Get in touch everywhere (docs/STYLE.md, "Chapter bar") */
for (const { path } of pages) {
  test(`${path}: on a phone the bar is there and the form waits in the drawer`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto(path);
    const own = path === '/contact' ? 0 : 1;
    await expect(page.locator('.dk, .abd, .pk-dock, .qt')).toHaveCount(own);
    await expect(page.locator('#askD')).toHaveCount(path === '/careers' ? 0 : own);
    await expect(page.locator('#gdEnq'), 'no form in the page').toHaveCount(0);
  });
}

for (const [name, size] of [['phone', phone], ['computer', { width: 1440, height: 900 }]] as const) {
  test(`Careers on a ${name}: Get in touch opens the job application, never the enquiry form`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/careers');
    if (name === 'phone') await page.locator('#mb').click();
    await page.locator('.rk-gt:visible').last().click();
    await expect(page.locator('.rk-pop.on #crDwT')).toBeVisible();
    await expect(page.locator('#gdEnq')).toHaveCount(0);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.documentElement.style.overflow), 'the page stands still behind it').toBe('hidden');
    await page.locator('.rk-pop.on .rk-pop-x').click();
    await page.locator('main a[href="/contact"]').first().evaluate((a) => (a as HTMLElement).click());
    await expect(page.locator('.rk-pop.on #crDwT')).toBeVisible();
    await expect(page).toHaveURL(/\/careers$/);
  });
}

test('the Guides page keeps its form on a computer', async ({ page }) => {
  await page.goto('/insights/guides');
  await expect(page.locator('#enquiry #gdEnq')).toBeVisible();
});

test('the country code looks the same on every page: a pale box with an arrow, and a list with a close button', async ({ browser }) => {
  const context = await browser.newContext({ viewport: phone, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }), page = await context.newPage(), looks: string[] = [];
  await page.route('**/api/**', (r) => r.abort());
  for (const path of ['/tech-startups/ai-engineering', '/ai-transformation/ai-strategy']) { // the second has a phone layout of its own (.pk-m), with plain buttons
    await page.goto(path); await open(page);
    await page.fill('#gdMsg', TEXT); await page.tap('#gdEnq form[data-step="1"] .btn');
    const code = page.locator('#gdCodeB'), look = (sel: string) => page.locator(sel).evaluate((e) => { const c = getComputedStyle(e); return [c.borderLeftWidth, c.backgroundColor, c.backgroundImage, c.padding, c.width, c.height].join(' '); });
    await expect(code).toHaveCSS('border-left-width', '1px'); await expect(code).toHaveCSS('background-color', 'rgb(247, 248, 251)'); await expect(code).toHaveCSS('background-image', /svg/);
    const box = await look('#gdCodeB');
    await code.tap(); await expect(page.locator('#ctPick .ct-pt button')).toHaveCSS('background-color', 'rgb(234, 240, 255)');
    looks.push(`${box.replace(/ [\d.]+px [\d.]+px$/, '')} | ${await look('#ctPick .ct-pt button')}`);
  }
  expect(looks[1]).toBe(looks[0]);
  await context.close();
});

for (const [zone, code, other] of [['Asia/Kolkata', '+91', '+971'], ['Europe/Berlin', '+49', '+971'], ['Etc/GMT+3', '+61', '+971']] as const) {
  test(`${zone}: the phone number starts with ${code}, and another country can be chosen`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: phone, isMobile: true, hasTouch: true, reducedMotion: 'reduce', timezoneId: zone }), page = await context.newPage();
    const sent = await api(page);
    await page.route('**/api/enquiry/check', (r) => r.fulfill({ json: { country: 'AU' } })); // asked when the browser cannot tell
    await page.goto('/tech-startups/ai-engineering');
    await open(page);
    await page.fill('#gdMsg', TEXT);
    await page.tap('#gdEnq form[data-step="1"] .btn');
    await expect(page.locator('#gdCodeT')).toHaveText(code);
    await page.tap('#gdCodeB');
    await expect(page.locator('#ctPick')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#ctPick')).toBeHidden();
    await expect(page.locator('.ask-pop.on'), 'only the list closes').toHaveCount(1);
    await page.tap('#gdCodeB');
    await page.fill('#ctPickI', 'dubai');
    await page.locator('#ctPickL [role=option]').first().tap();
    await expect(page.locator('#gdCodeT')).toHaveText(other);
    await page.fill('#gdName', 'Asha Rao'); await page.fill('#gdMail', 'asha@plant.example');
    await page.fill('#gdTel', '12');
    await page.tap('#gdEnq form[data-step="2"] .btn');
    await expect(page.locator('#gdErr2')).toContainText('8 to 9 digits');
    expect(sent).toHaveLength(0);
    await page.fill('#gdTel', '50 123 4567');
    await page.tap('#gdEnq form[data-step="2"] .btn');
    await expect(page.locator('#gdEnq [data-step="3"]')).toContainText('Thank you, Asha.');
    expect(sent[0].phone).toBe('+971 501234567');
    await context.close();
  });
}

test('the cookie question comes first: the bar and its drawer wait for the answer', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/tech-startups/ai-engineering?cookies=ask');
  await expect(page.locator('body > .ckq')).toBeVisible();
  await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' }));
  await expect(page.locator('.dk')).toBeHidden();
  await page.locator('body > .ckq [data-ck=no]').click();
  await open(page);
  await expect(page.locator('body > .ckq')).toHaveCount(0);
});

/* A stand-in for the keyboard of a phone: it covers the lower part of the screen and the page keeps its size. `shrinks`: the page gets smaller instead.
   An iPhone moves the page, and the drawer with it, to show a field that would be covered (WebKit bug 311821). Chrome cannot show that, so the test asks
   for what makes it needless: when a field gets the focus it already stands in the upper half of the screen, and the drawer starts at the top. */
for (const [name, size, seen, shrinks] of [['iPhone', { width: 402, height: 714 }, 400, false], ['small phone', { width: 375, height: 553 }, 292, false], ['a page that shrinks', { width: 402, height: 714 }, 400, true]] as const) {
  test.describe(name, () => {
    test.use({ viewport: size, hasTouch: true, isMobile: true });
    test('the keyboard is open: field and button stand above it in every step', async ({ page }) => {
      await page.addInitScript(() => {
        const view = Object.assign(new EventTarget(), { height: innerHeight, width: innerWidth, offsetTop: 0, offsetLeft: 0, scale: 1 }), at: number[] = [];
        Object.defineProperty(window, 'visualViewport', { value: view });
        addEventListener('resize', () => { view.height = innerHeight; view.dispatchEvent(new Event('resize')); });
        const focus = HTMLElement.prototype.focus;
        HTMLElement.prototype.focus = function (o) { if (this.matches('.ask-pop :is(input,textarea)')) at.push(this.getBoundingClientRect().bottom); focus.call(this, o); };
        Object.assign(window, { at, keyboard: (height: number) => { view.height = height; view.dispatchEvent(new Event('resize')); } });
      });
      type W = { at: number[]; keyboard: (h: number) => void };
      const keyboard = (h: number) => page.evaluate((x) => (window as unknown as W).keyboard(x), h);
      await api(page);
      await page.goto('/tech-startups/ai-engineering');
      await open(page);
      const pop = page.locator('.ask-pop');
      await expect(pop.locator('.rk-pop-x')).toBeFocused(); // the frame puts the focus there a moment after opening
      const inView = (field: string, step: number) => expect.poll(() => page.evaluate(([q, n, h, last]) => {
        const box = (x: string) => document.querySelector(x)!.getBoundingClientRect(), f = box(q as string), b = box(`.ask-pop form[data-step="${n}"] .btn`), bar = box('.ask-pop .rk-pop-h');
        // the button comes with the last field; before that it stands whole or not at all, and never over a field
        const cut = b.top < (h as number) && b.bottom > (h as number);
        return bar.top === 0 && f.top >= bar.bottom && f.bottom <= b.top && (last ? b.bottom <= (h as number) : f.bottom <= (h as number) && !cut);
      }, [field, step, seen, ['#gdMsg', '#gdTel'].includes(field)]), { message: `${field} and its button` }).toBe(true);
      await page.tap('#gdMsg');
      await expect(page.locator('#gdMsg')).toBeFocused();
      expect(await page.evaluate(() => (window as unknown as W).at.at(-1)), 'in the upper half before the focus').toBeLessThan(size.height / 2);
      if (shrinks) await page.setViewportSize({ width: size.width, height: seen }); else await keyboard(seen);
      await inView('#gdMsg', 1);
      await page.fill('#gdMsg', TEXT);
      await page.tap('.ask-pop form[data-step="1"] .btn');
      await expect(page.locator('#gdName')).toBeVisible();
      for (const f of ['#gdAns', '#gdName', '#gdMail', '#gdTel']) {
        await page.tap(f);
        await expect(page.locator(f)).toBeFocused();
        await inView(f, 2);
      }
      await page.locator('#gdTel').blur();
      if (shrinks) await page.setViewportSize(size); else await keyboard(size.height);
      await expect(pop).not.toHaveClass(/keys/);
    });
  });
}

test('the drawer glides to its place for the keyboard and back, without a jump', async ({ browser }) => {
  const page = await (await browser.newContext({ viewport: { width: 402, height: 714 }, hasTouch: true, isMobile: true, reducedMotion: 'no-preference' })).newPage();
  await api(page);
  await page.goto('/tech-startups/ai-engineering');
  await open(page);
  await expect(page.locator('.ask-pop .rk-pop-x')).toBeFocused();
  const tops = () => page.evaluate(() => ['.ask-pop .rk-pop-p', '#gdMsg', '.ask-pop form[data-step="1"] .btn'].map((q) => document.querySelector(q)!.getBoundingClientRect().top));
  const settled = () => page.waitForFunction(() => !document.getAnimations().some((a) => (a.effect as KeyframeEffect).target?.closest('.ask-pop')));
  await settled();
  // the first moment of a movement, held still: everything stands where it was seen before
  const start = async (act: () => Promise<unknown>) => {
    const before = await tops();
    await page.evaluate(() => {
      const w = window as unknown as { held?: number[] }, animate = Element.prototype.animate; w.held = undefined;
      Element.prototype.animate = function (...x) {
        const a = animate.apply(this, x);
        queueMicrotask(() => { w.held ??= ['.ask-pop .rk-pop-p', '#gdMsg', '.ask-pop form[data-step="1"] .btn'].map((q) => document.querySelector(q)!.getBoundingClientRect().top); });
        return a;
      };
    });
    await act();
    // a phone that is busy with its keyboard moves positions smoothly, nothing else
    const moved = await page.evaluate(() => document.getAnimations().filter((a) => !(a instanceof CSSTransition) && (a.effect as KeyframeEffect).target?.closest('.ask-pop')).flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().flatMap((k) => Object.keys(k))).filter((k) => !['offset', 'computedOffset', 'easing', 'composite', 'transform'].includes(k)));
    expect(moved).toEqual([]);
    const held = await (await page.waitForFunction(() => (window as unknown as { held?: number[] }).held)).jsonValue();
    held!.forEach((y, i) => expect(Math.abs(y - before[i]!), `part ${i} starts where it stood`).toBeLessThan(8));
    await settled();
  };
  await start(() => page.tap('#gdMsg'));
  expect((await tops())[0]).toBe(0);
  await start(() => page.locator('#gdMsg').blur());
  expect((await tops())[0], 'the drawer keeps its size').toBe(0);
  // closing: it slides out of the screen, it is not gone at once
  const [top] = await page.evaluate(async () => { (document.querySelector('.ask-pop .rk-pop-x') as HTMLElement).click(); await new Promise((r) => { setTimeout(r, 120); }); const b = document.querySelector('.ask-pop .rk-pop-p')!.getBoundingClientRect(); return [b.top, b.height]; });
  expect(top).toBeGreaterThan(0);
  await expect(page.locator('.ask-pop')).toBeHidden();
});
