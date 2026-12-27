/**
 * Cybersecurity and AI security: two partners in one section, the technologies behind one link, and 44px of room for a finger.
 * Every enquiry form: what was typed survives a reload and is forgotten once it is sent. No test sends anything: the server is answered here.
 */
import { expect, test, type Page } from '@playwright/test';

const PAGE = '/tech-startups/cybersecurity-and-ai-security';
/** Pages with their technologies behind a link (components/shared/ToolStack.tsx). */
const STACKS = [PAGE, ...['product-and-software-engineering', 'ai-engineering', 'data-engineering', 'devops-and-cloud-engineering'].map((x) => `/tech-startups/${x}`)];
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };

test('the two partners: one is open, its sample stands beside it, and choosing moves nothing below', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(PAGE);
  const tall = () => page.locator('#partners').evaluate((x) => x.getBoundingClientRect().height);
  const before = await tall();
  await expect(page.locator('#partners .pf-s.on #tw')).toBeVisible();
  await page.locator('#trust button').click();
  await expect(page.locator('#trust button')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#exposure button')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#partners .pf-s.on #tm')).toBeVisible();
  await expect.poll(async () => Math.abs((await tall()) - before)).toBeLessThan(2);
});

test('a link to a partner opens that partner', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${PAGE}#trust`);
  await expect(page.locator('#trust')).toHaveClass(/on/);
});

for (const [name, size] of [['a computer', { viewport: { width: 1440, height: 900 } }], ['a phone', phone]] as const) {
  test.describe(name, () => {
    test.use(size);
    for (const path of STACKS) test(`${path}: the technologies open and close behind their link`, async ({ page }) => {
      await page.goto(path);
      const link = page.locator('[data-stack]:visible');
      await link.click();
      await expect(page.locator('#stack')).toHaveClass(/\bon\b/);
      await expect(page.locator('#stack h4').first()).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#stack')).not.toHaveClass(/\bon\b/);
      await expect(link).toBeFocused();
    });
  });
}

test('an enquiry keeps what was typed until it is sent', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.route('**/api/enquiry/read', (r) => r.fulfill({ json: { summary: '', question: '', answers: [] } }));
  await page.route('**/api/enquiry', (r) => r.fulfill({ json: { sent: true } }));
  const kept = (p: Page) => p.evaluate(() => sessionStorage.getItem('rk-ask'));
  await page.goto(PAGE);
  await page.locator('#gdMsg').fill('A bank sent us a security questionnaire.');
  await page.reload();
  await expect(page.locator('#gdMsg')).toHaveValue('A bank sent us a security questionnaire.');
  await page.locator('form[data-step="1"] .btn').click();
  await page.locator('#gdName').fill('Asha Rao');
  await page.locator('#gdMail').fill('asha@example.com');
  await page.locator('form[data-step="2"] .btn').click();
  await expect(page.locator('.gd-next a:visible')).toBeVisible();
  expect(await kept(page)).toBeNull();
});

test.describe('fingers', () => {
  test.use(phone);
  test('every link and button of the page answers on 44px of height', async ({ page }) => {
    await page.goto(PAGE);
    await page.waitForLoadState('load');
    const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main a[href],main button,main summary')].filter((e) => e.checkVisibility({ visibilityProperty: true } as CheckVisibilityOptions)).flatMap((e) => {
      const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after');
      const room = a.position === 'absolute' && a.content !== 'none' ? parseFloat(a.height) : 0;
      return r.width < 3 || Math.max(r.height, room) >= 43.5 ? [] : [`${Math.round(r.height)}px ${e.className} ${e.innerText.trim().slice(0, 30)}`];
    }));
    expect(small).toEqual([]);
  });
});
