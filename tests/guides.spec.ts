/* Guides (/insights/guides): the payback calculator of the digital twin cost guide, and its links to the sources. */
import { expect, test } from '@playwright/test';
import { content } from '../src/content/pages/guide-digital-twin-cost';

const PAGE = '/insights/guides/digital-twin-cost';
const { example, result } = content.payback;

test('the example in the page is what the script works out', async ({ page }) => {
  await page.goto(PAGE);
  await page.fill('#gd-hours', '11');
  await expect(page.locator('[data-o=big]')).not.toHaveText(example.big);
  await page.fill('#gd-hours', '10');
  for (const k of ['big', 'saved', 'net', 'need'] as const) await expect(page.locator(`[data-o=${k}]`)).toHaveText(example[k]);
});

test('the calculator says when a twin does not pay back, and when a field is empty', async ({ page }) => {
  await page.goto(PAGE);
  await page.fill('#gd-hours', '1');
  await expect(page.locator('[data-o=big]')).toHaveText(result.never);
  await expect(page.locator('[data-o=why]')).toBeVisible();
  await expect(page.locator('[data-o=need]')).toHaveText(result.needOver);
  await page.fill('#gd-hours', '');
  await expect(page.locator('[data-o=big]')).toHaveText(result.empty);
  await expect(page.locator('#gd-hours')).toHaveAttribute('aria-invalid', 'true');
  await page.fill('#gd-hours', '10');
  await expect(page.locator('[data-o=big]')).toHaveText(example.big);
  await expect(page.locator('#gd-hours')).not.toHaveAttribute('aria-invalid', /.*/);
});

test('every source number leads to its source', async ({ page }) => {
  await page.goto(PAGE);
  const ids = await page.locator('.gd-src a').evaluateAll((all) => all.map((a) => a.getAttribute('href')!));
  expect(new Set(ids).size).toBe(content.sources.items.length);
  for (const id of new Set(ids)) await expect(page.locator(id)).toHaveCount(1);
});

test('a question opens and closes', async ({ page }) => {
  await page.goto(PAGE);
  const first = page.locator('.fq-b').first();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.fq-a p').first()).toBeInViewport();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'false');
});
