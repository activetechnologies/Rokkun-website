/**
 * Asks "Ask our AI anything" about 150 questions (questions.ts) and counts the right answers:
 *   npx tsx tools/checks/ask-guide.ts https://rokkun.io   a running site, with the AI (POST /api/guide): the pages and the facts in the answer
 *   npx tsx tools/checks/ask-guide.ts                     the last build in out/, without the AI: the pages only
 * Deskmate knows them for our own and keeps none (check).
 * With the AI it costs one small Claude call per question, so it runs by hand after a change of the pages it finds or of the prompt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { routes } from '../../src/config/routes';
import { pagesFor } from '../../worker/guide';
import { questions } from './questions';

const site = process.argv[2]?.replace(/\/$/, ''), out = path.resolve(import.meta.dirname, '../../out');
const env = { ASSETS: { fetch: async (r: Request) => new Response(fs.readFileSync(out + new URL(r.url).pathname)) } };
const idOf = new Map(routes.map((r) => [r.path, r.id]));
const wait = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
let right = 0, byAi = 0; const times: number[] = [], queue = [...questions];
const ask = async (text: string): Promise<{ ai?: boolean; answer?: string; pages?: { path: string }[] }> => {
  if (!site) return { pages: await pagesFor(text, env, 'IN') };
  for (;;) {
    const t = Date.now(), r = await fetch(`${site}/api/guide`, { method: 'POST', headers: { Origin: site, 'Content-Type': 'application/json' }, body: JSON.stringify({ text, answers: true, check: true }) }); // so Deskmate keeps none of these
    if (r.status === 429) { await wait(10_000); continue; } // the site answers a visitor a few times a minute
    times.push(Date.now() - t);
    return (await r.json()) as { ai: boolean };
  }
};
const worker = async () => {
  for (let q = queue.shift(); q; q = queue.shift()) {
    const [text, first, also = '', says] = q, a = await ask(text), at = (a.pages ?? []).map((p) => p.path.replace(/^\/#/, '/#')), ids = at.map((p) => idOf.get(p.split('#')[0]) ?? p);
    const ok = (first ? first.split('|').includes(ids[0]) && also.split(' ').filter(Boolean).every((x) => ids.includes(x)) : !ids.length) && (!site || !says || says.test(a.answer ?? ''));
    if (ok) right++;
    if (a.ai) byAi++;
    console.log(`${ok ? 'ok   ' : 'WRONG'} ${a.ai ? 'AI   ' : 'words'} ${text}  ->  ${ids.map((id, i) => id + (at[i].includes('#') ? at[i].slice(at[i].indexOf('#')) : '')).join(', ') || 'none'}${a.answer ? `\n        ${a.answer}` : ''}`);
  }
};
await Promise.all([worker(), worker(), worker()]);
times.sort((a, b) => a - b);
console.log(`\n${right} of ${questions.length} right${site ? `, ${byAi} by Claude, half of them within ${times[times.length >> 1]} ms` : ' without the AI'}`);
process.exitCode = right / questions.length < (site ? 0.95 : 0.85) ? 1 : 0;
