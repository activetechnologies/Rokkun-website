/** What the Worker is given by Cloudflare (wrangler.jsonc), and its one way to call Deskmate. */
export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** The staging Worker, which holds the key. The live site hands its forms over while it has no key of its own. */
  FORMS?: { fetch(request: Request): Promise<Response> };
  LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  DESKMATE_URL?: string;
  DESKMATE_KEY?: string;
  SITE_ENV?: string;
  CAREERS_INBOX?: string;
  /** Where the jobs on Careers come from: 'deskmate', or 'off' for none. See docs/CAREERS.md. */
  JOBS_SOURCE?: string;
  /** Cloudflare KV, with the last list of jobs Deskmate gave. */
  JOBS?: { get(key: string, type: 'json'): Promise<unknown>; put(key: string, value: string): Promise<void> };
}

/** Calls Deskmate, server to server. null when it does not answer in time or not with JSON. */
export async function deskmate(env: Env, path: string, body: object, ms: number): Promise<{ ok: boolean; body: Record<string, unknown> } | null> {
  if (!env.DESKMATE_URL || !env.DESKMATE_KEY) return null;
  try {
    const r = await fetch(`${env.DESKMATE_URL}/api/website/${path}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Website-Key': env.DESKMATE_KEY }, body: JSON.stringify(body), redirect: 'manual', signal: AbortSignal.timeout(ms),
    });
    if (!r.ok) console.error(`deskmate ${path} answered`, r.status);
    return { ok: r.ok, body: (await r.json()) as Record<string, unknown> };
  } catch {
    console.error(`deskmate ${path} did not answer`);
    return null;
  }
}
