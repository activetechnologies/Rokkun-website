/** Phones and upright tablets: the next page rises out of the chapter bar once 60% of the page has been seen or on a race down, and goes when the reader turns back up (docs/STYLE.md, "Next page"). */
import { expect, test, type Page } from '@playwright/test';
import { routeById } from '../src/config/routes';
import { findPages } from '../src/content/site/find-page';
import worker, { type Env } from '../worker/index';
import { nextOf } from '../src/config/next-page';
import { pages } from './pages';

const NO_BAR = ['/', '/contact', '/insights/white-papers', '/insights/guides', '/insights/case-studies'];
const phone = { viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' as const };
const ROW = '.nxp.on :is(a,button):visible', BAR = ':is(#dk,#abD,.pk-dock).on';
/** Scrolls by `by` pixels in `steps` frames, as a finger does when `finger` is set. */
const scroll = (page: Page, by: number, steps: number, finger = true) => page.evaluate(async ([d, n, f]) => {
  if (f) document.querySelector('main')!.dispatchEvent(new Event('touchstart', { bubbles: true }));
  for (let i = 0; i < n; i++) { scrollBy({ top: d / n, behavior: 'instant' }); await new Promise((r) => { requestAnimationFrame(r); }); }
  await new Promise((r) => { setTimeout(r, 80); });
}, [by, steps, finger] as const);
/** To the last screen before the footer, slowly enough not to count as a race. */
const nearEnd = async (page: Page) => {
  await page.evaluate(() => scrollTo({ top: scrollY + document.querySelector('footer')!.getBoundingClientRect().top - innerHeight * 1.6, behavior: 'instant' }));
  await page.waitForTimeout(80);
  await scroll(page, 300, 10, false);
  // a page that ends in its own form has no bar until the form has passed
  if (await page.locator('#enquiry[data-nodock]').count()) await scroll(page, await page.evaluate(() => document.querySelector('footer')!.getBoundingClientRect().top - innerHeight + 200), 12, false);
};

for (const { id, path } of pages) {
  const next = nextOf(id);
  test(`${path}: the way to the next page`, async ({ browser }) => {
    for (const width of [320, 390, 820]) {
      const context = await browser.newContext({ ...phone, viewport: { width, height: width > 640 ? 1180 : 664 } }), page = await context.newPage();
      await page.goto(path); await page.waitForTimeout(200);
      await expect(page.locator(ROW)).toHaveCount(0);
      await nearEnd(page);
      if (NO_BAR.includes(path) || !next) { await expect(page.locator('.nxp')).toHaveCount(0); await context.close(); continue; }
      const row = page.locator(ROW), bar = page.locator(BAR);
      await expect(row).toBeVisible();
      const [r, b] = [(await row.boundingBox())!, (await bar.boundingBox())!];
      expect(Math.abs(r.x - b.x) + Math.abs(r.width - b.width), `as wide as the bar, ${width}px`).toBeLessThanOrEqual(1);
      expect(Math.abs(r.y + r.height - b.y), 'stands on the bar').toBeLessThanOrEqual(1);
      expect(r.height, 'the small line and two more at most').toBeLessThanOrEqual(78);
      expect(await row.evaluate((a) => a.scrollWidth - a.clientWidth), 'no word is cut').toBeLessThanOrEqual(0);
      const to = next.links[0]?.path;
      if (to) await expect(row).toHaveAttribute('href', to); else await expect(row).toHaveText(/Where to next\?/);
      await scroll(page, -120, 6);
      await expect(page.locator(ROW), 'gone after turning back up').toHaveCount(0);
      if (width === 390) {
        await scroll(page, 60, 4);
        await page.locator(ROW).tap();
        if (to) await page.waitForURL(`**${to}`);
        else await expect(page.locator('.nxp-pop.on .rk-pop-p')).toBeInViewport();
      }
      await context.close();
    }
  });
}

test.describe('on a long page', () => {
  test.use(phone);
  const path = '/ai-transformation/ai-strategy';
  /** Past the banner, where the bar stands. */
  const start = async (page: Page) => { await page.goto(path); await page.waitForTimeout(200); await scroll(page, 900, 60, false); await page.waitForTimeout(1100); await expect(page.locator(BAR)).toBeVisible(); };

  test('a race down shows it, Chapters and Get in touch stay where they are', async ({ page }) => {
    await start(page);
    const places = () => page.locator(`${BAR} > :is(button,a)`).evaluateAll((x) => x.map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }));
    const before = await places();
    expect(before).toHaveLength(2);
    await scroll(page, 664 * 3, 12);
    await expect(page.locator(ROW)).toBeVisible();
    expect(await places()).toEqual(before);
    await scroll(page, -120, 6);
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('it comes when 60% of the page has been seen, not before', async ({ page }) => {
    await start(page);
    const to = (part: number) => page.evaluate(async (p) => { scrollTo({ top: (document.querySelector('footer')!.getBoundingClientRect().top + scrollY) * p - innerHeight, behavior: 'instant' }); await new Promise((r) => { setTimeout(r, 100); }); }, part);
    await to(0.57);
    await expect(page.locator(ROW)).toHaveCount(0);
    await to(0.62);
    await expect(page.locator(ROW)).toBeVisible();
  });
  test('reading speed does not', async ({ page }) => {
    await start(page);
    for (let i = 0; i < 4; i++) { await scroll(page, 500, 20); await page.waitForTimeout(600); }
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('a jump to a chapter does not', async ({ page }) => {
    await start(page);
    await page.locator(`${BAR} > button`).tap();
    await page.locator('.pk-dl a').nth(3).tap();
    await page.waitForTimeout(700);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(664 * 3);
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('a reader who comes from the next page gets the one after it', async ({ page }) => {
    await page.goto('/ai-transformation/prepare-your-data-and-systems');
    await page.evaluate((to) => { const a = document.createElement('a'); a.href = to; document.body.append(a); a.click(); }, path);
    await page.waitForURL(`**${path}`); await page.waitForTimeout(300);
    await nearEnd(page);
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/put-ai-to-work');
  });
  test('a race asks where to go, with the next page on top', async ({ page }) => {
    await start(page);
    await scroll(page, 664 * 3, 12);
    await page.locator(ROW).tap();
    const rows = page.locator('.nxp-pop.on li a:visible');
    await expect(rows).toHaveCount(6);
    await expect(rows.first()).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    await rows.nth(2).tap();
    await page.waitForURL('**/digital-twins/physical-assets');
  });
  test('MOVE read to the end: the drawer has the other sections, enterprises first', async ({ page }) => {
    for (const p of ['ai-strategy', 'prepare-your-data-and-systems', 'put-ai-to-work', 'run-and-scale']) { await page.goto(`/ai-transformation/${p}`); await page.waitForTimeout(200); await nearEnd(page); await expect(page.locator(ROW)).toBeVisible(); }
    await page.locator(ROW).tap();
    await expect(page.locator('.nxp-pop.on b:visible')).toHaveText(['Private and sovereign AI', 'Digital twins', 'AI-first software', 'Engineering', 'Ways to work with us']);
    await expect(page.locator('.nxp-pop.on .nxp-g > p')).toHaveText(['For enterprises', 'For tech startups']);
    await page.locator('.nxp-pop .rk-pop-x').tap();
    await expect(page.locator('.nxp-pop.on')).toHaveCount(0);
  });
  test('someone who lands on the last page of a section is offered its first one, and startups come first there', async ({ page }) => {
    await page.goto('/tech-startups/cybersecurity-and-ai-security'); await page.waitForTimeout(200); await nearEnd(page);
    await page.locator(ROW).tap();
    await expect(page.locator('.nxp-pop.on li a:visible').first()).toHaveAttribute('href', '/tech-startups/ai-engineering');
    await expect(page.locator('.nxp-pop.on .nxp-g > p:visible').first()).toHaveText('For tech startups');
  });
  test('our AI finds the page for what someone types', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(ROW).tap();
    await page.locator('#nxpQ').press('Enter');
    await expect(page.locator('.nxp-r')).toHaveText('Please write a few words.');
    await page.locator('#nxpQ').fill('our machines keep stopping');
    await page.locator('.nxp-f button').tap();
    await expect(page.locator('.nxp-r')).toContainText('Our AI suggests');
    await page.locator('.nxp-r a').tap();
    await page.waitForURL('**/digital-twins/physical-assets');
  });
  test('no page fits, or the server is away: the way to a person, never a dead end', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(ROW).tap();
    for (const answer of [{ json: { ai: true, summary: '', page: null } }, { status: 503, json: {} }]) {
      await page.route('**/api/guide', (r) => r.fulfill(answer));
      await page.locator('#nxpQ').fill('pizza recipes'); await page.locator('#nxpQ').press('Enter');
      await expect(page.locator('.nxp-r a')).toHaveAttribute('href', '/contact');
      await expect(page.locator('.nxp-r')).toContainText('our specialists can help');
      await page.unroute('**/api/guide');
    }
  });
  /* An iPhone moves the page, and the drawer with it, for a field that its keyboard would cover. Chrome cannot show that, so this asks for what makes it needless */
  for (const [width, height] of [[402, 714], [375, 553], [320, 480]]) test(`the keyboard, ${width}×${height}: the field already stands above it, and nothing jumps`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await start(page); await scroll(page, height * 3, 12); await page.locator(ROW).tap();
    const field = page.locator('#nxpQ'), top = async () => (await field.boundingBox())!.y, y = await page.evaluate(() => scrollY);
    await expect(page.locator('.nxp-pop .rk-pop-x')).toBeFocused();
    expect((await page.locator('.nxp-pop .rk-pop-p').boundingBox())!.y).toBe(0);
    const before = await top();
    expect(before + 52, 'in the upper half').toBeLessThan(height / 2);
    await field.tap(); await expect(field).toBeFocused();
    expect(await top()).toBe(before); expect(await page.evaluate(() => scrollY)).toBe(y);
    // a finger on the list puts the keyboard away
    await page.evaluate(() => { const at = document.querySelector('.nxp-pop li a')!; for (const [type, clientY] of [['touchstart', 300], ['touchmove', 260]] as const) at.dispatchEvent(new TouchEvent(type, { bubbles: true, touches: [new Touch({ identifier: 1, target: at, clientX: 100, clientY })] })); });
    await expect(field).not.toBeFocused();
  });
  test('back on a page: what has been read since is no longer offered', async ({ page }) => {
    await start(page); await nearEnd(page);
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    await page.evaluate(() => { sessionStorage.setItem('rk-read', JSON.stringify(['/ai-transformation/prepare-your-data-and-systems'])); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/put-ai-to-work');
  });
});

test.describe('the server behind it', () => {
  test.describe.configure({ mode: 'serial' }); // one stand-in for the network
  const real = globalThis.fetch;
  let asked: Record<string, unknown> = {}, answer: () => Response;
  test.beforeAll(() => { globalThis.fetch = async (_, init) => { asked = JSON.parse(String(init?.body)); return answer(); }; });
  test.afterAll(() => { globalThis.fetch = real; });
  const guide = async (text: unknown, key = 'shared-key') => {
    const body = JSON.stringify({ text });
    const r = await worker.fetch(new Request('https://site.test/api/guide', { method: 'POST', body, headers: { Origin: 'https://site.test', 'Content-Type': 'application/json', 'Content-Length': String(body.length) } }), { DESKMATE_URL: 'https://deskmate.test', DESKMATE_KEY: key, SITE_ENV: 'staging' } as Env);
    return { status: r.status, body: (await r.json()) as { ai: boolean; summary: string; page: { path: string } | null } };
  };
  test('every page exists, and its words fit what Deskmate takes', () => {
    expect(findPages.length).toBeLessThanOrEqual(40);
    for (const p of findPages) { expect(routeById(p.id).status).toBe('live'); expect(p.need.length, p.need).toBeLessThanOrEqual(60); }
  });
  test('Claude chooses from our pages only', async () => {
    answer = () => Response.json({ kind: 'enquiry', need: findPages[0].need, summary: 'You have a machine that stops.' });
    const r = await guide('the press stops every week');
    expect(asked.needs).toEqual(findPages.map((p) => p.need));
    expect(r.body).toEqual({ ai: true, summary: 'You have a machine that stops.', page: { path: '/digital-twins/physical-assets', title: 'Digital twins for physical assets' } });
    answer = () => Response.json({ kind: 'enquiry', need: 'https://elsewhere.test', summary: '' });
    expect((await guide('something else')).body.page).toBeNull();
    answer = () => Response.json({ kind: 'enquiry', need: '', summary: '' });
    expect((await guide('a penetration test')).body, 'simple words help when Claude names no page').toMatchObject({ ai: false, page: { path: '/tech-startups/cybersecurity-and-ai-security' } });
  });
  test('without Claude simple words find it, and it is not called AI', async () => {
    answer = () => Response.json({ error: 'unavailable' }, { status: 503 });
    for (const [text, path] of [['our machines keep stopping', '/digital-twins/physical-assets'], ['automate invoices', '/ai-transformation/put-ai-to-work'], ['we want to hire developers', '/tech-startups/remote-engineering-teams'], ['where do we start with AI', '/ai-transformation/ai-strategy'], ['our old system is slow, legacy code', '/ai-first-software/modernise'], ['our data must not leave the building', '/ai-transformation/private-and-sovereign-ai']]) {
      const r = await guide(text); expect(r.body.ai).toBe(false); expect(r.body.page?.path, text).toBe(path);
    }
    expect((await guide('pizza recipes')).body.page).toBeNull();
    expect((await guide('a')).status).toBe(400);
  });
});
