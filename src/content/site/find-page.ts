import type { IndustryId } from './industries';

/**
 * "Ask our AI anything" in the drawer of the row above the chapter bar (components/shared/NextPage.tsx, POST /api/guide in worker/index.ts).
 * The answer to a question comes from the sections of our own pages (worker/guide.ts). This list is for topics: Claude picks what the visitor is after (`need`), and
 * the list says which pages answer that (`ids`, best first). So one topic can bring several pages, Claude can never invent one, and an industry adds its own page and project. At most four are shown.
 * `need`: 60 characters at most, because Deskmate cuts what is longer, and 40 entries at most. The words must tell it apart from its neighbours.
 * `match`: simple words (a regular expression) for when Claude is away or names nothing; they also add pages to Claude's choice.
 *   The first entry that matches leads, so a narrow one stands above a wide one.
 */
export const findPage = {
  label: 'Ask our AI anything',
  placeholder: 'What does an AI agent cost?',
  go: 'Ask',
  /** Once something was asked: the field is empty again, and each question stands on a card with its answer. */
  next: 'Ask the next question',
  swipe: 'Question {n} of {m}, swipe for the others',
  swipeTwo: 'Question {n} of 2, swipe for the other one',
  all: 'Show all sections',
  reading: 'Our AI is reading our pages',
  answers: 'Our AI answers',
  found: 'Our AI suggests',
  foundPlain: 'These may fit',
  here: 'You are on the page for this. Want to talk it through?',
  tooShort: 'Please write a few words.',
  none: 'We found no page for this, but our specialists can help.',
  contactSmall: 'Ask a specialist',
  contact: 'Get in touch',
  slow: 'That was a lot of questions. Please wait a minute and try again.',
} as const;

const twins = ['digital-twin-physical-assets', 'digital-twin-operations'];

/** What answers most needs of an industry: shown after its own page and before a project from it. */
export const solutions: Record<IndustryId, string[]> = {
  manufacturing: twins,
  healthcare: ['put-ai-to-work', 'private-and-sovereign-ai'],
  fintech: ['private-and-sovereign-ai', 'put-ai-to-work'],
  'real-estate': ['put-ai-to-work', 'digital-twin-operations'],
  legal: ['private-and-sovereign-ai', 'put-ai-to-work'],
  recruitment: ['put-ai-to-work', 'build-ai-first-software'],
  education: ['put-ai-to-work', 'data-and-systems'],
  hospitality: ['put-ai-to-work', 'data-and-systems'],
};

export const find: { need: string; ids: string[]; match: string; /** So wide that an industry named beside it says more. */ wide?: true }[] = [
  { need: 'What a digital twin costs', ids: ['guide-digital-twin-cost', ...twins], match: '(costs?|prices?|pricing|budget)\\b.*\\btwins?|twins?\\b.*\\b(costs?|prices?|pricing|budget)' },
  { need: 'What an AI agent or chatbot costs', ids: ['guide-ai-agents-for-business', 'guide-ai-implementation-cost-india', 'put-ai-to-work'], match: '(costs?|prices?|pricing|budget|how much)\\b.*\\b(agents?|(chat ?)?bots?|assistants?)|(agents?|(chat ?)?bots?|assistants?)\\b.*\\b(costs?|prices?|pricing|budget)' },
  { need: 'What an AI project costs', ids: ['guide-ai-implementation-cost-india', 'ai-strategy', 'contact'], match: '(costs?|prices?|pricing|budget)\\b.*\\bai|ai\\b.*\\b(costs?|prices?|pricing|budget)' },
  { need: 'Fewer bugs: software testing and QA', ids: ['qa-engineering'], match: 'bugs?|testing|test automation|qa|quality assurance|testers?' },
  { need: 'An old or legacy system to modernise or migrate', ids: ['modernise-existing-systems'], match: 'legacy|moderni[sz]\\w+|old (\\S+ )?(system|software|app\\w*)|years old|outdated|rebuild|migrat\\w+|rewrite' },
  { need: 'Cloud hosting, DevOps, releases, a high cloud bill', ids: ['devops-cloud-engineering'], match: 'cloud (bill|costs?|hosting|migration|engineer\\w*)|devops|aws|azure|gcp|kubernetes|hosting|releases?' },
  { need: 'Prices, a quote or a budget for other work', ids: ['contact', 'guide-ai-implementation-cost-india', 'guide-digital-twin-cost'], match: 'costs?|prices?|pricing|quotes?|quotation|rates?|budget|how much' },
  { need: 'Digital twins in general, no type named', ids: twins, match: 'digital twins?|twins?|simulat\\w+' },
  { need: 'Machines: breakdowns, wear, predictive maintenance', ids: ['digital-twin-physical-assets', 'guide-predictive-maintenance-in-manufacturing'], match: 'machines?|equipment|break ?downs?|maintenance|sensors?|vibration|downtime|keeps? stopping|plc' },
  { need: 'A production line: capacity, scheduling, bottlenecks', ids: ['digital-twin-operations', 'digital-twin-physical-assets'], match: 'schedul\\w+|shift plans?|capacity|production lines?|bottlenecks?|shop floor|throughput|warehouse layout' },
  { need: 'Private AI: sensitive data stays inside, own servers', ids: ['private-and-sovereign-ai', 'trust-and-security'], match: 'private ai|private llm|sovereign|on.?prem\\w*|(own|our|your) servers?|data (must|may|can) ?not|cannot go|confidential|never leave|data residency' },
  { need: 'An AI pilot that never reached daily use', ids: ['guide-ai-pilots-to-production', 'run-and-scale'], match: 'pilots?|proof of concept|poc' },
  { need: 'AI already in use: monitor it, extend it, cut its cost', ids: ['run-and-scale'], match: 'scale|ml ?ops|monitor\\w*|already (use|run|have) ai' },
  { need: 'AI agents, chatbots, automation of daily office work', ids: ['put-ai-to-work', 'guide-ai-agents-for-business'], match: 'automat\\w+|agents?|assistants?|(chat ?)?bots?|copilot|invoices?|manual(ly)?( work)?|paperwork|by hand' },
  { need: 'A company’s messy data, or systems that do not connect', ids: ['data-and-systems', 'data-engineering'], match: 'data quality|messy data|our data|spreadsheets?|silos?|erp|sap|integrat\\w+|ai.ready' },
  { need: 'Security: penetration test, SOC 2, ISO 27001, AI security', ids: ['cybersecurity-ai-security', 'trust-and-security'], match: 'security|penetration|pen ?test\\w*|soc ?2|iso ?27001|hack\\w*|complian\\w+|gdpr' },
  { need: 'Trust: NDA, certificates, how we keep data safe', ids: ['trust-and-security', 'cybersecurity-ai-security'], match: 'ndas?|certificat\\w+|certified|data safe|safe with you' },
  { need: 'Rokkun’s forward deployed engineers at a startup’s customers', ids: ['forward-deployment-engineering', 'guide-forward-deployed-engineer'], match: 'forward deploy\\w*|fde|at (our|my) customers?|customers?.? (site|cloud|servers?)|roll ?out' },
  { need: 'Hire engineers or developers for our own team', ids: ['remote-teams', 'forward-deployment-engineering'], match: 'hire|hiring|remote (team|developers?|engineers?)|developers?|more engineers|need engineers|staff augmentation|dedicated team|outsourc\\w+' },
  { need: 'AI features inside a software product: LLM, RAG, models', ids: ['ai-engineering', 'guide-rag-vs-fine-tuning'], match: 'ai (features?|into)|rag|llms?|fine.?tun\\w+|ai search|computer vision|machine learning|ai engineer\\w*' },
  { need: 'Data pipelines, a data warehouse, dashboards, analytics', ids: ['data-engineering', 'data-and-systems'], match: 'data engineer\\w*|pipelines?|warehouse|analytics|dashboards?|reports?|reporting' },
  { need: 'A startup’s product or MVP, a mobile app, a website', ids: ['product-engineering', 'build-ai-first-software'], match: 'mvp|startups?|prototype|mobile|apps?|websites?|web|ui|ux|product (design|engineering|development)|saas' },
  { need: 'New custom software for a company', ids: ['build-ai-first-software', 'product-engineering'], match: 'custom software|software|(new|build|an?|our) (platform|system|crm|portal)', wide: true },
  { need: 'Rokkun MOVE or ONICX, Rokkun’s own method and stack', ids: ['ai-strategy', 'data-and-systems', 'put-ai-to-work'], match: 'rokkun move|^move$|onicx' },
  { need: 'Proof: past projects, clients, case studies', ids: ['case-studies'], match: 'case stud(y|ies)|your clients|portfolio|past (work|projects?)|references?|examples?|success stor\\w+' },
  { need: 'White papers', ids: ['white-papers', 'guides'], match: 'white ?papers?' },
  { need: 'Guides and articles to read', ids: ['guides', 'white-papers'], match: 'guides?|articles?|blogs?|insights?|learn' },
  { need: 'Which industries Rokkun works in', ids: ['industries', 'case-studies'], match: 'industries|industry|sectors?' },
  { need: 'How a project with Rokkun runs, week by week', ids: ['how-we-work'], match: 'how (do|does|would|will) (you|we|rokkun|it) work|process|onboarding|engagement|timeline' },
  { need: 'A job, an internship or working at Rokkun', ids: ['careers', 'life-at-rokkun'], match: 'a job|jobs?|careers?|internships?|vacanc\\w+|openings?|salary' },
  { need: 'Life at Rokkun: culture, people, the office', ids: ['life-at-rokkun', 'careers'], match: 'culture|life at rokkun|perks' },
  { need: 'Who Rokkun is and what it does', ids: ['our-story', 'how-we-work'], match: 'who (are|is) (you|rokkun)|what (do|does) (you|rokkun)|about (you|us|rokkun)|rokkun|founders?|your (company|team|story)|services' },
  { need: 'Call, email, meet or visit Rokkun', ids: ['contact'], match: 'contact|call|phone|email|e-mail|(your|on) whatsapp|address|your offices?|offices|talk|speak|meet(ing)?|location|demo' },
  { need: 'AI for the company, not sure where to start', ids: ['ai-strategy', 'put-ai-to-work'], match: 'strategy|where (do|to|should)( we| i)? (begin|start)|start with ai|business case|roi|ai|artificial intelligence|consult\\w+', wide: true },
];
