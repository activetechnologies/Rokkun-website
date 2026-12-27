/** Guides (/insights/guides): the calculator, sources, questions and enquiry form of the digital twin cost guide, then the other guides and the Guides page. */
import { expect, test, type Page } from '@playwright/test';
import { guides } from '../src/content/guides';
import { guide as aiCompany } from '../src/content/guides/ai-transformation-company-india';
import { guide as twinCompany } from '../src/content/guides/digital-twin-company-india';
import type { GuideContent } from '../src/content/guides/types';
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

test('the calculator works in rupees, US dollars, Australian dollars and euros', async ({ page }) => {
  await page.goto(PAGE);
  const big = page.locator('[data-o=big]'), saved = page.locator('[data-o=saved]');
  await expect(page.locator('.gd-cur label')).toHaveText(['INR', 'USD', 'AUD', 'EUR']);
  for (const [code, sign, build] of [['USD', 'US$', '26,900'], ['AUD', 'A$', '41,300'], ['EUR', '€', '25,100']] as const) {
    await page.locator('.gd-cur label', { hasText: code }).click();
    await expect(page.locator('#gd-build')).toHaveValue(build);
    await expect(page.locator('label[for=gd-build]')).toHaveText(`Project cost, ${sign}`);
    await expect(saved).toContainText(sign);
    await expect(big).toHaveText(example.big);
  }
  await expect(page.locator('#gd-hours')).toHaveValue('10');
  /* back to rupees: exactly the numbers of before */
  await page.locator('.gd-cur label', { hasText: 'INR' }).click();
  await expect(page.locator('#gd-build')).toHaveValue('25,00,000');
  await expect(saved).toHaveText(example.saved);
  /* an amount typed in dollars stays that amount, and the enquiry names the currency */
  await page.locator('.gd-cur label', { hasText: 'USD' }).click();
  await page.fill('#gd-build', 'US$ 30,000');
  await page.locator('.gd-cur label', { hasText: 'EUR' }).click();
  await page.locator('.gd-cur label', { hasText: 'USD' }).click();
  await expect(page.locator('#gd-build')).toHaveValue('30,000');
  await page.click('a[data-send-numbers]');
  await expect(page.locator('.gd-chip span')).toHaveAttribute('title', /project US\$30,000/);
});

test('the UK guide starts in pounds and offers the four other currencies', async ({ page }) => {
  await page.goto('/insights/guides/digital-twin-uk-manufacturers');
  await expect(page.locator('.gd-cur label')).toHaveText(['GBP', 'INR', 'USD', 'AUD', 'EUR']);
  await expect(page.locator('.gd-cur input:checked')).toHaveValue('GBP');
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
  const first = page.locator('.faq-i button').first();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.faq-a p').first()).toBeInViewport();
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

test('on phones the form at the end makes way for the drawer, which asks the same question and takes the numbers along', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PAGE);
  await expect(page.locator('#enquiry')).toHaveCount(0);
  await page.locator('#parts').scrollIntoViewIfNeeded();
  await expect(page.locator('#abD')).toHaveClass(/\bon\b/);
  await page.locator('#abD a.btn').click();
  await expect(page.locator('.ask-pop label[for=gdMsg]')).toHaveText(content.enquiry.question);
  await expect(page.locator('.gd-chip')).toBeHidden();
  await page.locator('.ask-pop .rk-pop-x').click();
  await page.locator('a[data-send-numbers]').click();
  await expect(page.locator('.ask-pop .gd-chip')).toBeVisible();
  const words = await page.locator('#gdEnq').getAttribute('data-words');
  expect(words).toContain(`Sent from the guide: ${content.hero.title}`);
  // a link to the form from elsewhere opens the drawer too
  await page.goto('/digital-twins/company-in-india#enquiry');
  await expect(page.locator('.ask-pop.on #gdMsg')).toBeVisible();
});

/* The guides built from blocks (src/content/guides) and the two overview service pages. */
const ALL: [string, GuideContent][] = [
  ...Object.entries(guides).map(([slug, c]): [string, GuideContent] => [`/insights/guides/${slug}`, c]),
  ['/digital-twins/company-in-india', twinCompany], ['/ai-transformation/company-in-india', aiCompany],
];
for (const [path, c] of ALL) {
  test(`${path}: sources exist, no outside links, its calculator or check works`, async ({ page }) => {
    await page.goto(path);
    for (const id of new Set(await page.locator('.gd-src a').evaluateAll((all) => all.map((a) => a.getAttribute('href')!)))) await expect(page.locator(id)).toHaveCount(1);
    expect(await page.locator('main a').evaluateAll((all) => all.filter((a) => (a as HTMLAnchorElement).host !== location.host).length)).toBe(0);
    const calc = c.blocks.find((b) => b.type === 'calc'), check = c.blocks.find((b) => b.type === 'check');
    if (calc) {
      const { id, value } = calc.fields[0]!;
      await page.fill(`#gd-${id}`, String(value * 2));
      await expect(page.locator('[data-o=big]')).not.toHaveText(calc.example.big);
      await page.fill(`#gd-${id}`, String(value));
      for (const k of ['big', 'saved', 'net', 'need'] as const) await expect(page.locator(`[data-o=${k}]`)).toHaveText(calc.example[k]);
      // a guide with a calculator and a check sends the numbers of the one whose button is pressed
      await page.click('#gdCalc a[data-send-numbers]');
      await expect(page.locator('.gd-chip span')).toHaveAttribute('title', new RegExp(calc.example.big));
    }
    if (check) {
      const boxes = page.locator('#gdCheck input'), n = check.items.length;
      await expect(page.locator('[data-o=count]')).toHaveText(`0 of ${n}`);
      await boxes.first().check();
      await expect(page.locator('[data-o=gaps] li').first()).toHaveText(check.items[1]!.gap);
      await page.click('#gdCheck a[data-send-numbers]');
      await expect(page.locator('.gd-chip span')).toHaveText(check.chip);
      await expect(page.locator('.gd-chip span')).toHaveAttribute('title', new RegExp(`1 of ${n}`));
      for (let i = 1; i < n; i++) await boxes.nth(i).check();
      await expect(page.locator('[data-o=title]')).toHaveText(check.levels.at(-1)!.title);
      await expect(page.locator('[data-o=gaps] li')).toHaveText([check.none]);
    }
  });
}

test('the Guides page leads to every guide, and stands under Insights in the menu', async ({ page }) => {
  await page.goto('/insights/guides');
  const paths = await page.locator('.gl-i h3 a').evaluateAll((all) => all.map((a) => a.getAttribute('href')!));
  expect(paths.sort()).toEqual([PAGE, ...Object.keys(guides).map((s) => `/insights/guides/${s}`)].sort());
  expect(await page.locator('header a[href="/insights/guides"]').count()).toBeGreaterThan(0);
});

test('the Guides page filters its guides, shows six at a time and keeps the choice in the address', async ({ page }) => {
  await page.goto('/insights/guides');
  const shown = page.locator('.gl-i:visible'), pages = page.locator('.st-pages li button');
  const total = Object.keys(guides).length + 1;
  await expect(shown).toHaveCount(6);
  await expect(pages).toHaveCount(Math.ceil(total / 6));
  // the shared count-up of figures must leave the page numbers alone once they are in view
  await page.locator('.st-pages').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await expect(pages).toHaveText([...Array(Math.ceil(total / 6)).keys()].map((n) => String(n + 1)));
  const seen = await shown.locator('h3').allTextContents();
  await expect(page.locator('.st-pages-r')).toHaveText(`Guides 1 to 6 of ${total}`);
  await expect(page.getByRole('button', { name: 'Previous' })).toBeDisabled();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('.st-pages-r')).toHaveText(`Guides 7 to ${Math.min(12, total)} of ${total}`);
  await expect(page).toHaveURL(/\?page=2$/);
  expect((await shown.locator('h3').allTextContents()).filter((t) => seen.includes(t))).toEqual([]);
  expect(await page.locator('.gl-now').evaluate((e) => e.getBoundingClientRect().top)).toBeGreaterThan(60);
  await expect(shown.first().locator('h3 a')).toBeFocused();
  // a filter starts on the first page again, and an option says how many guides it leaves
  await page.locator('[data-pick=topic] .gl-pick-b').click();
  const twins = page.locator('[data-pick=topic] [data-v=twins]'), n = Number(await twins.locator('small').textContent());
  await twins.click();
  await expect(page.locator('.gl-now p')).toHaveText(`${n} guides`);
  await expect(page).toHaveURL(/\?topic=twins$/);
  await page.reload();
  await expect(page.locator('.gl-now p')).toHaveText(`${n} guides`);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('.gl-now p')).toHaveText(`${total} guides`);
});

test('a calculator in rupees starts in the currency of the country, and a guide for one market keeps its own', async ({ page }) => {
  let currency = 'AED';
  await page.route('**/api/visit', (r) => r.fulfill({ json: { ask: false, currency } }));
  const chosen = () => page.locator('#gdCalc input[name=currency]:checked').getAttribute('value');
  await page.goto('/insights/guides/ai-agents-for-business');
  await expect.poll(chosen).toBe('AED');
  await expect(page.locator('#gdCalc [data-cur]').first()).toHaveText(/AED/);
  expect(await page.locator('#gdCalc .gd-cur label').allTextContents()).toEqual(['INR', 'USD', 'AED', 'EUR']);
  await page.locator('#gdCalc .gd-cur label', { hasText: 'INR' }).click(); // and back, to the numbers of the page
  expect(await page.locator('#gdCalc input[data-money]').first().inputValue()).toBe(await page.locator('#gdCalc input[data-money]').first().getAttribute('value'));
  currency = 'USD';
  await page.goto('/insights/guides/ai-consulting-australia');
  await page.waitForTimeout(400);
  expect(await chosen()).toBe('AUD');
});

test('the pictures of the guides show the sign of a currency, never its placeholder', async ({ page }) => {
  await page.goto('/insights/guides');
  await expect(page.locator('main .gp-calc').first()).toContainText('₹');
  expect(await page.locator('main').innerHTML()).not.toContain('{cur}');
});
