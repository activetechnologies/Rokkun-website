/** Careers: the job panel and the application, which goes through the site's own enquiry endpoint. */
import { test, expect, type Page } from '@playwright/test';

const answer = async (page: Page, status: number, body: object) => {
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/enquiry', (r) => { sent.push(r.request().postDataJSON()); return r.fulfill({ status, json: body }); });
  return sent;
};
const cv = { name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 sample') };

test('a role opens, and an application with a CV is sent', async ({ page }) => {
  const sent = await answer(page, 200, { sent: true });
  await page.goto('/careers');
  await page.locator('#crGrid .cr-cb').first().click();
  const role = await page.locator('#crDwT').innerText();
  await page.click('#crDwF .btn');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toHaveText('Please add your name.');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toContainText('add your CV');
  await page.setInputFiles('#crCvFile', { ...cv, name: 'cv.zip' });
  await expect(page.locator('#crDwF .cr-err')).toContainText('PDF, Word or text');
  await page.setInputFiles('#crCvFile', cv);
  await expect(page.locator('.cr-cv')).toContainText('cv.pdf');
  expect(sent).toHaveLength(0);
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Thank you, Priya.');
  expect(sent[0]).toMatchObject({ name: 'Priya Rao', email: 'priya@example.com', need: 'Job application', file: { name: 'cv.pdf' }, website: '' });
  expect(sent[0]!.message).toContain(`Job application: ${role}`);
});

test('a failed application says so and keeps what was typed', async ({ page }) => {
  await answer(page, 502, { error: 'unavailable' });
  await page.goto('/careers');
  await page.click('[data-apply]');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.fill('#crF_note', 'I would like to build agents that people trust.');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toContainText('didn’t go through');
  await expect(page.locator('#crF_note')).toHaveValue(/agents/);
});

test('on staging without a key the panel says that nothing was sent', async ({ page }) => {
  await answer(page, 200, { sent: false, preview: true });
  await page.goto('/careers');
  await page.click('[data-apply]');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.setInputFiles('#crCvFile', cv);
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Preview only: nothing was sent.');
});

test('the job panel is a pop-up on desktop and a drawer from the bottom on phones', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/careers');
  await page.locator('#crGrid .cr-cb').first().click();
  const panel = page.locator('#crDw .rk-pop-p');
  await expect(page.locator('#crDw')).toHaveClass(/\bon\b/);
  await page.waitForTimeout(600);
  const d = (await panel.boundingBox())!;
  expect(d.x).toBeGreaterThan(100);
  expect(d.y).toBeGreaterThan(0);
  expect(d.y + d.height).toBeLessThan(900);
  await page.keyboard.press('Escape');
  await expect(page.locator('#crDw')).not.toHaveClass(/\bon\b/);

  await page.goto('about:blank'); // crossing 981px on the page itself reloads it for the other layout
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/careers');
  await page.click('[data-apply]');
  await page.waitForTimeout(600);
  const m = (await panel.boundingBox())!;
  expect(m.x).toBe(0);
  expect(m.width).toBe(390);
  expect(Math.round(m.y + m.height)).toBe(844);
  expect(m.y).toBeGreaterThanOrEqual(40);
  await page.click('#crX');
  await expect(page.locator('#crDw')).not.toHaveClass(/\bon\b/);
});
