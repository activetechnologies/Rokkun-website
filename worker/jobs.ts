/**
 * The open jobs for Careers. They are written in Deskmate, Jobs; this only fetches them.
 * Kept for 45 seconds in this server's memory, then asked again, so a change in Deskmate shows on the site within about a minute.
 * When Deskmate does not answer, the last list it gave is used (Cloudflare KV, or this server's memory); without one the list is empty and Careers
 * invites people to send a CV.
 */
import { deskmate, type Env } from './deskmate';

interface Job { id: string; [field: string]: unknown }
interface List { version: unknown; jobs: Job[] }

const KEEP = 45_000;
/** `known` is false when the list is empty only because nobody could be asked. */
interface Answer { jobs: Job[]; known: boolean }
let memory: (Answer & { until: number }) | null = null;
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

async function fresh(env: Env): Promise<Job[] | null> {
  if (!env.DESKMATE_KEY && env.FORMS) { // the live site, while staging holds the key
    try {
      const v = await (await env.FORMS.fetch(new Request('https://staging/api/jobs', { signal: AbortSignal.timeout(5000) }))).json();
      if (isList(v) && (v as unknown as Answer).known !== false) return v.jobs;
    } catch { console.error('staging gave no jobs'); }
  } else {
    const r = await deskmate(env, 'jobs', {}, 4000);
    if (r?.ok && isList(r.body)) { await save(env, r.body); return r.body.jobs; }
  }
  return (await copy(env))?.jobs ?? null;
}

/** The open jobs, in the order of Deskmate. Never fails; a failure is remembered too, so that visitors do not wait for it one after another. */
export async function openJobs(env: Env, now = Date.now()): Promise<Answer> {
  if (env.JOBS_SOURCE !== 'deskmate') return { jobs: [], known: true };
  if (memory && now < memory.until) return memory;
  const before = memory, list = await fresh(env);
  // A failure never replaces a list we have, nor one that another visitor's request brought while this one waited.
  if (!list && memory && memory !== before) return memory;
  memory = { jobs: list ?? memory?.jobs ?? [], known: !!list || !!memory?.known, until: now + KEEP };
  return memory;
}

export const jobs = async (env: Env, now?: number) => (await openJobs(env, now)).jobs;
