/** Contact page: the enquiry flow, job seekers going to Careers, honest failures, and the server's own checks. */
import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import worker, { type Env } from '../worker/index';

const TEXT = 'We run a hospital group and want patient calls answered after hours by an AI agent, live by March.';
const api = async (page: Page, read: object | null, send: { status: number; body: object }) => {
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/enquiry/read', (r) => (read ? r.fulfill({ json: read }) : r.fulfill({ status: 503, json: { error: 'unavailable' } })));
  await page.route('**/api/enquiry/check', (r) => r.fulfill({ json: { country: '', mail: !String(r.request().postDataJSON().email).endsWith('nowhere.test') } }));
  await page.route('**/api/enquiry', (r) => { sent.push(r.request().postDataJSON()); return r.fulfill({ status: send.status, json: send.body }); });
  return sent;
};
/** Choose a need, which puts its own question on the message box. */
const open = async (page: Page, need = 'Something else') => {
  await page.goto('/contact');
  await page.click(`#ctNeeds label:has-text("${need}")`);
};
const toDetails = async (page: Page, text = TEXT) => {
  await open(page);
  await page.fill('#ctMsg', text);
  await page.click('#ctNext');
  await expect(page.locator('#ctS2')).toBeVisible();
};

test('an enquiry is read by the server, corrected and sent', async ({ page }) => {
  const sent = await api(page, { kind: 'enquiry', need: 'AI', industry: 'Healthcare', timing: 'By March', summary: 'You want patient calls answered after hours.', question: 'How many calls a night?', answers: ['Under 20', '20 to 100'] }, { status: 200, body: { sent: true } });
  await toDetails(page);
  await expect(page.locator('#ctSum')).toHaveText('You want patient calls answered after hours.');
  await page.locator('#ctGot2 [data-k=timing] button').click();
  await page.click('#ctAs button:has-text("20 to 100")');
  await page.click('#ctSend');
  await expect(page.locator('#ctErr2')).not.toBeEmpty(); // name missing
  expect(sent).toHaveLength(0);
  await page.fill('#ctName', 'Priya Rao');
  await page.fill('#ctEmail', 'priya@example.com');
  await page.click('#ctSend');
  await expect(page.locator('#ctS3')).toContainText('Priya');
  expect(sent[0]).toMatchObject({ message: TEXT, need: 'AI', industry: 'Healthcare', timing: '', answer: '20 to 100', name: 'Priya Rao', email: 'priya@example.com' });
});

test('without the server the page still understands, and says plainly when sending fails', async ({ page }) => {
  await api(page, null, { status: 503, body: { error: 'unavailable' } });
  await toDetails(page);
  await expect(page.locator('#ctGot2')).toContainText('Healthcare');
  await page.fill('#ctName', 'Priya');
  await page.fill('#ctEmail', 'priya@example.com');
  await page.click('#ctSend');
  await expect(page.locator('#ctErr2')).toContainText('98868 73001');
  await expect(page.locator('#ctName')).toHaveValue('Priya');
});

test('the first screen reads as a form, and works without choosing a topic', async ({ page }) => {
  const sent = await api(page, null, { status: 200, body: { sent: true } });
  await page.goto('/contact');
  await expect(page.getByRole('form', { name: 'Send us an enquiry' })).toBeVisible();
  await expect(page.getByRole('radio')).toHaveCount(5);
  await expect(page.getByLabel('Tell us about your project')).toBeVisible();
  await page.getByLabel('Add engineers').focus();
  await page.keyboard.press('ArrowUp'); // the keyboard moves between choices and stays in the list
  await expect(page.getByLabel('Modernise a system')).toBeFocused();
  await page.reload();
  await page.fill('#ctMsg', TEXT);
  await page.click('#ctNext');
  await expect(page.locator('#ctStep')).toHaveText('Step 2 of 2');
  await page.click('#ctBack');
  await expect(page.locator('#ctMsg')).toHaveValue(TEXT);
  await page.click('#ctNext');
  await page.fill('#ctName', 'Priya');
  await page.fill('#ctEmail', 'priya@example.com');
  await page.click('#ctSend');
  await expect(page.locator('#ctS3')).toContainText('Priya');
  expect(sent[0]).toMatchObject({ need: 'AI', industry: 'Healthcare' });
});

test('someone looking for a job goes to Careers with their words', async ({ page }) => {
  await open(page);
  await page.fill('#ctMsg', 'I am looking for a job as a Python developer. I have six years of experience with data pipelines.');
  await expect(page.locator('#ctJob')).toBeVisible();
  await page.click('#ctNext');
  await page.waitForURL(/\/careers/);
  await expect(page.locator('#crTa')).toHaveValue(/Python developer/);
  await expect(page.locator('#match')).toBeInViewport();
});

test('a CV file goes to Careers; other files travel with the enquiry', async ({ page }) => {
  const sent = await api(page, null, { status: 200, body: { sent: true } });
  await open(page);
  await page.setInputFiles('#ctFile', { name: 'Priya_Rao_CV.docx', mimeType: 'application/octet-stream', buffer: Buffer.from('x') });
  await expect(page.locator('#ctJob')).toBeVisible();
  await page.setInputFiles('#ctFile', { name: 'requirements.txt', mimeType: 'text/plain', buffer: Buffer.from('Scope of the new portal') });
  await expect(page.locator('#ctJob')).toBeHidden();
  await page.setInputFiles('#ctFile', { name: 'run.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('x') });
  await expect(page.locator('#ctErr1')).not.toBeEmpty();
  await page.click('#ctNext');
  await page.fill('#ctName', 'Priya');
  await page.fill('#ctEmail', 'priya@example.com');
  await page.click('#ctSend');
  await expect(page.locator('#ctS3')).toBeVisible();
  expect(sent[0].file).toEqual({ name: 'requirements.txt', data: Buffer.from('Scope of the new portal').toString('base64') });
});

for (const text of ['We need to hire three senior engineers for our team in January', 'Our recruitment software screens resumes and we want AI in it']) {
  test(`stays an enquiry: ${text}`, async ({ page }) => {
    await open(page);
    await page.fill('#ctMsg', text);
    await page.waitForTimeout(400);
    await expect(page.locator('#ctJob')).toBeHidden();
  });
}

test('each need asks its own question and can be changed; a job link goes to Careers', async ({ page }) => {
  await open(page, 'Add engineers');
  await expect(page.locator('#ctMsgL')).toHaveText('Which engineers do you need?');
  await page.click('#ctNeeds label:has-text("Build a product")');
  await expect(page.locator('#ctMsgL')).toHaveText('What do you want to build?');
  await page.reload();
  await page.click('#ctS1 a:has-text("See open roles")');
  await page.waitForURL(/\/careers/);
});

for (const [link, need, q] of [['Partner on client projects', 'Partnership', 'What would you like to deliver together?'], ['Invest in an idea', 'Investment', 'What would you like to invest in?']]) {
  test(`${need}: the link opens the form on its own question and sends it under that name`, async ({ page }) => {
    const sent = await api(page, { kind: 'enquiry', need: 'AI', summary: 'Wrong' }, { status: 200, body: { sent: true } });
    await page.goto('/contact');
    await expect(page.locator('#ctNeeds [data-other]:visible')).toHaveCount(0);
    await page.click(`#others a:has-text("${link}")`);
    await expect(page.locator('#ctMsgL')).toHaveText(q);
    await expect(page.locator('#ctMsg')).toBeFocused();
    await expect(page.locator('#ctMsgL')).toBeInViewport();
    await page.fill('#ctMsg', 'We are writing about AI in hospitals and would like to talk next week.');
    await page.click('#ctNext');
    await page.fill('#ctName', 'Priya Rao');
    await page.fill('#ctEmail', 'priya@example.com');
    await page.click('#ctSend');
    await expect(page.locator('#ctS3')).toContainText('Priya');
    expect(sent[0]).toMatchObject({ need });
    await page.click('#ctS3 button');
    await expect(page.locator('#ctNeeds [data-other]:visible')).toHaveCount(0);
    await expect(page.locator('#ctCardT')).toHaveText('Send us an enquiry');
  });
}

test('the careers row opens the roles', async ({ page }) => {
  await page.goto('/contact');
  await page.click('#others a:has-text("Work at Rokkun")');
  await page.waitForURL(/\/careers#roles/);
});

test('no email address in the page or its scripts', () => {
  const html = fs.readFileSync('out/contact.html', 'utf8');
  const js = fs.readdirSync('assets/js/pages/contact').map((f) => fs.readFileSync(`assets/js/pages/contact/${f}`, 'utf8')).join('');
  expect((html + js).match(/mailto:|[\w.]+@rokkun/g)).toBeNull();
});

test.describe('details', () => {
  test.use({ timezoneId: 'Asia/Kolkata' });
  test('the email address is checked while it is typed', async ({ page }) => {
    const sent = await api(page, null, { status: 200, body: { sent: true } });
    await toDetails(page);
    const email = page.locator('#ctEmail'), note = page.locator('#ctEmailN');
    await email.fill('priya@gmial.com');
    await note.getByRole('button', { name: 'priya@gmail.com' }).click();
    await expect(email).toHaveValue('priya@gmail.com');
    await expect(note).toContainText('work email');
    await email.fill('priya@mailinator.com');
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await email.fill('priya@nowhere.test');
    await expect(note).toContainText('nowhere.test');
    await page.fill('#ctName', 'Priya');
    await page.click('#ctSend');
    expect(sent).toHaveLength(0);
    await email.fill('priya@raohospitals.test');
    await expect(page.locator('.ct-f[data-s=ok] #ctEmail')).toBeVisible();
  });
  test('country and phone code are filled in, and a number with + changes the code', async ({ page }) => {
    const sent = await api(page, null, { status: 200, body: { sent: true } });
    await toDetails(page);
    await expect(page.locator('#ctLand')).toHaveValue('IN');
    await expect(page.locator('#ctCodeT')).toHaveText('+91');
    await page.click('#ctLandB');
    await page.keyboard.type('uae');
    await expect(page.locator('#ctPickL [role=option]').first()).toHaveText('United Arab Emirates');
    await page.keyboard.press('Enter');
    await expect(page.locator('#ctLandB')).toHaveText('United Arab Emirates');
    await expect(page.locator('#ctCodeT')).toHaveText('+971');
    await page.fill('#ctTel', '+44 20 7946 0958');
    await expect(page.locator('#ctCodeT')).toHaveText('+44');
    await expect(page.locator('#ctLand')).toHaveValue('AE');
    await page.click('#ctCodeB');
    await page.fill('#ctPickI', '+91');
    await page.click('#ctPickL [role=option]:has-text("India")');
    await expect(page.locator('#ctTel')).toBeFocused();
    await page.fill('#ctTel', '98868');
    await page.fill('#ctName', 'Priya');
    await page.fill('#ctEmail', 'priya@raohospitals.test');
    await page.click('#ctSend');
    await expect(page.locator('#ctTelN')).toContainText('10 digits');
    expect(sent).toHaveLength(0);
    await page.fill('#ctTel', '098765 43210');
    await page.click('#ctSend');
    await expect(page.locator('#ctS3')).toContainText('Priya');
    expect(sent[0]).toMatchObject({ phone: '+91 9876543210', country: 'United Arab Emirates' });
  });
});

test('the country list searches, says when nothing fits, and closes without changing anything', async ({ page }) => {
  await api(page, null, { status: 200, body: { sent: true } });
  await toDetails(page);
  const before = await page.locator('#ctLandB').textContent();
  await page.click('#ctLandB');
  await page.fill('#ctPickI', 'zzzz');
  await expect(page.locator('#ctPickN')).toContainText('No country matches');
  await page.fill('#ctPickI', 'cote');
  await expect(page.locator('#ctPickL [role=option]').first()).toContainText('Ivoire');
  await page.keyboard.press('Escape');
  await expect(page.locator('#ctPick')).toBeHidden();
  await expect(page.locator('#ctLandB')).toBeFocused();
  await expect(page.locator('#ctLandB')).toHaveText(before ?? '');
});

test.describe('server', () => {
  /** Stands in for public DNS (nowhere.test does not exist, nomail.test refuses mail, slow.test does not answer) and for Deskmate. */
  const real = globalThis.fetch;
  let calls: { path: string; key: string | null; body: Record<string, unknown> }[] = [];
  let answer: () => Response = () => Response.json({ sent: true });
  test.beforeAll(() => {
    globalThis.fetch = async (u, init) => {
      const url = new URL(String(u));
      if (url.host === 'deskmate.test') {
        calls.push({ path: url.pathname, key: new Headers(init?.headers).get('x-website-key'), body: JSON.parse(String(init?.body)) });
        return answer();
      }
      const name = url.searchParams.get('name');
      if (name === 'slow.test') throw new Error('timeout');
      return Response.json(name === 'nowhere.test' ? { Status: 3 } : { Status: 0, Answer: [{ type: 15, data: name === 'nomail.test' ? '0 .' : '10 mx.site.test.' }] });
    };
  });
  test.beforeEach(() => { calls = []; answer = () => Response.json({ sent: true }); });
  test.afterAll(() => { globalThis.fetch = real; });
  const env: Partial<Env> = { DESKMATE_URL: 'https://deskmate.test', DESKMATE_KEY: 'shared-key', SITE_ENV: 'staging' };
  const post = (body: unknown, e: Partial<Env> = env, headers: Record<string, string> = {}, path = '/api/enquiry') => {
    const s = JSON.stringify(body);
    return worker.fetch(new Request(`https://site.test${path}`, { method: 'POST', body: s, headers: { Origin: 'https://site.test', 'Content-Length': String(s.length), ...headers } }), e as Env);
  };
  const good = { message: TEXT, name: 'Priya Rao', email: 'priya@example.com', company: 'Rao Hospitals', need: 'AI' };

  test('hands the enquiry to Deskmate once, with the shared key', async () => {
    const r = await post({ ...good, company: 'Rao\r\nBcc: x@y.z', country: 'India', file: { name: 'brief.pdf', data: 'eA==' } });
    expect(await r.json()).toEqual({ sent: true });
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ path: '/api/website/enquiry', key: 'shared-key', body: { email: 'priya@example.com', company: 'Rao Bcc: x@y.z', country: 'India', email_type: 'Work', file: { name: 'brief.pdf' } } });
  });
  test('sends job applications to HR, and only the server can choose the address', async () => {
    const e = { ...env, CAREERS_INBOX: 'hr@site.test' };
    await post({ ...good, need: 'Job application', to: 'x@y.z' }, e);
    await post({ ...good, to: 'x@y.z' }, e);
    expect(calls.map((c) => c.body.to)).toEqual(['hr@site.test', undefined]);
  });
  test('adds the approximate place and the local time to an enquiry, never to a job application', async () => {
    const cf = { country: 'IN', region: 'Karnataka', city: 'Bengaluru', timezone: 'Asia/Kolkata' };
    const from = async (body: object, e: Partial<Env>, at: object | null = cf) => {
      const s = JSON.stringify(body), r = new Request('https://site.test/api/enquiry', { method: 'POST', body: s, headers: { Origin: 'https://site.test', 'Content-Length': String(s.length) } });
      if (at) Object.defineProperty(r, 'cf', { value: at });
      return (await worker.fetch(r, e as Env)).json();
    };
    await from({ ...good, location: 'Made up' }, env);
    expect(calls[0].body).toMatchObject({ location: 'Bengaluru, Karnataka, India', country: '' });
    expect(calls[0].body.local_time).toMatch(/^\w{3},? \d\d:\d\d \(Asia\/Kolkata\)$/);
    await from({ ...good, country: 'Kenya' }, env);
    expect(calls[1].body, 'the estimate never stands in for what the visitor chose').toMatchObject({ country: 'Kenya', location: 'Bengaluru, Karnataka, India' });
    // the live site hands its forms over: the place still arrives, also with letters a header cannot hold
    await from(good, { SITE_ENV: 'production', FORMS: { fetch: (r: Request) => worker.fetch(r, env as Env) } }, { country: 'BR', region: 'São Paulo', city: 'São Paulo', timezone: 'America/Sao_Paulo' });
    expect(calls[2].body.location).toBe('São Paulo, Brazil');
    await from({ ...good, need: 'Job application' }, env);
    for (const k of ['location', 'local_time']) expect(calls[3].body[k]).toBeUndefined();
    await from(good, env, { country: 'XX' });
    expect(calls[4].body).toMatchObject({ location: '', country: '', local_time: '' });
    await from(good, env, null);
    expect(calls[5].body.location).toBe('');
  });
  test('checks that the email domain takes mail, and lets the visitor through when DNS is silent', async () => {
    const mail = async (email: string) => (await (await post({ email }, {}, {}, '/api/enquiry/check')).json()).mail;
    expect(await Promise.all(['a@site.test', 'a@nowhere.test', 'a@nomail.test', 'a@slow.test', 'a'].map(mail))).toEqual([true, false, false, null, null]);
    expect((await post({ ...good, email: 'a@nowhere.test' })).status).toBe(400);
    expect(calls).toHaveLength(0);
    await post({ ...good, email: 'a@gmail.com' });
    expect(calls[0].body.email_type).toBe('Personal');
  });
  test('passes on the reading, and only answers from our own lists', async () => {
    answer = () => Response.json({ kind: 'enquiry', need: 'Made up', industry: 'Healthcare', timing: 'March', summary: 'You want help.', question: 'Which system?', answers: ['SAP', 'Tally', 'Email', 'Paper', 'Other'] });
    const o = await (await post({ message: TEXT }, env, {}, '/api/enquiry/read')).json();
    expect(o).toMatchObject({ kind: 'enquiry', need: '', industry: 'Healthcare', question: 'Which system?' });
    expect(o.answers).toHaveLength(4);
    expect(calls[0].body.industries).toContain('Healthcare');
    answer = () => Response.json({ error: 'unavailable' }, { status: 503 });
    expect((await post({ message: TEXT }, env, {}, '/api/enquiry/read')).status).toBe(503);
  });
  test('reports a failed send, and never claims success', async () => {
    for (const bad of [() => Response.json({ error: 'unavailable' }, { status: 502 }), () => Response.json({ error: 'key' }, { status: 401 }), () => new Response('<h1>Maintenance</h1>'), () => { throw new Error('down'); }]) {
      answer = bad;
      expect((await post(good)).status).toBe(502);
    }
    expect((await post(good, { SITE_ENV: 'production' })).status).toBe(503);
    expect(await (await post(good, { SITE_ENV: 'staging' })).json()).toEqual({ sent: false, preview: true });
  });
  test('without a key of its own, the live site hands the form to the Worker that has it, after its own checks', async () => {
    const FORMS = { fetch: (r: Request) => worker.fetch(r, { ...env, CAREERS_INBOX: 'hr@site.test' } as Env) };
    const live = { SITE_ENV: 'production', FORMS };
    expect(await (await post({ ...good, need: 'Job application' }, live)).json()).toEqual({ sent: true });
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ key: 'shared-key', body: { to: 'hr@site.test', name: 'Priya Rao' } });
    expect((await post(good, live, { Origin: 'https://other.test' })).status).toBe(403);
    expect(calls).toHaveLength(1);
  });
  test('refuses bad addresses, other sites, wrong files and too many requests', async () => {
    expect((await post({ ...good, email: 'a@b.co, c@d.co' })).status).toBe(400);
    expect((await post(good, env, { Origin: 'https://other.test' })).status).toBe(403);
    expect((await post({ ...good, file: { name: 'a.exe', data: 'eA==' } })).status).toBe(400);
    expect((await post(good, { ...env, LIMIT: { limit: async () => ({ success: false }) } })).status).toBe(429);
    expect((await post({ ...good, website: 'spam' })).status).toBe(200); // bots are told it worked
    expect(calls).toHaveLength(0);
    expect((await post({ message: TEXT }, {}, {}, '/api/enquiry/read')).status).toBe(503);
  });
});

test('on a phone, choosing an office shows its card and moves the map', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/contact');
  await page.locator('#ctTabs').scrollIntoViewIfNeeded();
  const cards = page.locator('#ctOfs .ct-of');
  await expect(cards.nth(0)).toBeVisible();
  await expect(cards.nth(1)).toBeHidden();
  const place = () => page.locator('#ctWorld').evaluate((e) => (e as HTMLElement).style.transform);
  const before = await place();
  await page.locator('#ctTabs button').nth(1).click();
  await expect(cards.nth(1)).toBeVisible();
  await expect(cards.nth(1)).toContainText('160 City Road');
  await expect(cards.nth(0)).toBeHidden();
  await page.locator('#ctTabs button').nth(2).click();
  await expect(cards.nth(2)).toContainText('38803 Altura Street');
  expect(await place()).not.toBe(before);
  // the land is drawn, even though a small phone only ever shows part of the map
  await expect.poll(() => page.locator('#ctMap').evaluate((e) => {
    const c = e as HTMLCanvasElement;
    return c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v > 0);
  })).toBe(true);
});
