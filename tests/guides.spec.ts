/** Guides (/insights/guides): the calculator, sources, questions and enquiry form of the digital twin cost guide. */
import { expect, test, type Page } from '@playwright/test';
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

test('the guide has no link to another website', async ({ page }) => {
  await page.goto(PAGE);
  const out = await page.locator('main a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement)).filter((a) => a.host !== location.host).map((a) => a.href));
  expect(out).toEqual([]);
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

const api = async (page: Page, read: object | null, send = { status: 200, body: { sent: true } as object }) => {
  const seen: { read: string[]; sent: Record<string, string>[] } = { read: [], sent: [] };
  await page.route('**/api/enquiry/read', (r) => { seen.read.push(r.request().postDataJSON().message); return read ? r.fulfill({ json: read }) : r.fulfill({ status: 503, json: { error: 'unavailable' } }); });
  await page.route('**/api/enquiry', (r) => { seen.sent.push(r.request().postDataJSON()); return r.fulfill({ status: send.status, json: send.body }); });
  await page.goto(PAGE);
  return seen;
};
const TEXT = 'Our moulding press in Pune fails every few weeks.';

test('the enquiry carries the calculator numbers, the AI question and the name of the guide', async ({ page }) => {
  const seen = await api(page, { kind: 'enquiry', need: 'Digital twin', industry: 'Manufacturing', timing: '', summary: 'Your press fails every few weeks.', question: 'Is its controller connected?', answers: ['Yes', 'No'] });
  await page.fill('#gd-hours', '20');
  await page.click('a[data-send-numbers]');
  await expect(page.locator('.gd-chip')).toBeVisible();
  await page.fill('#gdMsg', TEXT);
  await page.click('#gdEnq form[data-step="1"] .btn');
  await expect(page.locator('[data-e=summary]')).toHaveText('Your press fails every few weeks.');
  expect(seen.read[0]).toContain('20 stopped hours a month');
  await page.getByRole('button', { name: 'Yes', exact: true }).click();
  await page.fill('#gdName', 'Asha Rao');
  await page.fill('#gdMail', 'asha@plant.example');
  await page.click('#gdEnq form[data-step="2"] .btn');
  await expect(page.locator('#gdEnq [data-step="3"]')).toContainText('Thank you, Asha. We have your enquiry.');
  expect(seen.sent[0]).toMatchObject({ name: 'Asha Rao', email: 'asha@plant.example', need: 'Digital twin', industry: 'Manufacturing', question: 'Is its controller connected?', answer: 'Yes' });
  expect(seen.sent[0].message).toContain(TEXT);
  expect(seen.sent[0].message).toContain('It pays back in 13 months');
  expect(seen.sent[0].message).toContain(`Sent from the guide: ${content.hero.title}`);
});

test('without the AI the visitor sees their own words and can still send; a failure is said', async ({ page }) => {
  const seen = await api(page, null, { status: 502, body: { error: 'unavailable' } });
  await page.click('#gdEnq form[data-step="1"] .btn');
  await expect(page.locator('#gdErr1')).not.toBeEmpty();
  await page.fill('#gdMsg', TEXT);
  await page.click('#gdEnq form[data-step="1"] .btn');
  await expect(page.locator('[data-e=summary]')).toHaveText(TEXT);
  await expect(page.locator('[data-e=ask]')).toBeHidden();
  await page.click('#gdEnq form[data-step="2"] .btn');
  await expect(page.locator('#gdErr2')).toHaveText('Enter your name.');
  expect(seen.sent).toHaveLength(0);
  await page.fill('#gdName', 'Asha');
  await page.fill('#gdMail', 'asha@plant.example');
  await page.click('#gdEnq form[data-step="2"] .btn');
  await expect(page.locator('#gdErr2')).toContainText('could not send');
  await expect(page.locator('#gdName')).toHaveValue('Asha');
  expect(seen.sent[0].need).toBe('Digital twin');
});

test('on phones the bar at the bottom leads to the form, and steps aside there', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PAGE);
  await page.locator('#parts').scrollIntoViewIfNeeded();
  await expect(page.locator('#abD')).toHaveClass(/\bon\b/);
  await page.locator('#abD a').click();
  await expect(page.locator('#gdMsg')).toBeInViewport();
  await expect(page.locator('#abD')).not.toHaveClass(/\bon\b/);
});
