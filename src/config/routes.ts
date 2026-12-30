/**
 * Route registry: the one place that says which pages exist and where they live.
 * Every internal link on the site, the navigation, the sitemap, llms.txt and the link check read from here.
 * `legacy` lists the file names the page had as a claude.ai artifact; the importer rewrites those links.
 */
import { industries, industryRoute } from '../content/site/industries';
import { stories, storyRoute } from '../content/pages/case-stories';

export type RouteGroup = 'home' | 'enterprise' | 'twins' | 'software' | 'startups' | 'about' | 'insights' | 'industries' | 'legal' | 'system';
export type RouteStatus = 'live' | 'placeholder' | 'system';

export interface RouteDef {
  id: string;
  path: string;
  title: string;
  group: RouteGroup;
  status: RouteStatus;
  /** One sentence used for llms.txt and as a fallback description. */
  summary: string;
  legacy?: string[];
  /** The claude.ai artifact this page was imported from. */
  sourceArtifact?: string;
  /** Parent route id, for breadcrumbs. */
  parent?: string;
}

export const routes: RouteDef[] = [
  { id: 'home', path: '/', title: 'Home', group: 'home', status: 'live', summary: 'Rokkun: AI transformation and applied AI engineering for enterprises and startups.', legacy: ['home.html', 'index.html', 'homepage-v6.html'], sourceArtifact: 'a9478194-cd7c-4c6c-abc8-b7af910f1b74' },

  { id: 'ai-strategy', path: '/ai-transformation/ai-strategy', title: 'AI strategy', group: 'enterprise', status: 'live', parent: 'home', summary: 'Find where AI pays back first and build the plan to get there.', legacy: ['p1.html', 'strategy-v2.html'], sourceArtifact: '6eee3fab-9993-4d4b-9e8c-65e4919cc93d' },
  { id: 'data-and-systems', path: '/ai-transformation/prepare-your-data-and-systems', title: 'Prepare your data and systems', group: 'enterprise', status: 'live', parent: 'home', summary: 'Get your data and systems ready so AI can run on them.', legacy: ['p2.html', 'data-systems-preview.html'], sourceArtifact: '048bfa9d-22f9-46d7-a626-6a2f4cff21f4' },
  { id: 'put-ai-to-work', path: '/ai-transformation/put-ai-to-work', title: 'Put AI to work', group: 'enterprise', status: 'live', parent: 'home', summary: 'Put AI into real work: assistants, agents and automation that people use every day.', legacy: ['p3.html', 'put-ai-to-work-preview.html'], sourceArtifact: '9493677d-4ae3-4f40-9be4-37e9efeb1db3' },
  { id: 'run-and-scale', path: '/ai-transformation/run-and-scale', title: 'Run and scale', group: 'enterprise', status: 'live', parent: 'home', summary: 'Keep AI working and keep the return growing once it is live.', legacy: ['p4.html', 'run-and-scale-preview.html'], sourceArtifact: 'd03aa121-e28f-48dd-a18e-e30dc2608bd0' },
  { id: 'private-and-sovereign-ai', path: '/ai-transformation/private-and-sovereign-ai', title: 'Private and sovereign AI', group: 'enterprise', status: 'live', parent: 'home', summary: 'AI that keeps company data inside your own cloud or your own walls.', legacy: ['p7.html'], sourceArtifact: '3273304d-7eb0-41e1-a7de-9c6eef67a7ff' },
  { id: 'ai-transformation-india', path: '/ai-transformation/company-in-india', title: 'AI transformation company in India', group: 'enterprise', status: 'live', parent: 'home', summary: 'What Rokkun does, from the first use of AI to daily use, and how a project runs.' },

  { id: 'digital-twin-physical-assets', path: '/digital-twins/physical-assets', title: 'Digital twins for physical assets', group: 'twins', status: 'live', parent: 'home', summary: 'A live model of a critical machine that predicts wear and suggests maintenance.', legacy: ['digital-twin.html', 'assets.html'], sourceArtifact: '8543ebc0-e232-41e0-91bd-ef7096247f1e' },
  { id: 'digital-twin-operations', path: '/digital-twins/operations', title: 'Digital twins for operations', group: 'twins', status: 'live', parent: 'home', summary: 'A live model of a production line to test scheduling and capacity decisions first.', legacy: ['digital-twin-operations.html', 'digital-twin-process.html', 'ops.html'], sourceArtifact: '1f2ca976-f49b-484a-9798-5917b75bc0fb' },
  { id: 'digital-twin-india', path: '/digital-twins/company-in-india', title: 'Digital twin company in India', group: 'twins', status: 'live', parent: 'home', summary: 'Digital twins and predictive maintenance for manufacturers in India, the UAE and Saudi Arabia.' },

  { id: 'build-ai-first-software', path: '/ai-first-software/build', title: 'Build AI-first software', group: 'software', status: 'live', parent: 'home', summary: 'New AI-first products, designed and built around what AI can do.', legacy: ['p5.html'], sourceArtifact: 'c9aac77a-e29f-44ec-8ad3-9bdfc6e0aa47' },
  { id: 'modernise-existing-systems', path: '/ai-first-software/modernise', title: 'Modernise existing systems', group: 'software', status: 'live', parent: 'home', summary: 'Modernise older systems so they stop holding AI back.', legacy: ['p6.html'], sourceArtifact: 'a2a64fca-fad7-4827-a448-51953f955085' },

  { id: 'ai-engineering', path: '/tech-startups/ai-engineering', title: 'AI engineering', group: 'startups', status: 'live', parent: 'home', summary: 'AI features that customers can rely on, built, tested and run by senior engineers.', legacy: ['ai-engineering.html'], sourceArtifact: 'ddf42b63-5947-4e3c-a29b-41206f5b0dc4' },
  { id: 'product-engineering', path: '/tech-startups/product-and-software-engineering', title: 'Product and software engineering', group: 'startups', status: 'live', parent: 'home', summary: 'Products built end to end, including UI and UX engineering.', legacy: ['product-engineering.html', 'ui-ux-engineering.html'], sourceArtifact: 'dd17652e-1402-4a22-9f91-f010092e75ce' },
  { id: 'data-engineering', path: '/tech-startups/data-engineering', title: 'Data engineering', group: 'startups', status: 'live', parent: 'home', summary: 'Data your product can run on: pipelines, models and quality checks.', legacy: ['data-engineering.html'], sourceArtifact: '0f748f6c-2d41-4ba2-a8f5-c519c66d56fa' },
  { id: 'devops-cloud-engineering', path: '/tech-startups/devops-and-cloud-engineering', title: 'DevOps and cloud engineering', group: 'startups', status: 'live', parent: 'home', summary: 'Ship reliably at scale with cloud and delivery engineering.', legacy: ['devops-cloud-engineering.html'], sourceArtifact: '36029ea4-c628-47ec-bf39-0da4e2950b80' },
  { id: 'qa-engineering', path: '/tech-startups/qa-engineering', title: 'QA engineering', group: 'startups', status: 'live', parent: 'home', summary: 'Confidence in every release through test engineering.', legacy: ['qa-engineering.html'], sourceArtifact: '7f02efd7-97c8-40ac-bd47-95d7d7ef9235' },
  { id: 'cybersecurity-ai-security', path: '/tech-startups/cybersecurity-and-ai-security', title: 'Cybersecurity and AI security', group: 'startups', status: 'live', parent: 'home', summary: 'Pass customer security reviews and secure AI features.', legacy: ['cybersecurity-ai-security.html'], sourceArtifact: '661d81d8-0d01-4d54-b21b-acd0e920f2a3' },
  { id: 'forward-deployment-engineering', path: '/tech-startups/forward-deployment-engineering', title: 'Forward deployment engineering', group: 'startups', status: 'live', parent: 'home', summary: 'Engineers who deploy your product at your customers.', legacy: ['forward-deployment-engineering.html'], sourceArtifact: '82135d7d-9093-4a82-af40-98b4220b7c80' },
  { id: 'remote-teams', path: '/tech-startups/remote-engineering-teams', title: 'Build remote teams', group: 'startups', status: 'live', parent: 'home', summary: 'Senior remote engineers who join your team fast.', legacy: ['remote-teams.html'], sourceArtifact: 'e561723b-370a-45d8-8799-d139268a4499' },

  { id: 'our-story', path: '/about/our-story', title: 'Our story', group: 'about', status: 'live', parent: 'home', summary: 'Who Rokkun is: a boutique applied AI engineering studio operating out of the San Francisco Bay Area, London and Bengaluru.', legacy: ['our-story.html', 'about.html'], sourceArtifact: '32d60ddc-c844-4635-9373-955257491ce5' },
  { id: 'how-we-work', path: '/about/how-we-work', title: 'How we work', group: 'about', status: 'live', parent: 'home', summary: 'What it is like to work with Rokkun, week by week.', legacy: ['how-we-work.html'], sourceArtifact: 'b4172de0-6213-4076-a2bf-8b1a0196ef26' },
  { id: 'trust-and-security', path: '/about/trust-and-security', title: 'Trust and security', group: 'about', status: 'live', parent: 'home', summary: 'How Rokkun keeps client data and systems safe.', legacy: ['trust-and-security.html', 'trust-security.html'], sourceArtifact: 'bbb8ef47-2c4d-4f21-a125-7905277debde' },
  { id: 'life-at-rokkun', path: '/about/life-at-rokkun', title: 'Life at Rokkun', group: 'about', status: 'live', parent: 'home', summary: 'What the team is like day to day.', legacy: ['life-at-rokkun.html'], sourceArtifact: 'bb979b53-7c49-4949-a6f5-a9eee4d80b06' },
  { id: 'careers', path: '/careers', title: 'Careers', group: 'about', status: 'live', parent: 'home', summary: 'Open roles and how hiring works at Rokkun.', legacy: ['careers.html'], sourceArtifact: '1d8382f4-03cc-453e-9ec1-ffa0d50f5bc7' },
  { id: 'contact', path: '/contact', title: 'Contact us', group: 'about', status: 'live', parent: 'home', summary: 'Tell Rokkun what you need in your own words, call, or find an office.' },

  { id: 'case-studies', path: '/insights/case-studies', title: 'Case studies', group: 'insights', status: 'live', parent: 'home', summary: 'What changed after we shipped: AI and software projects for enterprises and startups.' },
  { id: 'case-press-monitoring', path: '/insights/case-studies/press-monitoring', title: 'Case study: camera AI on moulding presses', group: 'insights', status: 'live', parent: 'case-studies', summary: 'How a components manufacturer cut defective parts from 15% to 11% within six months.' },
  { id: 'case-dental-screening', path: '/insights/case-studies/dental-screening', title: 'Case study: AI dental screening', group: 'insights', status: 'live', parent: 'case-studies', summary: 'How a dental care startup went from raw images to a launched AI product.' },
  // one page per case study told on the shared story page
  ...stories.map((s): RouteDef => ({ id: storyRoute(s.id), path: `/insights/case-studies/${s.slug}`, title: `Case study: ${s.built.charAt(0).toLowerCase()}${s.built.slice(1)}`, group: 'insights', status: 'live', parent: 'case-studies', summary: s.lead })),
  { id: 'white-papers', path: '/insights/white-papers', title: 'White papers', group: 'insights', status: 'live', parent: 'home', summary: 'What to know before you start.' },
  { id: 'guides', path: '/insights/guides', title: 'Guides', group: 'insights', status: 'live', parent: 'home', summary: 'Prices, checklists and calculators for people who have to decide about AI or a digital twin.' },
  { id: 'guide-digital-twin-cost', path: '/insights/guides/digital-twin-cost', title: 'How much does a digital twin cost?', group: 'insights', status: 'live', parent: 'guides', summary: 'Prices of digital twins in India, what each line of a quote pays for, and a payback calculator.' },
  { id: 'guide-digital-twin-existing-plc-data', path: '/insights/guides/digital-twin-existing-plc-data', title: 'Digital twin using existing PLC and machine data', group: 'insights', status: 'live', parent: 'guides', summary: 'Which machine signals help, how to read them safely, when a sensor is still needed, and a readiness check.' },
  { id: 'guide-digital-twin-uk-manufacturers', path: '/insights/guides/digital-twin-uk-manufacturers', title: 'Digital twin for UK manufacturers', group: 'insights', status: 'live', parent: 'guides', summary: 'Prices in pounds, grants and tax relief, security advice, and a payback calculator.' },
  { id: 'guide-ai-implementation-cost-india', path: '/insights/guides/ai-implementation-cost-india', title: 'AI development cost in India', group: 'insights', status: 'live', parent: 'guides', summary: 'Price ranges by size of project, monthly running costs, why quotes differ, and a payback calculator.' },
  { id: 'guide-ai-consulting-australia', path: '/insights/guides/ai-consulting-australia', title: 'AI consulting in Australia', group: 'insights', status: 'live', parent: 'guides', summary: 'Prices in Australian dollars, the privacy rules that apply, and how to choose a consultant.' },
  { id: 'guide-ai-consultancy-uk', path: '/insights/guides/ai-consultancy-uk', title: 'AI consultancy in the UK', group: 'insights', status: 'live', parent: 'guides', summary: 'Prices in pounds by project and by day, a check whether you need a consultancy, UK data rules, and support in London and Manchester.' },
  { id: 'guide-ai-companies-bangalore', path: '/insights/guides/ai-companies-bangalore', title: 'AI companies in Bangalore', group: 'insights', status: 'live', parent: 'guides', summary: 'Four kinds of AI companies in Bangalore, what they charge by the hour, prices for AI agents, what to check on a first visit, and when to hire instead.' },
  { id: 'guide-ai-consulting-uae-saudi-arabia-oman', path: '/insights/guides/ai-consulting-uae-saudi-arabia-oman', title: 'AI consulting in the UAE, Saudi Arabia and Oman', group: 'insights', status: 'live', parent: 'guides', summary: 'Prices in dirhams, where data may go, and what differs between Dubai, Abu Dhabi, Riyadh and Muscat.' },
  { id: 'guide-ai-pilots-to-production', path: '/insights/guides/ai-pilots-to-production', title: 'Why AI pilots fail to reach production', group: 'insights', status: 'live', parent: 'guides', summary: 'What the studies really say, five causes, a go-live check, and when to fix, stop or scale.' },
  { id: 'guide-digital-twin-in-manufacturing', path: '/insights/guides/digital-twin-in-manufacturing', title: 'Digital twin in manufacturing: types and examples', group: 'insights', status: 'live', parent: 'guides', summary: 'Model, shadow or twin, four types, published results from real plants, and a check whether you need one.' },
  { id: 'guide-predictive-maintenance-in-manufacturing', path: '/insights/guides/predictive-maintenance-in-manufacturing', title: 'Predictive maintenance in manufacturing', group: 'insights', status: 'live', parent: 'guides', summary: 'Which machines suit it, which sensor sees which fault, prices in India, and a payback calculator.' },
  { id: 'guide-ai-in-manufacturing', path: '/insights/guides/ai-in-manufacturing', title: 'AI in manufacturing', group: 'insights', status: 'live', parent: 'guides', summary: 'Eight uses, the data each one needs, prices in India, and a check for a first project.' },
  { id: 'guide-ai-agents-for-business', path: '/insights/guides/ai-agents-for-business', title: 'AI agents for business', group: 'insights', status: 'live', parent: 'guides', summary: 'Agent or chatbot, six uses, why agents fail, prices in India, and a payback calculator.' },
  { id: 'guide-rag-vs-fine-tuning', path: '/insights/guides/rag-vs-fine-tuning', title: 'RAG vs fine-tuning', group: 'insights', status: 'live', parent: 'guides', summary: 'Which problem each one solves, prices in India, and a check whether your documents are ready.' },
  { id: 'guide-ai-knowledge-base-for-company-documents', path: '/insights/guides/ai-knowledge-base-for-company-documents', title: 'AI knowledge base for company documents', group: 'insights', status: 'live', parent: 'guides', summary: 'Which questions an AI knowledge base answers for each team, how to protect access rights, when to buy or build, prices in the UK, and a payback calculator.' },
  { id: 'guide-ai-for-existing-cctv-cameras', path: '/insights/guides/ai-for-existing-cctv-cameras', title: 'AI CCTV with the cameras you already have', group: 'insights', status: 'live', parent: 'guides', summary: 'What AI can notice through ordinary cameras, prices in India, privacy rules, and a check of your own cameras.' },
  { id: 'guide-ai-for-recruitment-agencies', path: '/insights/guides/ai-for-recruitment-agencies', title: 'AI for recruitment agencies', group: 'insights', status: 'live', parent: 'guides', summary: 'AI agents for each desk of a recruitment agency in the UK and Australia, prices from £300 a month, the rules for screening candidates, and a payback calculator.' },
  { id: 'guide-software-development-rates', path: '/insights/guides/software-development-rates', title: 'Software and AI development rates', group: 'insights', status: 'live', parent: 'guides', summary: 'What Rokkun charges: hourly rates for AI and other engineers, fixed-price projects from US$10,000 and outcome-based work from US$1,500 a month, with a check which one fits.' },
  { id: 'guide-forward-deployed-engineer', path: '/insights/guides/forward-deployed-engineer', title: 'Forward deployed engineer: role and salary', group: 'insights', status: 'live', parent: 'guides', summary: 'The role compared with others, salaries in India, and a check for founders.' },
  { id: 'industries', path: '/industries', title: 'Industries', group: 'industries', status: 'live', parent: 'home', summary: 'The industries Rokkun builds AI and software for, and the everyday problems they share.', sourceArtifact: 'e0540d3a-05bc-4abf-bbf2-1082d213f9f5' },
  // one page per industry, from the one list of industries
  ...industries.map((i): RouteDef => ({ id: industryRoute(i.id), path: `/industries/${i.id}`, title: i.name, group: 'industries', status: 'live', parent: 'industries', summary: i.summary })),
  { id: 'privacy', path: '/privacy', title: 'Privacy policy', group: 'legal', status: 'live', parent: 'home', summary: 'How Rokkun handles personal data.', legacy: ['privacy.html'] },
  { id: 'terms', path: '/terms', title: 'Terms and conditions', group: 'legal', status: 'live', parent: 'home', summary: 'Terms for using this website.', legacy: ['terms.html'] },
  { id: 'not-found', path: '/404', title: 'Page not found', group: 'system', status: 'system', parent: 'home', summary: 'This page does not exist.' },
];

export const routeById = (id: string): RouteDef => {
  const r = routes.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown route id: ${id}`);
  return r;
};

/** Every legacy artifact file name mapped to its route path. */
export const legacyMap: Record<string, string> = Object.fromEntries(
  routes.flatMap((r) => (r.legacy ?? []).map((l) => [l, r.path])),
);
