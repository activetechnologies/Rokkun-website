/** Legal pages: both use the same layout, the contents list works, and no draft label shows. */
import { test, expect } from '@playwright/test';

for (const path of ['/privacy', '/terms']) {
  test(`${path}: contents list marks the section being read`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const links = page.locator('.lg-nav a');
    expect(await links.count()).toBe(await page.locator('.lg-sec').count());
    await links.nth(3).click();
    await expect(links.nth(3)).toHaveAttribute('aria-current', 'location');
    await expect(page.locator('.lg-nav [aria-current]')).toHaveCount(1);
    await expect(page.locator('.lg-meta')).not.toContainText(/draft|review/i);
  });

  test(`${path}: contents fold on a phone, and no email address is shown in the text`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await expect(page.locator('.lg-nav')).toBeHidden();
    const fold = page.locator('.lg-fold');
    await fold.locator('summary').click();
    await fold.locator('a').nth(2).click();
    await expect(fold).not.toHaveAttribute('open');
    await expect(page.locator('.lg-sec').nth(2)).toBeInViewport();
    expect(await page.locator('main').innerText()).not.toMatch(/\S@\S/);
  });
}

test('/privacy: says how long applications are kept and where CVs are stored', async ({ page }) => {
  await page.goto('/privacy');
  const main = page.locator('main');
  await expect(main).toContainText('If we have not decided, up to 12 months after you applied.');
  await expect(main).toContainText('stores CVs and our encrypted backups');
  await expect(main).toContainText('our internal customer and hiring systems');
  await expect(main).toContainText('your application includes the fit it showed for that role');
});
