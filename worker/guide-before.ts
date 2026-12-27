/**
 * What rokkun.io's drawer gets until "Ask our AI anything" is released there: one page for what a visitor typed, as before 27 Dec 2026.
 * rokkun.io hands /api/guide to staging, so without this a test on staging would change the live site. The new drawer sends `answers: true`.
 * Delete this file, and its line in worker/index.ts, once the new drawer is on rokkun.io.
 */
import { form } from '../src/content/pages/contact';
import { routeById } from '../src/config/routes';
import { deskmate, type Env } from './deskmate';

const pages: { id: string; need: string; match: string }[] = [
  { id: 'digital-twin-physical-assets', need: 'Machines and equipment: breakdowns, wear, maintenance', match: 'digital twin|machines?|equipment|break ?downs?|maintenance|sensors?|vibration|downtime|keeps? stopping' },
  { id: 'digital-twin-operations', need: 'Production lines and operations: scheduling, capacity', match: 'schedul\\w+|capacity|production line|bottlenecks?|shop floor|simulat\\w+' },
  { id: 'private-and-sovereign-ai', need: 'AI where company data must stay private or on own servers', match: 'private ai|sovereign|on.?prem\\w*|own servers?|data (must|may|can) ?not|confidential|never leave' },
  { id: 'forward-deployment-engineering', need: 'A startup’s product installed at its own customers', match: 'at (our|my) customers?|customers?.? (site|cloud|servers?)|roll ?out|deploy(ed|ment)? (at|for)' },
  { id: 'remote-teams', need: 'Extra engineers or developers for our own team', match: 'hire|hiring|remote team|developers?|more engineers|need engineers|staff augmentation|dedicated team' },
  { id: 'cybersecurity-ai-security', need: 'Security review, penetration test, compliance, AI security', match: 'security|penetration|pen ?test|soc ?2|iso ?27001|hack\\w*|complian\\w+' },
  { id: 'qa-engineering', need: 'Software testing, QA, fewer bugs in releases', match: 'bugs?|testing|test automation|\\bqa\\b|quality assurance' },
  { id: 'devops-cloud-engineering', need: 'Cloud hosting, DevOps, releases, cloud costs', match: 'cloud|devops|aws|azure|kubernetes|releases?|hosting' },
  { id: 'modernise-existing-systems', need: 'Modernise an old or legacy system', match: 'legacy|moderni[sz]\\w+|old (system|software|app\\w*)|outdated|rebuild|migrat\\w+' },
  { id: 'data-engineering', need: 'A startup’s data pipelines, reports and analytics', match: 'pipelines?|warehouse|analytics|dashboards?|reports?' },
  { id: 'data-and-systems', need: 'Get a company’s data and systems ready for AI', match: 'data quality|messy data|our data|spreadsheets?|silos?|\\berp\\b|integrat\\w+' },
  { id: 'ai-engineering', need: 'A startup that builds AI into its own product', match: 'ai (feature|into)\\w*|\\brag\\b|\\bllm|fine.?tun\\w+|ai search' },
  { id: 'product-engineering', need: 'A startup’s product, app or MVP built end to end', match: 'mvp|startup|prototype|mobile app|ui|ux' },
  { id: 'build-ai-first-software', need: 'A company needs new custom software with AI', match: 'custom software|new (software|app|platform|system)|build (an?|our) (software|app|platform|system)' },
  { id: 'run-and-scale', need: 'AI already runs: monitor it, cut its cost, extend it', match: 'scale|monitor\\w*|ai costs?|already (use|run|have) ai' },
  { id: 'put-ai-to-work', need: 'AI assistants, agents and automation of daily work', match: 'automat\\w+|agents?|assistants?|chat ?bots?|invoices?|manual work|paperwork' },
  { id: 'ai-strategy', need: 'Where to start with AI, business case, AI strategy', match: 'strategy|where (do|to|should)( we| i)? (begin|start)|start with ai|business case|roi|pilots?' },
  { id: 'careers', need: 'Looking for a job at Rokkun', match: 'a job|careers?|internships?|vacanc\\w+' },
];

export async function pageFor(text: string, env: Env) {
  const r = await deskmate(env, 'read', { message: `I am looking for this: ${text}`, needs: pages.map((p) => p.need), industries: form.industries.map((t) => t.label) }, 8000);
  const o = r?.ok ? r.body : null;
  const chosen = o && (pages.find((p) => p.need === o.need) ?? (o.kind === 'job' ? pages.find((p) => p.id === 'careers') : undefined));
  const hit = chosen ?? pages.find((p) => new RegExp(`\\b(?:${p.match})\\b`, 'i').test(text)); // simple words also help when Claude names no page
  const page = hit && routeById(hit.id);
  return { ai: !!chosen, summary: typeof o?.summary === 'string' ? o.summary.slice(0, 240) : '', page: page ? { path: page.path, title: page.title } : null };
}
