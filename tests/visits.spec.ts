/** Counting visits (docs/ANALYTICS.md): who is asked, that nothing from Google loads before a yes, and the question itself. Google is never reached: its script is replaced here. */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import worker, { type Env } from '../worker/index';
import { visits } from '../src/content/site/visits';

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
      const [a, b] = await card(page).getByRole('button').evaluateAll((l) => l.map((e) => { const s = getComputedStyle(e); return [e.getBoundingClientRect().width, e.getBoundingClientRect().height, s.color, s.backgroundColor, s.font].join(); }));
      expect(a).toBe(b); // neither answer is favoured
      expect((await new AxeBuilder({ page }).include('.ckq').analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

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
