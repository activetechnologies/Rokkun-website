/** A file that is not there: the 404 page, and nobody may keep it. A browser that asked for a new stylesheet in the first minutes of a release would go on without it for a year. */
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import worker, { type Env } from '../worker/index';

const YEAR = 'public, max-age=31536000, immutable';
const files: Record<string, () => Response> = {
  '/404': () => new Response('page not found', { headers: { 'Content-Type': 'text/html', 'X-Frame-Options': 'SAMEORIGIN' } }),
  '/_assets/ds/there.css': () => new Response('a{}', { headers: { 'Cache-Control': YEAR } }),
};
const env = { ASSETS: { fetch: async (r: Request) => files[new URL(r.url).pathname]?.() ?? new Response(null, { status: 404, headers: { 'Cache-Control': YEAR } }) } } as unknown as Env;
const get = (path: string, method = 'GET') => worker.fetch(new Request(`https://rokkun.io${path}`, { method }), env);

for (const path of ['/_assets/ds/gone.css', '/no-such-page']) {
  test(`${path}: the 404 page, not kept`, async () => {
    const r = await get(path);
    expect(r.status).toBe(404);
    expect(r.headers.get('Cache-Control')).toBe('no-store');
    expect(r.headers.get('X-Frame-Options')).toBe('SAMEORIGIN');
    expect(await r.text()).toBe('page not found');
    expect(await (await get(path, 'HEAD')).text()).toBe('');
  });
}

test('a file that is there keeps its year', async () => {
  const r = await get('/_assets/ds/there.css');
  expect(r.status).toBe(200);
  expect(r.headers.get('Cache-Control')).toBe(YEAR);
});

test('Cloudflare does not answer for a missing file before the Worker does', () => {
  expect(readFileSync('wrangler.jsonc', 'utf8')).not.toContain('"not_found_handling"');
});
