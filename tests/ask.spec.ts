/** The enquiry form with our AI outside the guides (docs/STYLE.md, "Enquiry form"): in the next step section on a computer, in a drawer behind Get in touch on phones. */
import { expect, test, type Page } from '@playwright/test';
import { routes } from '../src/config/routes';
import { askOn, drawer } from '../src/content/site/ask';
import { company } from '../src/content/site/company';
import { form } from '../src/content/pages/contact';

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

test('the drawer leaves other buttons alone', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/about/life-at-rokkun');
  await expect(page.locator('#askD')).toHaveCount(0);
  await page.goto('/');
  await expect(page.locator('#askD')).toHaveCount(0);
});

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

/* A stand-in for the keyboard of a phone: it covers the lower part of the screen, the page keeps its size, and an iPhone also moves the page up.
   `shrinks`: a browser that makes the page itself smaller instead. */
for (const [name, size, seen, moved, shrinks] of [['iPhone', { width: 402, height: 714 }, 400, 180, false], ['small phone', { width: 375, height: 553 }, 292, 0, false], ['a page that shrinks', { width: 402, height: 714 }, 400, 0, true]] as const) {
  test(`the keyboard is open, ${name}: field and button stand above it in every step`, async ({ page }) => {
    await page.addInitScript(() => {
      const view = Object.assign(new EventTarget(), { height: innerHeight, width: innerWidth, offsetTop: 0, offsetLeft: 0, scale: 1 });
      Object.defineProperty(window, 'visualViewport', { value: view });
      addEventListener('resize', () => { view.height = innerHeight; view.dispatchEvent(new Event('resize')); });
      Object.assign(window, { keyboard: (height: number, offsetTop: number) => { Object.assign(view, { height, offsetTop }); view.dispatchEvent(new Event('resize')); } });
    });
    const keyboard = (h: number, top: number) => page.evaluate(([a, b]) => (window as unknown as { keyboard: (a: number, b: number) => void }).keyboard(a, b), [h, top]);
    await api(page);
    await page.setViewportSize(size);
    await page.goto('/tech-startups/ai-engineering');
    await open(page);
    const inView = async (field: string, step: number) => {
      await expect.poll(() => page.evaluate(([q, n, top, h]) => {
        const f = document.querySelector(q as string)!.getBoundingClientRect(), b = document.querySelector(`.ask-pop form[data-step="${n}"] .btn`)!.getBoundingClientRect(), bar = document.querySelector('.ask-pop .rk-pop-h')!.getBoundingClientRect();
        return bar.top >= (top as number) - 1 && f.top >= bar.bottom && f.bottom <= b.top && b.bottom <= (top as number) + (h as number);
      }, [field, step, moved, seen]), { message: `${field} and its button` }).toBe(true);
    };
    await expect(page.locator('.ask-pop .rk-pop-x')).toBeFocused(); // the frame puts the focus there a moment after opening
    await page.locator('#gdMsg').focus();
    if (shrinks) await page.setViewportSize({ width: size.width, height: seen }); else await keyboard(seen, moved);
    await inView('#gdMsg', 1);
    await expect(page.locator('.ask-t')).toBeHidden();
    await page.fill('#gdMsg', TEXT);
    await page.locator('#gdMsg').evaluate((m: HTMLTextAreaElement) => m.form!.requestSubmit());
    for (const f of ['#gdAns', '#gdName', '#gdMail', '#gdTel']) { await page.locator(f).focus(); await inView(f, 2); }
    if (shrinks) await page.setViewportSize(size); else await keyboard(size.height, 0);
    await expect(page.locator('.ask-pop')).not.toHaveClass(/keys/);
    expect(await page.locator('.ask-pop').evaluate((r) => r.style.top + r.style.bottom)).toBe('');
  });
}
