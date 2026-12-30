/** White papers: every word of the page. Add a paper to `papers` and its cover, preview and form follow; the newest comes first. */
import { company } from '../site/company';
import type { PageContent } from '../types';

export const content = {
  meta: {
    title: 'White papers on putting AI to work · Rokkun',
    description: 'White papers on putting AI to work: agents, cost, pilots, governance and data. Read the short version here, get the full paper by email.',
  },
  sections: {
    stand: {
      eyebrow: 'White papers',
      title: 'What to know',
      titleEnd: 'before you build.',
      lead: 'Read the short version of each paper here. The full one comes to you by email.',
      kind: 'White paper',
      open: 'Read',
      latest: 'Latest paper',
      openLatest: 'Read the short version',
    },
    paper: {
      close: 'Close',
      short: 'The short version',
      doThis: 'What to do',
      full: 'Covered in the full paper',
      formTitle: 'Get the full paper',
      name: 'Your name',
      company: 'Company name',
      email: 'Work email',
      placeholder: 'name@company.com',
      optIn: 'Also email me when Rokkun publishes a new paper',
      send: 'Email me the full paper',
      note: 'We use your details to send the full paper as a PDF. We may also write to you about its subject.',
      privacy: 'Privacy policy',
      noName: 'Please enter your own name.',
      noCompany: 'Please enter the name of the company you work for.',
      invalid: 'Enter an email address, such as name@company.com.',
      workOnly: 'Please use your work email. We send papers to company addresses only.',
      sending: 'Sending…',
      done: 'The full paper is on its way to {email}. If it does not arrive in a few minutes, check your spam folder.',
      failed: `We could not send the paper. Please try again later, or call ${company.contactPhoneDisplay}.`,
      notReady: 'This paper is not available by email yet. Please try again later.',
      noMail: 'That address cannot receive email. Please check the part after the @.',
      previewDone: 'Design preview: nothing was sent. On the live site, the full paper would now be on its way to {email}.',
    },
    contact: {
      eyebrow: 'Your next step',
      title: 'Working on one of these right now?',
      text: 'Tell us where you are. A specialist will talk it through with you for 30 minutes, with no commitment.',
      button: 'Discuss your project',
    },
  },
} as const satisfies PageContent;

export interface Paper {
  id: string;
  /** The full paper's file name in Deskmate, Documents, White papers. The file itself is never in this repository. */
  file: string;
  topic: string;
  title: string;
  /** One line under the title on the cover. */
  line: string;
  /** Two lines for the homepage, which shows the latest three papers. */
  summary: string;
  readers: string;
  /** Month the paper was issued, YYYY-MM. It is on the cover and sets the order; the homepage shows the latest three. */
  issued: string;
  short: string;
  figure: string;
  figureText: string;
  source: string;
  sourceUrl: string;
  steps: readonly string[];
  topics: readonly string[];
  /** Route ids of the pages that show this paper at the end of their questions (PaperLink). One paper per page. */
  pages: readonly string[];
  /** Colour of the cover's picture panel: one of the About kit's soft colours. */
  tone: 'sky' | 'peach' | 'aqua' | 'mint';
}

export const papers: readonly Paper[] = [
  {
    id: 'camera-ai',
    file: 'Rokkun_White-Paper_Camera-AI-That-People-Act-On_Full.pdf',
    topic: 'Manufacturing',
    title: 'Camera AI that people act on',
    line: 'From a good picture to fewer bad parts',
    summary: 'Where to point a camera, how many alerts a team can handle, and what fewer defects are worth, with an example from our own work.',
    readers: 'For plant managers, quality heads and operations directors',
    issued: '2026-12',
    short: 'A camera that finds a fault changes nothing by itself. The gain comes when someone acts in time. Where the camera looks, how often it speaks up and who may stop the machine decide more than the choice of model.',
    figure: '93%',
    figureText: 'of defects found by factory workers when AI marked the area, against 82% without the mark',
    source: 'Scientific Reports, December 2024',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11681242/',
    steps: ['Sort your last 100 defects by cause, and point the camera at the cause.', 'Work out the number of alerts from your own defect rate before you buy.', 'Give one person per shift the right to stop the machine.'],
    topics: ['What people miss, and what AI misses', 'Getting the picture right', 'How many alerts a team can handle', 'Who decides, and who looks after it', 'What fewer defects are worth', 'Our own example on moulding presses'],
    pages: [],
    tone: 'aqua',
  },
  {
    id: 'beyond-tool-calling',
    file: 'Rokkun_White-Paper_Beyond-Tool-Calling_Full.pdf',
    topic: 'Architecture',
    title: 'Beyond Tool Calling',
    line: 'Why AI agents are switching to code mode',
    summary: 'Agents that write a short program do multi‑step work with fewer tokens than agents that call one tool at a time. When to use each.',
    readers: 'For technology heads, architects and platform teams',
    issued: '2026-12',
    short: 'Most agents call one tool at a time and read every result, which gets slow and costly as the work grows. In code mode the agent writes one short program that calls the tools, and reads only the answer. It suits long, data‑heavy work. Simple jobs are still better with plain tool calls.',
    figure: '11 of 14',
    figureText: 'AI models matched or beat standard tool calling when they wrote code instead',
    source: 'PwC research, August 2026',
    sourceUrl: 'https://arxiv.org/abs/2608.06370',
    steps: ['Choose the method by task: plain calls for simple jobs, code mode for long ones.', 'Run code written by AI in an isolated sandbox, with approval for risky actions.', 'Prove the gain on one workflow, with the model you will use, before you scale.'],
    topics: ['Where one‑at‑a‑time tool calling breaks down', 'How code mode works with MCP', 'What the independent tests found', 'The effect on your AI bill', 'Security, sandboxes and approvals'],
    pages: ['ai-engineering'],
    tone: 'sky',
  },
  {
    id: 'pre-ai-to-ai-first',
    file: 'Rokkun_White-Paper_From-Pre-AI-to-AI-First_Full.pdf',
    topic: 'Modernisation',
    title: 'From Pre‑AI to AI‑First',
    line: 'Modernising the software that runs your business',
    summary: 'How a growing enterprise moves from scattered pilots to AI as the default way work gets done, and the order to do it in.',
    readers: 'For founders, operations leaders and technology heads',
    issued: '2026-07',
    short: 'Most business software works well but was never designed for AI. Agents need connected data, clear interfaces and safe ways to act. You rarely need to rebuild everything to give them that. Decide system by system, and connect before you replace.',
    figure: '81%',
    figureText: 'of executives say technical debt is already limiting what they get from AI',
    source: 'IBM Institute for Business Value',
    sourceUrl: 'https://www.ibm.com/think/insights/reduce-technical-debt',
    steps: ['Pick the two or three customer or staff journeys where AI would matter most.', 'Give the systems behind them secure interfaces, so AI can use them now.', 'Modernise in small releases, with something useful live every few weeks.'],
    topics: ['What makes software pre‑AI', 'What AI‑first means in practice', 'Choosing a path for each system', 'A staged roadmap', 'Common failures and how to avoid them'],
    pages: ['modernise-existing-systems'],
    tone: 'mint',
  },
  {
    id: 'built-with-ai',
    file: 'Rokkun_White-Paper_Built-with-AI-Built-for-AI_Full.pdf',
    topic: 'Software',
    title: 'Built with AI, Built for AI',
    line: 'How AI changes the way software is made and what it can do',
    summary: 'What AI changes in building software, what it takes to run it for years, and when to buy, build or bring in a specialist.',
    readers: 'For founders, product leaders and technology heads',
    issued: '2026-10',
    short: 'AI now drafts a large share of new code, so a first version arrives quickly. Making it secure, tested and easy to run still takes engineering. The real decision is what you want to own and maintain for years, and what a specialist should build with you.',
    figure: '40%+',
    figureText: 'of pull requests on GitHub were opened by AI agents in September 2026, up from 17% in March',
    source: 'GitHub data, reported by CDOTrends',
    sourceUrl: 'https://www.cdotrends.com/story/5195/gartners-2027-tech-trends-turn-governing-ai-agents',
    steps: ['Let AI draft, and keep engineers responsible for every release.', 'Put security checks and tests in place before you speed up.', 'Compare the cost of owning the software for years, first build included.'],
    topics: ['How software is built with AI today', 'Guardrails for AI‑written code', 'The build‑it‑yourself temptation', 'When to use a specialist', 'The true cost of owning software', 'Questions to ask any supplier'],
    pages: ['build-ai-first-software', 'product-engineering'],
    tone: 'peach',
  },
  {
    id: 'pilots-to-production',
    file: 'Rokkun_White-Paper_Why-Most-AI-Pilots-Never-Reach-Production_Full.pdf',
    topic: 'Operations',
    title: 'Why most AI pilots never reach production',
    line: 'The gaps that stall good ideas, and how to close them',
    summary: 'Pilots stall over data, connections, testing and ownership. How to spot each gap early, and how to close it.',
    readers: 'For CIOs and operations leaders',
    issued: '2026-09',
    short: 'A pilot shows that AI can do a task once, on tidy examples. Production asks for more: real data, connected systems, testing on hard cases, and someone who owns the result. Plan for those from the first week and the pilot becomes the first release.',
    figure: '40%+',
    figureText: 'of agentic AI projects will be cancelled by the end of 2027, Gartner predicts',
    source: 'Gartner, June 2025',
    sourceUrl: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
    steps: ['Agree the measure of success before anyone builds.', 'Test on real cases, including the difficult ones.', 'Name the person who runs it after launch.'],
    topics: ['What a pilot proves, and what it doesn’t', 'Integration, testing and operations gaps', 'Testing on real cases', 'Redesigning the workflow around AI', 'A go or no‑go checklist'],
    pages: ['put-ai-to-work'],
    tone: 'aqua',
  },
  {
    id: 'cost-per-outcome',
    file: 'Rokkun_White-Paper_Measuring-AI-by-Cost-per-Outcome_Full.pdf',
    topic: 'Return',
    title: 'Measuring AI by cost per outcome',
    line: 'A better number than the price of a token',
    summary: 'Tokens are the wrong unit. How to set a baseline and track what each correct result costs, so the return shows in your own numbers.',
    readers: 'For CEOs and CFOs',
    issued: '2026-11',
    short: 'The price of a token says little about the return. What matters is what each correct result costs, including the time people spend checking it. Set that number before AI arrives, then track it every month.',
    figure: '37%',
    figureText: 'of people surveyed say AI has had any effect on their company’s profit, almost unchanged in a year',
    source: 'McKinsey, The state of AI in 2026',
    sourceUrl: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai/',
    steps: ['Work out what one correct result costs today.', 'Count human review, running costs and rework as well as the model.', 'Use the simplest model that meets your accuracy target.'],
    topics: ['Why cost per token misleads', 'Setting a baseline on real cases', 'What a correct result really costs', 'Choosing a model for each task', 'A one‑page scorecard for the CFO'],
    pages: ['ai-strategy'],
    tone: 'mint',
  },
  {
    id: 'governing-ai-agents',
    file: 'Rokkun_White-Paper_Governance-for-AI-Agents_Full.pdf',
    topic: 'Governance',
    title: 'Governance for AI agents',
    line: 'Control that matches what each agent is allowed to do',
    summary: 'Owners, approvals and audit trails that match what each agent is allowed to do, without slowing delivery down.',
    readers: 'For CIOs, risk and security leaders',
    issued: '2026-07',
    short: 'An agent that summarises documents and an agent that approves refunds need different rules. Applying one policy to both slows the first and under-protects the second. Sort agents by how much they can do alone, then match the checks to the level.',
    figure: '40%',
    figureText: 'of enterprises will scale back or switch off autonomous agents by 2027 over governance gaps, Gartner predicts',
    source: 'Gartner, May 2026',
    sourceUrl: 'https://www.gartner.com/en/newsroom/press-releases/2026-05-26-gartner-says-applying-uniform-governance-across-ai-agents-will-lead-to-enterprise-ai-agent-failure',
    steps: ['List every agent, its owner and what it can reach.', 'Set checks by level: read, advise, act with approval, act alone.', 'Practise switching an agent off before you need to.'],
    topics: ['Four levels of autonomy', 'An owner and identity for every agent', 'Approvals people will actually use', 'Monitoring, rollback and incidents', 'Governing agents from several vendors'],
    pages: ['run-and-scale', 'cybersecurity-ai-security'],
    tone: 'sky',
  },
  {
    id: 'data-ready-for-ai',
    file: 'Rokkun_White-Paper_Is-Your-Data-Ready-for-AI_Full.pdf',
    topic: 'Data',
    title: 'Is your data ready for AI?',
    line: 'What ready means, one use case at a time',
    summary: 'You don’t need perfect data. How to find, fix and explain the data your first use case needs, then build from there.',
    readers: 'For CIOs and data leaders',
    issued: '2026-08',
    short: 'You don’t need perfect data across the company. You need the right data for the first use case: findable, trusted, current and explained in your own business terms. Start there, and each use case leaves the foundation stronger for the next.',
    figure: '53%',
    figureText: 'of mid-sized companies with weaker AI pilots name data quality as the obstacle',
    source: 'RSM Middle Market AI Survey 2026',
    sourceUrl: 'https://www.rsmus.com/newsroom/2026/rsm-survey-middle-market-embraced-ai-now-comes-hard-part',
    steps: ['Choose one use case and list the data it needs.', 'Write down what your key terms mean, such as “active customer”.', 'Decide who may see what before you connect anything.'],
    topics: ['What AI‑ready data means', 'Giving AI your business context', 'Connecting older systems', 'Access, privacy and ownership', 'A readiness self‑assessment'],
    pages: ['data-and-systems', 'data-engineering'],
    tone: 'peach',
  },
];

/** All papers, newest first. */
export const newestFirst = [...papers].sort((a, b) => b.issued.localeCompare(a.issued));
export const latestPapers = (n: number) => newestFirst.slice(0, n);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** '2026-12' as 'Dec 2026'. */
export const issuedText = (p: Paper) => `${MONTHS[Number(p.issued.slice(5)) - 1]} ${p.issued.slice(0, 4)}`;
