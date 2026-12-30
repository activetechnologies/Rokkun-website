/** One kind of button on the whole site (docs/STYLE.md, "Components", Button): also the one that opens the next step, story or box. */
import { expect, test } from '@playwright/test';

const BLUE = 'linear-gradient(112deg, rgb(29, 76, 208), rgb(53, 101, 242))';
const PLACES: [path: string, button: string, width: number][] = [
  ['/', '.mwx', 390],
  ['/ai-transformation/ai-strategy', '.pk-nx', 390],
  ['/ai-transformation/ai-strategy', '.phz-x', 1440],
  ['/ai-transformation/prepare-your-data-and-systems', '.pk-nx', 820],
  ['/tech-startups/cybersecurity-and-ai-security', '.rkh-nx', 390],
  ['/ai-first-software/build', '.rkh-nx', 820],
  ['/ai-first-software/build', '.rkc-nx', 820],
  ['/tech-startups/product-and-software-engineering', '.pwm-nx', 390],
  ['/tech-startups/ai-engineering', '.nxb', 390],
  ['/careers', '.cr-hp-p.on .st-nx', 390],
];

for (const [path, button, width] of PLACES) {
  test(`${path} at ${width}px: ${button} is the site's one button`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    const next = page.locator(button).filter({ visible: true }).first();
    await expect(next).toContainText(/^\s*Next: \S/);
    const look = await next.evaluate((e) => {
      const square = e.querySelector('i')!, s = getComputedStyle(square), box = e.getBoundingClientRect(), at = square.getBoundingClientRect();
      return { fill: getComputedStyle(e).backgroundImage, words: getComputedStyle(e.querySelector('span')!).color, square: s.backgroundColor, size: [at.width, at.height].map(Math.round), right: Math.round(box.right - at.right), height: Math.round(box.height), svg: !!square.querySelector('svg') };
    });
    expect(look).toEqual({ fill: BLUE, words: 'rgb(255, 255, 255)', square: 'rgb(255, 255, 255)', size: [36, 36], right: 6, height: 48, svg: true });
  });
}

test('How it runs: no greyed out back arrow on the first step, and the button never changes its height', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tech-startups/cybersecurity-and-ai-security');
  const card = page.locator('.rkh-c'), back = card.locator('.rkh-bk'), next = card.locator('.rkh-nx');
  const tall = await card.evaluate((e) => (e as HTMLElement).offsetHeight);
  await expect(back).toBeHidden();
  await next.click();
  await expect(back).toBeVisible();
  expect(await card.evaluate((e) => (e as HTMLElement).offsetHeight)).toBe(tall);
  await back.click();
  await expect(back).toBeHidden();
  await expect(next).toBeFocused();
});

test('the blue ring is for the keyboard: a click and the keys for a screenshot never show it, Tab and the arrows do', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/ai-transformation/ai-strategy');
  const tabs = page.locator('#method [role=tab]'), ring = () => page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  await tabs.first().click();
  await page.keyboard.press('Meta+Shift+4');
  expect(await ring()).toBe('none');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  expect(await ring()).toBe('solid');
  await tabs.first().click();
  await page.keyboard.press('Tab');
  expect(await ring()).toBe('solid');
});
