/**
 * The open jobs for Careers. They are written in Deskmate, Jobs; this only fetches them.
 * Kept for 45 seconds in this server's memory, then asked again, so a change in Deskmate shows on the site within about a minute.
 * When Deskmate does not answer, the last list it gave is used (Cloudflare KV); without one the list is empty and Careers invites people to send a CV.
 */
import { deskmate, type Env } from './deskmate';

interface Job { id: string; [field: string]: unknown }
interface List { version: unknown; jobs: Job[] }

const KEEP = 45_000;
let memory: { until: number; jobs: Job[] } | null = null;
let saved: unknown; // the version in KV, as far as this server knows

/** Empties the memory, as on a server that has just started. For the tests. */
export function forget() { memory = null; saved = undefined; }

const isList = (v: unknown): v is List => !!v && typeof v === 'object' && Array.isArray((v as List).jobs) && (v as List).jobs.every((j) => !!j && typeof j === 'object' && typeof j.id === 'string');

async function copy(env: Env): Promise<List | null> {
  try { const v = await env.JOBS?.get('jobs', 'json'); return isList(v) ? v : null; } catch { return null; }
}

/** Saves a list for the day Deskmate is away. Written only when it changed: KV allows few writes. */
async function save(env: Env, list: List) {
  if (!env.JOBS || list.version === saved) return;
  if ((await copy(env))?.version !== list.version) {
    try { await env.JOBS.put('jobs', JSON.stringify({ version: list.version, jobs: list.jobs })); } catch { console.error('jobs not saved'); return; }
  }
  saved = list.version;
}

async function fresh(env: Env): Promise<Job[]> {
  if (!env.DESKMATE_KEY && env.FORMS) { // the live site, while staging holds the key
    try {
      const v = await (await env.FORMS.fetch(new Request('https://staging/api/jobs', { signal: AbortSignal.timeout(5000) }))).json();
      if (isList(v)) return v.jobs;
    } catch { console.error('staging gave no jobs'); }
  } else {
    const r = await deskmate(env, 'jobs', {}, 4000);
    if (r?.ok && isList(r.body)) { await save(env, r.body); return r.body.jobs; }
  }
  return (await copy(env))?.jobs ?? [];
}

/** The open jobs, in the order of Deskmate. Never fails; a failure is remembered too, so that visitors do not wait for it one after another. */
export async function jobs(env: Env, now = Date.now()): Promise<Job[]> {
  if (env.JOBS_SOURCE !== 'deskmate') return [];
  if (!memory || now >= memory.until) memory = { jobs: await fresh(env), until: now + KEEP };
  return memory.jobs;
}
