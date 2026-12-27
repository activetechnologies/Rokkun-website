/**
 * Asks a running site what "Tell our AI what you need" answers (POST /api/guide) and counts the right ones:
 *   npx tsx tools/checks/ask-guide.ts https://rokkun.io
 * Each question names the pages that may come first, and after `+` the pages that must also be among the four.
 * It costs one small Claude call per question, so it runs by hand after a change of src/content/site/find-page.ts, not on every commit.
 */
import { routes } from '../../src/config/routes';

const [PA, OP] = ['digital-twin-physical-assets', 'digital-twin-operations'];
const questions: [text: string, first: string, also?: string][] = [
  ['digital twins for my business', `${PA}|${OP}`, `${PA} ${OP}`], ['digital twin', `${PA}|${OP}`, `${PA} ${OP}`], ['I want a digital twin of my factory', `${PA}|${OP}`, `${PA} ${OP}`],
  ['our machines keep stopping', PA], ['pumps fail without warning', PA], ['predictive maintenance', PA], ['which orders should run on which line', OP], ['test a new shift plan before we try it', OP], ['how much does a digital twin cost', 'guide-digital-twin-cost'],
  ['AI for my company', 'ai-strategy'], ['how do I convince my board to spend on AI', 'ai-strategy'], ['we do not know where AI would help us', 'ai-strategy'], ['AI consulting', 'ai-strategy'], ['AI', 'ai-strategy|put-ai-to-work'],
  ['we lose hours typing invoices into SAP', 'put-ai-to-work'], ['chatbot for customer support', 'put-ai-to-work'], ['AI agents', 'put-ai-to-work'], ['automate our back office', 'put-ai-to-work'], ['WhatsApp bot that answers customers', 'put-ai-to-work'],
  ['our data is a mess', 'data-and-systems'], ['ERP integration', 'data-and-systems'], ['we have ten spreadsheets nobody trusts', 'data-and-systems'], ['our AI bill grows every month', 'run-and-scale'], ['our AI pilot never went live', 'guide-ai-pilots-to-production|run-and-scale'],
  ['patient records cannot go to ChatGPT', 'private-and-sovereign-ai'], ['AI on our own servers', 'private-and-sovereign-ai'], ['private LLM', 'private-and-sovereign-ai'],
  ['our system is twenty years old', 'modernise-existing-systems'], ['move old .NET app to cloud', 'modernise-existing-systems|devops-cloud-engineering'], ['we need a new CRM built for us', 'build-ai-first-software'], ['custom software', 'build-ai-first-software'],
  ['website development', 'product-engineering'], ['mobile app', 'product-engineering'], ['we have a startup idea', 'product-engineering'], ['build my MVP', 'product-engineering'], ['add AI search to our product', 'ai-engineering'], ['RAG or fine tuning', 'ai-engineering|guide-rag-vs-fine-tuning'],
  ['data engineering', 'data-engineering'], ['dashboards from many sources', 'data-engineering|data-and-systems'], ['AWS cost is too high', 'devops-cloud-engineering'], ['kubernetes help', 'devops-cloud-engineering'], ['test automation', 'qa-engineering'], ['too many bugs after every release', 'qa-engineering'],
  ['SOC 2 certification', 'cybersecurity-ai-security'], ['pen test before our funding round', 'cybersecurity-ai-security'], ['is my data safe with you', 'trust-and-security|cybersecurity-ai-security|private-and-sovereign-ai'],
  ['I need three senior react people for six months', 'remote-teams'], ['remote developers from India', 'remote-teams'], ['outsourcing', 'remote-teams'], ['engineers who install our product at customer sites', 'forward-deployment-engineering'], ['forward deployed engineer', 'forward-deployment-engineering|guide-forward-deployed-engineer'],
  ['Manufacturing solutions', 'industry-manufacturing', `${PA} ${OP} case-press-monitoring`], ['AI in manufacturing', 'industry-manufacturing', `${PA} ${OP}`], ['healthcare', 'industry-healthcare', 'put-ai-to-work'], ['AI for hospitals', 'industry-healthcare|ai-strategy|put-ai-to-work', 'industry-healthcare'], ['We are a bank', 'industry-fintech'], ['manufacturing', 'industry-manufacturing', `${PA} ${OP}`], ['software for hotels', 'industry-hospitality|build-ai-first-software', 'industry-hospitality'], ['law firm', 'industry-legal'], ['we run a school', 'industry-education'], ['real estate CRM', 'industry-real-estate|build-ai-first-software', 'industry-real-estate'], ['staffing agency', 'industry-recruitment'],
  ['contact', 'contact'], ['phone number', 'contact'], ['book a meeting', 'contact'], ['pricing', 'contact'], ['How much does it cost?', 'contact'], ['cost of an AI project in India', 'guide-ai-implementation-cost-india'],
  ['case studies', 'case-studies'], ['who are your clients', 'case-studies'], ['white papers', 'white-papers'], ['guides on AI', 'guides'], ['who are you', 'our-story'], ['what do you do', 'our-story'], ['how do you work with clients', 'how-we-work'], ['Rokkun MOVE', 'ai-strategy'], ['ONICX', 'ai-strategy'], ['is there a job for me', 'careers'], ['careers', 'careers'],
  ['हमारी मशीनें बार-बार बंद हो जाती हैं', PA], ['Wir brauchen Hilfe mit alter Software', 'modernise-existing-systems'], ['best pizza in Mumbai', ''], ['asdfgh', ''],
];

const site = process.argv[2]?.replace(/\/$/, '');
if (!site) { console.error('Which site? For example: npx tsx tools/checks/ask-guide.ts https://rokkun.io'); process.exit(1); }
const idOf = new Map(routes.map((r) => [r.path, r.id]));
const wait = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
let right = 0, byAi = 0; const times: number[] = [], queue = [...questions];
const ask = async (text: string) => {
  for (;;) {
    const t = Date.now(), r = await fetch(`${site}/api/guide`, { method: 'POST', headers: { Origin: site, 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    if (r.status === 429) { await wait(10_000); continue; } // the site answers a visitor a few times a minute
    times.push(Date.now() - t);
    return (await r.json()) as { ai: boolean; pages?: { path: string }[] };
  }
};
const worker = async () => {
  for (let q = queue.shift(); q; q = queue.shift()) {
    const [text, first, also = ''] = q, a = await ask(text), ids = (a.pages ?? []).map((p) => idOf.get(p.path) ?? p.path);
    const ok = first ? first.split('|').includes(ids[0]) && also.split(' ').filter(Boolean).every((x) => ids.includes(x)) : !ids.length;
    if (ok) right++;
    if (a.ai) byAi++;
    console.log(`${ok ? 'ok   ' : 'WRONG'} ${a.ai ? 'AI   ' : 'words'} ${text}  ->  ${ids.join(', ') || 'none'}`);
  }
};
await Promise.all([worker(), worker(), worker()]);
times.sort((a, b) => a - b);
console.log(`\n${right} of ${questions.length} right, ${byAi} by Claude, half of them within ${times[times.length >> 1]} ms`);
process.exitCode = right / questions.length < 0.95 ? 1 : 0;
