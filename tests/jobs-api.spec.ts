/** The jobs on Careers: where the server gets them, what it does when Deskmate is away, and the job an application names. */
import { test, expect } from '@playwright/test';
import worker, { type Env } from '../worker/index';
import { jobs, forget } from '../worker/jobs';
import list from './fixtures/jobs.json' with { type: 'json' };

test.describe.configure({ mode: 'serial' }); // one stand-in for the network, one memory

const real = globalThis.fetch;
let asked: { path: string; key: string | null; body: Record<string, unknown> }[] = [];
let answer: () => Response | Promise<Response>;
/** A saved copy like Cloudflare's KV, which counts what is written. */
const store = (saved: unknown = null) => {
  const kv = { saved, writes: 0, get: async () => kv.saved, put: async (_: string, v: string) => { kv.saved = JSON.parse(v); kv.writes++; } };
  return kv;
};
const env = (more: Partial<Env> = {}) => ({ DESKMATE_URL: 'https://deskmate.test', DESKMATE_KEY: 'shared-key', JOBS_SOURCE: 'deskmate', SITE_ENV: 'staging', ...more }) as Env;
const get = (e: Env) => worker.fetch(new Request('https://site.test/api/jobs'), e);

test.beforeAll(() => {
  globalThis.fetch = async (u, init) => {
    const url = new URL(String(u));
    if (url.host !== 'deskmate.test') return Response.json({ Status: 0, Answer: [{ type: 15, data: '10 mail.example.com.' }] });
    asked.push({ path: url.pathname, key: new Headers(init?.headers).get('x-website-key'), body: JSON.parse(String(init?.body)) });
    return answer();
  };
});
test.afterAll(() => { globalThis.fetch = real; });
test.beforeEach(() => { asked = []; answer = () => Response.json({ version: 7, jobs: list }); forget(); });

test('jobs come from Deskmate, asked at most once in 45 seconds', async () => {
  const r = await get(env());
  expect(r.status).toBe(200);
  expect(r.headers.get('Cache-Control')).toBe('no-store');
  expect(((await r.json()) as { jobs: unknown[] }).jobs).toEqual(list);
  expect(asked).toEqual([{ path: '/api/website/jobs', key: 'shared-key', body: {} }]);
  forget();
  asked = [];
  await jobs(env(), 1_000_000);
  await jobs(env(), 1_044_000);
  expect(asked).toHaveLength(1);
  await jobs(env(), 1_046_000);
  expect(asked).toHaveLength(2);
});

test('when Deskmate does not answer, the saved copy is used, and Deskmate is left alone for 45 seconds', async () => {
  const kv = store({ version: 6, jobs: list.slice(0, 3) });
  answer = () => { throw new Error('down'); };
  expect(await jobs(env({ JOBS: kv }), 0)).toHaveLength(3);
  expect(await jobs(env({ JOBS: kv }), 44_000)).toHaveLength(3);
  expect(asked).toHaveLength(1);
  answer = () => Response.json({ version: 7, jobs: list });
  expect(await jobs(env({ JOBS: kv }), 46_000)).toHaveLength(12);
});

test('a failure keeps the list this server already had, also when a newer answer came in the meantime', async () => {
  await jobs(env(), 0);
  answer = () => { throw new Error('down'); };
  expect(await jobs(env(), 50_000)).toHaveLength(12);
  forget();
  let fail = () => {};
  answer = () => new Promise<Response>((_, no) => { fail = () => no(new Error('slow')); });
  const slow = jobs(env(), 0);
  answer = () => Response.json({ version: 7, jobs: list });
  expect(await jobs(env(), 1000)).toHaveLength(12);
  fail();
  expect(await slow).toHaveLength(12);
  expect(await jobs(env(), 2000)).toHaveLength(12);
});

test('with no saved copy the list is empty, never the samples', async () => {
  answer = () => Response.json({ error: 'unavailable' }, { status: 500 });
  const r = await get(env({ JOBS: store() }));
  expect(r.status).toBe(200);
  expect(await r.json()).toEqual({ jobs: [], known: false }); // for the live site: a failure, not a day without jobs
});

test('a saved copy that cannot be read or written never breaks the page', async () => {
  const broken = { get: async () => { throw new Error('kv'); }, put: async () => { throw new Error('kv'); } };
  expect(await jobs(env({ JOBS: broken }))).toHaveLength(12);
  forget();
  answer = () => { throw new Error('down'); };
  expect(await jobs(env({ JOBS: broken }))).toEqual([]);
});

test('an answer without a list of jobs is ignored and does not replace the saved copy', async () => {
  const kv = store({ version: 6, jobs: list.slice(0, 3) });
  answer = () => Response.json({ version: 8, jobs: 'none' });
  expect(await jobs(env({ JOBS: kv }))).toHaveLength(3);
  expect(kv.writes).toBe(0);
});

test('an empty list from Deskmate is a real answer: no job is open', async () => {
  const kv = store({ version: 6, jobs: list });
  answer = () => Response.json({ version: 9, jobs: [] });
  expect(await jobs(env({ JOBS: kv }))).toEqual([]);
  expect(kv.saved).toEqual({ version: 9, jobs: [] });
});

test('the saved copy is written only when the version changed', async () => {
  const kv = store();
  await jobs(env({ JOBS: kv }), 0);
  await jobs(env({ JOBS: kv }), 50_000);
  expect(kv.writes).toBe(1);
  forget(); // another server starts with an empty memory
  await jobs(env({ JOBS: kv }), 100_000);
  expect(kv.writes).toBe(1);
  answer = () => Response.json({ version: 8, jobs: list });
  await jobs(env({ JOBS: kv }), 150_000);
  expect(kv.writes).toBe(2);
});

test('JOBS_SOURCE "off" answers an empty list and does not call Deskmate', async () => {
  const kv = store({ version: 6, jobs: list });
  expect(await (await get(env({ JOBS_SOURCE: 'off', JOBS: kv }))).json()).toEqual({ jobs: [] });
  expect(asked).toHaveLength(0);
});

test('the live site, which has no key, gets its jobs through staging', async () => {
  const through: string[] = [];
  const FORMS = { fetch: async (r: Request) => { through.push(new URL(r.url).pathname); return Response.json({ jobs: list }); } };
  const live = env({ DESKMATE_KEY: undefined, SITE_ENV: 'production', FORMS });
  expect(((await (await get(live)).json()) as { jobs: unknown[] }).jobs).toHaveLength(12);
  await get(live);
  expect(through).toEqual(['/api/jobs']); // remembered here too
  expect(asked).toHaveLength(0);
  forget();
  const down = { fetch: async () => { throw new Error('down'); } };
  expect(await (await get(env({ DESKMATE_KEY: undefined, FORMS: down }))).json()).toMatchObject({ jobs: [] });
  forget();
  await jobs(live, 0);
  const lost = { fetch: async () => Response.json({ jobs: [], known: false }) };
  expect(await jobs({ ...live, FORMS: lost }, 50_000)).toHaveLength(12);
  expect(await jobs({ ...live, FORMS: { fetch: async () => Response.json({ jobs: [] }) } }, 100_000)).toEqual([]);
  forget();
  expect(await (await get(env({ DESKMATE_KEY: undefined, JOBS_SOURCE: 'off', FORMS }))).json()).toEqual({ jobs: [] });
});

test('jobs are only read here', async () => {
  const r = await worker.fetch(new Request('https://site.test/api/jobs', { method: 'POST', body: '{}', headers: { Origin: 'https://site.test' } }), env());
  expect(r.status).toBe(405);
});

test.describe('an application', () => {
  const apply = async (application: unknown, need = 'Job application') => {
    answer = () => Response.json({ sent: true });
    const s = JSON.stringify({ name: 'Priya Rao', email: 'priya@example.com', message: 'Job application: Data engineer', need, application });
    const r = await worker.fetch(new Request('https://site.test/api/enquiry', { method: 'POST', body: s, headers: { Origin: 'https://site.test', 'Content-Length': String(s.length) } }), env({ CAREERS_INBOX: 'hr@example.com' }));
    expect(await r.json()).toEqual({ sent: true });
    return asked.at(-1)!.body;
  };

  test('names its job; a bad job id becomes empty', async () => {
    const good = { job: 'data', link: 'https://example.com/priya', note: 'I build\npipelines.', fit: 62, keep: true };
    expect(await apply(good)).toMatchObject({ to: 'hr@example.com', application: good });
    expect((await apply({ ...good, job: '../data' })).application).toEqual({ ...good, job: '' });
  });

  test('what is wrong in it is dropped, but a link that cannot be opened goes into the note', async () => {
    expect((await apply({ job: 7, link: '', note: 'x'.repeat(3000), fit: 140, keep: 'yes', extra: 1 })).application)
      .toEqual({ job: '', link: '', note: 'x'.repeat(2500), fit: null, keep: false });
    expect((await apply({ job: 'data', link: 'example.com/a, github.com/a', note: 'Hello' })).application).toEqual({ job: 'data', link: '', note: 'Link: example.com/a, github.com/a\n\nHello', fit: null, keep: false });
    expect((await apply({ job: 'data', link: 'javascript:alert(1)' })).application).toMatchObject({ link: '', note: 'Link: javascript:alert(1)' });
  });

  test('without details, or for another need, nothing is added', async () => {
    expect(await apply(undefined)).not.toHaveProperty('application');
    expect(await apply({ job: 'data' }, 'AI')).not.toHaveProperty('application');
  });
});
