/** Counting visits (docs/ANALYTICS.md): who is asked, that nothing from Google loads before a yes, and the question itself. Google is never reached: its script is replaced here. */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import worker, { type Env } from '../worker/index';
import { visits } from '../src/content/site/visits';

type Note = { id: string; visits: number; found: string; first: string; pages: string[]; since: string; at: string };
const note = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('rk-visit') ?? 'null') as (Note & { last: number; sent?: boolean; forget?: boolean }) | null);
const give = (page: Page) => page.evaluate(() => (window as unknown as { rkVisit(): Note | null }).rkVisit());

const GOOGLE = /googletagmanager\.com|google-analytics\.com/;

/** Opens a page as the live site would send it: with the number of the property. `ask` is the Worker's answer, null when it gives none. */
async function live(page: Page, ask: boolean | null, path = '/privacy') {
  const google: string[] = [];
  await page.route(GOOGLE, (r) => { google.push(r.request().url()); return r.fulfill({ contentType: 'text/javascript', body: '' }); });
  await page.route('**/api/visit', (r) => (ask === null ? r.fulfill({ status: 503, body: '' }) : r.fulfill({ json: { ask } })));
  await page.route((u) => u.pathname === path, async (r) => {
    const res = await r.fetch();
    return r.fulfill({ response: res, body: (await res.text()).replace('id="ck-js"', `id="ck-js" data-id="${visits.measurementId}"`) });
  });
  await page.goto(path);
  return google;
}
const card = (page: Page) => page.locator('.ckq');

test('asked first: nothing from Google before Accept, then it counts, also on the next page', async ({ page }) => {
  const google = await live(page, true);
  await expect(card(page)).toBeVisible();
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(3000);
  expect(google).toEqual([]);
  await card(page).getByRole('button', { name: visits.yes }).click();
  await expect(card(page)).toHaveCount(0);
  await expect.poll(() => google.length).toBe(1);
  expect(google[0]).toContain(visits.measurementId);
  await page.reload();
  await expect.poll(() => google.length).toBe(2);
  await expect(card(page)).toHaveCount(0);
});

test('Decline: not counted and not asked again', async ({ page }) => {
  const google = await live(page, true);
  await card(page).getByRole('button', { name: visits.no }).click();
  await page.reload();
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(3000);
  expect(google).toEqual([]);
  await expect(card(page)).toHaveCount(0);
});

test('elsewhere it counts by itself, once, without advertising, and Cookie settings stops it', async ({ page, context, baseURL }) => {
  const google = await live(page, false);
  await expect.poll(() => google.length, { timeout: 8000 }).toBe(1);
  await expect(card(page)).toHaveCount(0);
  const sent = await page.evaluate(() => (window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer.map((a) => Array.from(a)));
  expect(sent[0]).toEqual(['consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }]);
  expect(sent[1]).toMatchObject(['set', { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000 }]);
  expect(sent[3]).toEqual(['config', visits.measurementId]);
  await context.addCookies([{ name: '_ga', value: 'x', url: baseURL! }, { name: '_ga_T7LW13DEK3', value: 'x', url: baseURL! }]);
  const open = page.locator('footer').getByRole('button', { name: visits.settings });
  await open.click();
  await expect(card(page)).toBeFocused();
  await card(page).getByRole('button', { name: visits.no }).click();
  await expect(open).toBeFocused();
  expect((await context.cookies()).filter((c) => c.name.startsWith('_ga'))).toEqual([]);
  expect(await page.evaluate((id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`], visits.measurementId)).toBe(true);
});

test('no answer from the Worker, or a browser that says no: no counting and no question', async ({ page, browser, baseURL }) => {
  const none = await live(page, null);
  const other = await (await browser.newContext({ baseURL })).newPage();
  await other.addInitScript(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }));
  const gpc = await live(other, false);
  await page.waitForTimeout(3500);
  expect([...none, ...gpc]).toEqual([]);
  await expect(card(page)).toHaveCount(0);
  await expect(card(other)).toHaveCount(0);
});

test('staging never counts and only shows the question when its address asks for it', async ({ page }) => {
  const calls: string[] = [];
  page.on('request', (r) => { if (GOOGLE.test(r.url()) || r.url().includes('/api/visit')) calls.push(r.url()); });
  await page.goto('/privacy');
  await page.waitForTimeout(3000);
  await expect(card(page)).toHaveCount(0);
  await page.goto('/privacy?cookies=ask');
  await card(page).getByRole('button', { name: visits.yes }).click();
  await page.waitForTimeout(3000);
  expect(calls).toEqual([]);
});

for (const colorScheme of ['light', 'dark'] as const) {
  for (const [width, height] of [[1440, 900], [820, 1180], [390, 660], [320, 568]] as const) {
    test(`the question fits and is readable: ${colorScheme}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/?cookies=ask');
      await expect(card(page)).toBeInViewport({ ratio: 1 });
      const [a, b] = await card(page).locator('.ck-b button').evaluateAll((l) => l.map((e) => { const s = getComputedStyle(e); return [e.getBoundingClientRect().width, e.getBoundingClientRect().height, s.color, s.backgroundColor, s.font].join(); }));
      expect(a).toBe(b); // neither answer is favoured
      expect((await new AxeBuilder({ page }).include('.ckq').analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await card(page).getByRole('button', { name: visits.choose }).click();
      await expect(card(page)).toBeInViewport({ ratio: 1 });
      expect((await new AxeBuilder({ page }).include('.ckq').analyze()).violations).toEqual([]);
    });
  }
}

test('the visit note: nothing before a yes, then pages, source and visits, given to a form on Send', async ({ page }) => {
  await live(page, true, '/privacy');
  await expect(card(page)).toBeVisible();
  expect([await note(page), await give(page)]).toEqual([null, null]);
  await card(page).getByRole('button', { name: visits.yes }).click();
  expect((await note(page))?.pages).toEqual([]); // opened, not yet read
  await expect.poll(async () => (await note(page))?.pages, { timeout: 9000 }).toEqual(['/privacy']);
  await page.evaluate(() => { const n = JSON.parse(localStorage.getItem('rk-visit')!); n.last -= 31 * 60e3; localStorage.setItem('rk-visit', JSON.stringify(n)); });
  await live(page, true, '/terms');
  await expect.poll(async () => (await note(page))?.visits).toBe(2);
  expect(await give(page)).toMatchObject({ id: expect.stringMatching(/^[0-9a-f]{32}$/), visits: 2, first: '/privacy', pages: ['/privacy', '/terms'] });
});

test('Choose: each purpose alone, both boxes empty first, and the note without Google', async ({ page }) => {
  const google = await live(page, true);
  await card(page).getByRole('button', { name: visits.choose }).click();
  const boxes = card(page).getByRole('checkbox');
  await expect(boxes).toHaveCount(2);
  for (const b of await boxes.all()) await expect(b).not.toBeChecked();
  await card(page).getByLabel(visits.choices.note).check();
  await card(page).getByRole('button', { name: visits.save }).click();
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(3000);
  expect(google).toEqual([]);
  expect(await note(page)).toMatchObject({ first: '/privacy', visits: 1 });
});

test('a yes to Google alone, also one given before there was a note, starts no note', async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem('rk-visits')) localStorage.setItem('rk-visits', JSON.stringify({ ok: true, at: Date.now() })); });
  const google = await live(page, true);
  await expect.poll(() => google.length, { timeout: 8000 }).toBe(1);
  expect(await note(page)).toBeNull();
});

test('a yes from before return visits were asked for keeps the note, without a number, and tells nobody', async ({ page }) => {
  const posts: string[] = [];
  page.on('request', (r) => { if (r.method() === 'POST') posts.push(r.url()); });
  await page.addInitScript(() => {
    if (localStorage.getItem('rk-visits')) return;
    localStorage.setItem('rk-visits', JSON.stringify({ ok: false, note: true, at: Date.now() - 864e5 }));
    localStorage.setItem('rk-visit', JSON.stringify({ since: Date.now() - 864e5, last: Date.now() - 864e5, visits: 1, found: 'linkedin.com', first: '/', before: [], pages: ['/'] }));
  });
  await live(page, true);
  await expect.poll(async () => (await note(page))?.pages.length, { timeout: 9000 }).toBe(1);
  const given = await give(page);
  expect(given).toMatchObject({ visits: 2, found: 'linkedin.com', pages: ['/', '/privacy'] });
  expect(given!.id).toBeUndefined();
  await page.goto('/terms');
  await page.waitForTimeout(500);
  expect(posts).toEqual([]);
  // asked again under "Cookie settings", a yes covers it
  await live(page, true);
  await page.locator('footer').getByRole('button', { name: visits.settings }).click();
  await card(page).getByRole('button', { name: visits.yes }).click();
  await expect.poll(async () => (await note(page))?.id).toMatch(/^[0-9a-f]{32}$/);
});

test('later visits are told only after an enquiry, by campaign and page, and Decline has them forgotten', async ({ page }) => {
  const told: Record<string, unknown>[] = [];
  let known = true;
  await live(page, false, '/privacy');
  await page.route('**/api/visit', (r) => { if (r.request().method() === 'GET') return r.fulfill({ json: { ask: false } }); told.push(r.request().postDataJSON()); return r.fulfill({ json: { known } }); });
  // The first page makes its own note after a few seconds: wait for it, so it cannot come after the removal.
  await expect.poll(async () => (await note(page))?.pages.length, { timeout: 9000 }).toBe(1);
  await page.evaluate(() => localStorage.removeItem('rk-visit'));
  await page.goto('/privacy?utm_source=news&utm_campaign=twins&secret=1');
  const hide = () => page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); });
  await expect.poll(async () => (await note(page))?.pages.length, { timeout: 9000 }).toBe(1);
  await hide();
  await page.waitForTimeout(300);
  expect(told).toEqual([]);
  const sent = await give(page);
  expect(sent).toMatchObject({ found: 'news, twins' });
  await live(page, false, '/terms');
  await page.route('**/api/visit', (r) => { if (r.request().method() === 'GET') return r.fulfill({ json: { ask: false } }); told.push(r.request().postDataJSON()); return r.fulfill({ json: { known } }); });
  await expect.poll(async () => (await note(page))?.pages.length, { timeout: 9000 }).toBe(2);
  await hide();
  await expect.poll(() => told.length).toBe(1);
  expect(told[0]).toEqual({ id: sent!.id, at: sent!.at, pages: ['/privacy', '/terms'] });
  known = false;
  await page.locator('footer').getByRole('button', { name: visits.settings }).click();
  await card(page).getByRole('button', { name: visits.no }).click();
  await expect.poll(() => told.at(-1)).toEqual({ id: sent!.id, forget: true });
  await expect.poll(() => note(page)).toBeNull();
});

test('the Worker passes on a checked visit note, and nothing without a proper one', async () => {
  const calls: { path: string; body: Record<string, unknown> }[] = [], old = globalThis.fetch;
  globalThis.fetch = (async (u: string | URL | Request, i?: RequestInit) => {
    if (String(u).includes('dns-query')) return Response.json({ Status: 0, Answer: [{ type: 15, data: '10 mx.example.com' }] });
    calls.push({ path: new URL(String(u)).pathname, body: JSON.parse(String(i?.body)) });
    return Response.json({ sent: true, known: true });
  }) as typeof fetch;
  try {
    const post = async (path: string, body: unknown) => {
      const text = JSON.stringify(body);
      return worker.fetch(new Request(`https://rokkun.io${path}`, { method: 'POST', headers: { Origin: 'https://rokkun.io', 'Content-Type': 'application/json', 'Content-Length': String(text.length) }, body: text }), { DESKMATE_URL: 'https://d.test', DESKMATE_KEY: 'k' } as Env);
    };
    const id = 'ab12'.repeat(8), at = '2026-12-25T10:00:00.000Z', who = { name: 'Priya', email: 'priya@example.com', message: 'We need help with data' };
    await post('/api/enquiry', { ...who, visit: { id, at, since: at, visits: 'many', found: 'a\nb', first: '/', pages: ['/contact/', '/made-up', '<b>', 7] } });
    expect(calls[0].body.visit).toEqual({ id, at, since: at, visits: 1, found: 'a b', first: { path: '/', title: 'Home' }, pages: [{ path: '/contact', title: 'Contact us' }] });
    await post('/api/enquiry', { ...who, visit: { id: 'x', at, since: at, visits: 1, pages: ['/'] } });
    expect(calls[1].body.visit).toMatchObject({ visits: 1, pages: [{ path: '/', title: 'Home' }] });
    expect(calls[1].body.visit).not.toHaveProperty('id');
    expect(await (await post('/api/visit', { id, at, pages: ['/', '/nope'] })).json()).toEqual({ known: true });
    expect(calls[2]).toEqual({ path: '/api/website/visit', body: { id, at, pages: [{ path: '/', title: 'Home' }] } });
    expect((await post('/api/visit', { id: 'x' })).status).toBe(400);
    expect(calls.length).toBe(3);
  } finally { globalThis.fetch = old; }
});

test('the Worker asks in the EU, the UK and Switzerland and where the country is unknown', async () => {
  const ask = async (country?: string) => {
    const r = new Request('https://rokkun.io/api/visit');
    Object.defineProperty(r, 'cf', { value: { country } });
    return ((await (await worker.fetch(r, {} as Env)).json()) as { ask: boolean }).ask;
  };
  for (const c of ['DE', 'FR', 'IE', 'NO', 'GB', 'CH', 'XX', 'T1', undefined]) expect(await ask(c), String(c)).toBe(true);
  for (const c of ['IN', 'US', 'AE', 'SG', 'AU']) expect(await ask(c), c).toBe(false);
});

test('the question and the page leave each other alone: pages have small ticks of their own', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await live(page, true, '/tech-startups/ai-engineering');
  await expect(card(page).getByRole('button', { name: visits.no })).toBeInViewport({ ratio: 1 });
  expect(await page.locator('main .ck').evaluateAll((all) => all.filter((e) => getComputedStyle(e).position === 'fixed').length)).toBe(0);
  await card(page).getByRole('button', { name: visits.no }).click();
  await expect(card(page)).toHaveCount(0);
});
