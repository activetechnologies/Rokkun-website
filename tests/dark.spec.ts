/**
 * Dark theme (docs/STYLE.md, "Dark theme"): who gets it, the switch, the visitor's own choice, and readable text on every page.
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages, widths } from './pages';

const isDark = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme === 'dark');
const toggle = (page: Page) => page.locator('#rk-hd .tg');

/** Opens the page and scrolls through it once, so everything that draws itself on scroll is there. */
async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((r) => { setTimeout(r, 60); }); } scrollTo(0, 0); });
}
const contrast = async (page: Page) => (await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()).violations.flatMap((v) => v.nodes.map((n) => `${n.target.join(' ')}: ${n.any[0]?.message ?? ''}`));

for (const w of widths) {
  test.describe(w.name, () => {
    test.use({ viewport: { width: w.width, height: w.height } });

    for (const { path } of pages) {
      test(`${path} follows a device set to dark, readable and without sideways scroll`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', (e) => errors.push(e.message));
        await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
        await open(page, path);
        expect(await isDark(page)).toBe(true);
        // at its end the page takes the footer's colour (footer.spec.ts); everywhere else it is the plain dark one
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
        await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 17, 32)');
        expect(await contrast(page)).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
        expect(errors).toEqual([]);
      });

      test(`${path}: the switch changes the theme and the choice is kept`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
        await page.goto(path, { waitUntil: 'networkidle' });
        expect(await isDark(page)).toBe(false);
        await expect(toggle(page)).toHaveAccessibleName('Switch to the dark theme');
        await toggle(page).click();
        await expect.poll(() => isDark(page)).toBe(true);
        await expect(toggle(page)).toHaveAccessibleName('Switch to the light theme');
        await page.reload({ waitUntil: 'networkidle' });
        expect(await isDark(page)).toBe(true);
        await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
        await toggle(page).click();
        await page.reload({ waitUntil: 'networkidle' });
        expect(await isDark(page)).toBe(false);
      });
    }
  });
}

test('the menu is readable in the dark theme', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const items = page.locator('#rk-hd .tr');
  for (let i = 0; i < await items.count(); i += 1) {
    await items.nth(i).hover();
    await page.waitForTimeout(700);
    const r = await new AxeBuilder({ page }).include('#rk-hd').withRules(['color-contrast']).analyze();
    expect(r.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([]);
  }
});

test('the drawer behind a What we build box is dark too, also after the switch', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/tech-startups/ai-engineering', { waitUntil: 'networkidle' });
  const box = page.locator('#rk-bento .t.sel');
  await box.scrollIntoViewIfNeeded();
  await box.locator('.t-tx .pm').click();
  const drawer = page.locator('.sheet .t.open');
  await expect(drawer).toBeVisible();
  const light = () => drawer.evaluate((e) => (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) ?? []).slice(0, 3).reduce((a, v) => a + Number(v), 0) / 3);
  expect(await light()).toBeLessThan(80);
  await page.evaluate(() => (document.querySelector('#rk-hd')!.shadowRoot!.querySelector('.tg') as HTMLElement).click());
  await expect.poll(light).toBeGreaterThan(240);
});

test('a page the browser had kept takes the theme chosen since then, and so does another open tab', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/privacy', { waitUntil: 'networkidle' });
  // Safari and Chrome bring a kept page back as it was and only say so (pageshow)
  const back = () => page.evaluate(() => { dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
  await page.evaluate(() => { localStorage.setItem('rk-theme', 'dark'); });
  await back();
  await expect.poll(() => isDark(page)).toBe(true);
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(11, 17, 32)');
  const other = await context.newPage();
  await other.goto('/terms', { waitUntil: 'networkidle' });
  await toggle(other).click();
  await expect.poll(() => isDark(page)).toBe(false);
});

test('switching back to what the device says ends the choice: the site follows the device again', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/privacy', { waitUntil: 'networkidle' });
  await toggle(page).click();
  await expect.poll(() => isDark(page)).toBe(true);
  await toggle(page).click();
  await expect.poll(() => isDark(page)).toBe(false);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await expect.poll(() => isDark(page)).toBe(true);
  await page.reload({ waitUntil: 'networkidle' });
  expect(await isDark(page)).toBe(true);
});
