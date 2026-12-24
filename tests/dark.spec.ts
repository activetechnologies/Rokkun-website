/**
 * Dark theme (docs/STYLE.md, "Dark theme"): who gets it, the switch, the visitor's own choice, and readable text on every page that has it.
 * Pages without `dark` in their plan stay light on every device.
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages, widths } from './pages';

/** Every page that has the dark theme. Add a page here when its plan gets `dark`. */
const DARK = ['/'];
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

    for (const path of DARK) {
      test(`${path} follows a device set to dark, readable and without sideways scroll`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', (e) => errors.push(e.message));
        await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
        await open(page, path);
        expect(await isDark(page)).toBe(true);
        expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(11, 17, 32)');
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

test('pages without a dark theme stay light on a device set to dark', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const p of pages.filter((x) => !DARK.includes(x.path))) {
    await page.goto(p.path, { waitUntil: 'domcontentloaded' });
    expect(await isDark(page), p.path).toBe(false);
    expect(await page.locator('#rk-hd .tg').count(), p.path).toBe(0);
    // without "only", Safari's Adaptive Dark Mode may darken the page by itself
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), p.path).toContain('only');
  }
});
