/** White papers: the pop-up for each paper, its form, and the paper linked from other pages. */
import { expect, test } from '@playwright/test';
import { papers } from '../src/content/pages/white-papers';
import { routes } from '../src/config/routes';

const PAGE = '/insights/white-papers';

for (const [name, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]] as const) {
  test(`a cover opens its paper, and Escape goes back to the cover, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(PAGE);
    const cover = page.locator('.wp-wall a').nth(2);
    const id = (await cover.getAttribute('href'))!.slice(1);
    await cover.click();
    await expect(page.locator(`#${id}`)).toHaveClass(/\bon\b/);
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await page.keyboard.press('Escape');
    await expect(page.locator('.wp-d.on')).toHaveCount(0);
    await expect(cover).toBeFocused();
    expect(new URL(page.url()).hash).toBe('');
  });

  test(`pages show the paper that names them, and the link opens it, on ${name}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    for (const p of papers) {
      for (const at of p.pages) {
        await page.goto(routes.find((r) => r.id === at)!.path);
        await expect(page.locator('a.rk-pl:visible')).toHaveAttribute('href', `${PAGE}#${p.id}`);
      }
      await page.goto(`${PAGE}#${p.id}`);
      await expect(page.locator('.wp-d.on')).toHaveAttribute('id', p.id);
      await page.goto('about:blank');
    }
  });
}

test('the form takes work email addresses only', async ({ page }) => {
  await page.goto(`${PAGE}#cost-per-outcome`);
  const form = page.locator('.wp-d.on form');
  await form.locator('[type=email]').fill('someone@gmail.com');
  await form.locator('button').click();
  await expect(form.locator('.wp-msg')).toContainText('work email');
  await expect(form.locator('[type=email]')).toHaveAttribute('aria-invalid', 'true');
});
