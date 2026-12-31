/** White papers: the pop-up for each paper, its form, and the paper linked from other pages. */
import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { papers } from '../src/content/pages/white-papers';
import { routes } from '../src/config/routes';
import { realCompany, realName } from '../src/lib/real-company';
import worker, { type Env } from '../worker/index';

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
        await expect(page.locator('a:is(.rk-pl,.stp):visible')).toHaveAttribute('href', `${PAGE}#${p.id}`);
      }
      await page.goto(`${PAGE}#${p.id}`);
      await expect(page.locator('.wp-d.on')).toHaveAttribute('id', p.id);
      await page.goto('about:blank');
    }
  });
}

test('every paper is sent as the full version, and the form says so', async ({ page }) => {
  for (const p of papers) expect(p.file, p.id).toMatch(/_Full\.pdf$/);
  await page.goto(PAGE);
  const labels = await page.locator('.wp-d form .btn-lb').allTextContents();
  expect(labels).toEqual(papers.map(() => 'Email me the full paper'));
});

test('every paper has the picture for its email', () => {
  for (const p of papers) expect(existsSync(`public/images/pages/white-papers/${p.id}.jpg`), `make it with tools/images/paper-email.ts: ${p.id}`).toBe(true);
});

test('name, company and email are all required, each asked for in its own field', async ({ page }) => {
  await page.goto(`${PAGE}#cost-per-outcome`);
  const form = page.locator('.wp-d.on form'), said = form.locator('.wp-msg');
  for (const [field, text, value] of [['name', 'your own name', 'Priya Iyer'], ['company', 'company you work for', 'Acme'], ['email', 'email address', 'priya@example.com']] as const) {
    await form.locator('button').click();
    await expect(said).toContainText(text);
    await expect(form.locator(`[name=${field}]`)).toBeFocused();
    await expect(form.locator('[aria-invalid=true]')).toHaveCount(1);
    await form.locator(`[name=${field}]`).fill(value);
  }
});

test('junk is refused, and odd but real names are not', () => {
  for (const n of ['test', 'Test Test', 'asdf', 'asdasd', 'qwerty', 'xxxx', 'sdkfjhg', 'a', '1234', 'n/a', 'me@x.com', 'www.spam.example']) expect(realName(n), n).toBe(false);
  for (const n of ['Priya Iyer', 'Ng', 'Jo', 'Krzysztof', 'O’Brien', 'José', 'Mary-Ann van der Berg', 'आशा राव', '李娜', 'Bob']) expect(realName(n), n).toBe(true);
  for (const c of ['test', 'Test company', 'asdfgh', 'none', 'aaaa', '123', 'xyz', 'my company', 'qwe']) expect(realCompany(c, 'a@acme.com'), c).toBe(false);
  for (const c of ['ITC', 'BMW', 'KPMG', 'HSBC', '7-Eleven', 'P&G', 'ABC Ltd', 'HDFC', 'Test Triangle', 'Testo', 'Booking.com', 'Name.com']) expect(realCompany(c, 'a@acme.com'), c).toBe(true);
  expect(realCompany('XYZ', 'a@xyz.com')).toBe(true); // its own domain speaks for it
});

test('the form takes work email addresses only', async ({ page }) => {
  await page.goto(`${PAGE}#cost-per-outcome`);
  const form = page.locator('.wp-d.on form');
  await form.locator('[name=name]').fill('Priya Iyer');
  await form.locator('[name=company]').fill('Acme');
  await form.locator('[type=email]').fill('someone@gmail.com');
  await form.locator('button').click();
  await expect(form.locator('.wp-msg')).toContainText('work email');
  await expect(form.locator('[type=email]')).toHaveAttribute('aria-invalid', 'true');
});

test('the form asks the server for this paper, and says what became of it', async ({ page }) => {
  const asked: unknown[] = [];
  let status = 200, answer: object = { sent: true };
  await page.route('**/api/paper', (r) => { asked.push(r.request().postDataJSON()); return r.fulfill({ status, json: answer }); });
  await page.goto(`${PAGE}#cost-per-outcome`);
  const form = page.locator('.wp-d.on form'), said = form.locator('.wp-msg');
  await form.locator('[name=name]').fill('Priya Iyer');
  await form.locator('[name=company]').fill('Acme');
  await form.locator('[type=email]').fill('priya@example.com');
  await form.locator('.wp-ck').click();
  const press = () => form.locator('button').click();
  await press();
  await expect(said).toContainText('on its way to priya@example.com');
  expect(asked).toEqual([{ paper: 'cost-per-outcome', name: 'Priya Iyer', company: 'Acme', email: 'priya@example.com', updates: true, website: '', visit: null }]);
  await expect(page.locator('#built-with-ai [name=company]')).toHaveValue('Acme'); // the next paper needs no typing
  for (const [s, a, text] of [[200, { sent: false, preview: true }, 'nothing was sent'], [409, { error: 'not_ready' }, 'not available by email yet'], [502, { error: 'unavailable' }, '98868 73001'], [400, { error: 'work_only' }, 'work email'], [400, { error: 'name' }, 'your own name'], [400, { error: 'company' }, 'company you work for'], [400, { error: 'email_domain' }, 'cannot receive email']] as const) {
    status = s; answer = a;
    await press();
    await expect(said).toContainText(text);
    await expect(form.locator('button')).toBeEnabled();
  }
});

test.describe('the server', () => {
  const real = globalThis.fetch;
  let calls: { url: string; body: Record<string, unknown> }[] = [], answer = () => Response.json({ sent: true });
  test.beforeEach(() => {
    calls = []; answer = () => Response.json({ sent: true });
    globalThis.fetch = async (input, init) => {
      const url = String(input);
      if (url.startsWith('https://deskmate.test/')) { calls.push({ url, body: JSON.parse(String(init!.body)) }); return answer(); }
      return Response.json(url.includes('nowhere.test') ? { Status: 3 } : { Status: 0, Answer: [{ type: 15, data: '10 mx.site.test.' }] });
    };
  });
  test.afterEach(() => { globalThis.fetch = real; });
  const post = (body: object, env: Partial<Env> = { DESKMATE_URL: 'https://deskmate.test', DESKMATE_KEY: 'shared-key', SITE_ENV: 'staging' }) => {
    const s = JSON.stringify({ paper: 'built-with-ai', name: 'Priya Iyer', company: 'Acme', email: 'priya@example.com', updates: true, ...body });
    return worker.fetch(new Request('https://site.test/api/paper', { method: 'POST', body: s, headers: { Origin: 'https://site.test', 'Content-Length': String(s.length), 'X-Visitor-Place': encodeURIComponent(JSON.stringify({ country: 'IN', region: 'Maharashtra', city: 'Pune', zone: 'Asia/Kolkata' })) } }), env as Env);
  };

  test('asks Deskmate for the paper from our own list', async () => {
    const r = await post({ file: 'Secret.pdf', title: 'Mine' });
    expect(await r.json()).toEqual({ sent: true });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://deskmate.test/api/website/paper');
    const p = papers.find((x) => x.id === 'built-with-ai')!;
    expect(calls[0].body).toMatchObject({ file: 'Rokkun_White-Paper_Built-with-AI-Built-for-AI_Full.pdf', title: 'Built with AI, Built for AI', email: 'priya@example.com', updates: true,
      name: 'Priya Iyer', company: 'Acme', location: 'Pune, Maharashtra, India', short: p.short, topics: p.topics, picture: 'https://site.test/images/pages/white-papers/built-with-ai.jpg' });
    expect(JSON.stringify(calls[0].body)).not.toMatch(/"ip"/i);
  });
  test('the live page before the release, which asks for the address only, still gets its paper', async () => {
    expect((await post({ name: undefined, company: undefined })).status).toBe(200);
    expect(Object.keys(calls[0].body).sort()).toEqual(['email', 'file', 'title', 'updates']);
  });
  test('refuses personal addresses, dead domains, unknown papers and bots', async () => {
    for (const [body, error] of [[{ email: 'someone@gmail.com' }, 'work_only'], [{ email: 'a@nowhere.test' }, 'email_domain'], [{ paper: 'made-up' }, 'invalid'], [{ name: 'asdf' }, 'name'], [{ name: '' }, 'name'], [{ company: 'test' }, 'company'], [{ company: undefined }, 'company'], [{ email: 'a@b.co, c@d.co' }, 'invalid']] as const) {
      const r = await post(body);
      expect(r.status).toBe(400);
      expect((await r.json()).error).toBe(error);
    }
    expect((await post({ website: 'spam' })).status).toBe(200); // bots are told it worked
    expect(calls).toHaveLength(0);
  });
  test('never claims success when nothing was sent', async () => {
    answer = () => Response.json({ error: 'not_ready' }, { status: 409 });
    expect((await post({})).status).toBe(409);
    answer = () => Response.json({ error: 'busy' }, { status: 429 });
    expect((await post({})).status).toBe(502);
    expect(await (await post({}, { SITE_ENV: 'staging' })).json()).toEqual({ sent: false, preview: true });
    expect((await post({}, { SITE_ENV: 'production' })).status).toBe(503);
  });
});
