/** White papers: every word of the page. `papers` is the list on the stand, in shelf order: add one there and its cover, preview and form follow. */
import type { PageContent } from '../types';

export const content = {
  meta: {
    title: 'White papers · Rokkun',
    description: 'Six white papers on putting AI to work: modernisation, pilots, cost, governance and data. Read the short version here, get the full paper by email.',
  },
  sections: {
    stand: {
      eyebrow: 'White papers',
      title: 'What to know',
      titleEnd: 'before you build.',
      lead: 'Read the short version of each paper here. The full one comes to you by email.',
      kind: 'White paper',
      open: 'Read',
    },
    paper: {
      close: 'Close',
      short: 'The short version',
      doThis: 'What to do',
      full: 'Covered in the full paper',
      formTitle: 'Get the full paper',
      email: 'Work email',
      placeholder: 'name@company.com',
      optIn: 'Also email me when Rokkun publishes a new paper',
      send: 'Email me the paper',
      note: 'We use your address to send this paper.',
      privacy: 'Privacy policy',
      invalid: 'Enter an email address, such as name@company.com.',
      previewDone: 'Design preview: nothing was sent. On the live site, the paper would now be on its way to {email}.',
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
  topic: string;
  title: string;
  /** One line under the title on the cover. */
  line: string;
  readers: string;
  short: string;
  figure: string;
  figureText: string;
  source: string;
  sourceUrl: string;
  steps: readonly string[];
  topics: readonly string[];
  /** Colour of the cover's picture panel: one of the About kit's soft colours. */
  tone: 'sky' | 'peach' | 'aqua' | 'mint';
}

export const papers: readonly Paper[] = [
  {
    id: 'pre-ai-to-ai-first',
    topic: 'Modernisation',
    title: 'From Pre‑AI to AI‑First',
    line: 'Modernising the software that runs your business',
    readers: 'For founders, operations leaders and technology heads',
    short: 'Most business software works well but was never designed for AI. Agents need connected data, clear interfaces and safe ways to act. You rarely need to rebuild everything to give them that. Decide system by system, and connect before you replace.',
    figure: '81%',
    figureText: 'of executives say technical debt is already limiting what they get from AI',
    source: 'IBM Institute for Business Value',
    sourceUrl: 'https://www.ibm.com/think/insights/reduce-technical-debt',
    steps: ['Pick the two or three customer or staff journeys where AI would matter most.', 'Give the systems behind them secure interfaces, so AI can use them now.', 'Modernise in small releases, with something useful live every few weeks.'],
    topics: ['What makes software pre‑AI', 'What AI‑first means in practice', 'Choosing a path for each system', 'A staged roadmap', 'Common failures and how to avoid them'],
    tone: 'sky',
  },
  {
    id: 'built-with-ai',
    topic: 'Software',
    title: 'Built with AI, Built for AI',
    line: 'How AI changes the way software is made and what it can do',
    readers: 'For founders, product leaders and technology heads',
    short: 'AI now drafts a large share of new code, so a first version arrives quickly. Making it secure, tested and easy to run still takes engineering. The real decision is what you want to own and maintain for years, and what a specialist should build with you.',
    figure: '40%+',
    figureText: 'of pull requests on GitHub were opened by AI agents in September 2026, up from 17% in March',
    source: 'GitHub data, reported by CDOTrends',
    sourceUrl: 'https://www.cdotrends.com/story/5195/gartners-2027-tech-trends-turn-governing-ai-agents',
    steps: ['Let AI draft, and keep engineers responsible for every release.', 'Put security checks and tests in place before you speed up.', 'Compare the cost of owning the software for years, not just the first build.'],
    topics: ['How software is built with AI today', 'Guardrails for AI‑written code', 'The build‑it‑yourself temptation', 'When to use a specialist', 'The true cost of owning software'],
    tone: 'peach',
  },
  {
    id: 'pilots-to-production',
    topic: 'Operations',
    title: 'Why most AI pilots never reach production',
    line: 'The gaps that stall good ideas, and how to close them',
    readers: 'For CIOs and operations leaders',
    short: 'A pilot shows that AI can do a task once, on tidy examples. Production asks for more: real data, connected systems, testing on hard cases, and someone who owns the result. Plan for those from the first week and the pilot becomes the first release.',
    figure: '40%+',
    figureText: 'of agentic AI projects will be cancelled by the end of 2027, Gartner predicts',
    source: 'Gartner, June 2025',
    sourceUrl: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
    steps: ['Agree the measure of success before anyone builds.', 'Test on real cases, including the difficult ones.', 'Name the person who runs it after launch.'],
    topics: ['What a pilot proves, and what it doesn’t', 'Integration, testing and operations gaps', 'Testing on real cases', 'Redesigning the workflow around AI', 'A go or no‑go checklist'],
    tone: 'aqua',
  },
  {
    id: 'cost-per-outcome',
    topic: 'Return',
    title: 'Measuring AI by cost per outcome',
    line: 'A better number than the price of a token',
    readers: 'For CEOs and CFOs',
    short: 'The price of a token says little about the return. What matters is what each correct result costs, including the time people spend checking it. Set that number before AI arrives, then track it every month.',
    figure: '37%',
    figureText: 'of people surveyed say AI has had any effect on their company’s profit, almost unchanged in a year',
    source: 'McKinsey, The state of AI in 2026',
    sourceUrl: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai/',
    steps: ['Work out what one correct result costs today.', 'Count human review, running costs and rework, not just the model.', 'Use the simplest model that meets your accuracy target.'],
    topics: ['Why cost per token misleads', 'Setting a baseline on real cases', 'What a correct result really costs', 'Choosing a model for each task', 'A one‑page scorecard for the CFO'],
    tone: 'mint',
  },
  {
    id: 'governing-ai-agents',
    topic: 'Governance',
    title: 'Governance for AI agents',
    line: 'Control that matches what each agent is allowed to do',
    readers: 'For CIOs, risk and security leaders',
    short: 'An agent that summarises documents and an agent that approves refunds need different rules. Applying one policy to both slows the first and under-protects the second. Sort agents by how much they can do alone, then match the checks to the level.',
    figure: '40%',
    figureText: 'of enterprises will scale back or switch off autonomous agents by 2027 over governance gaps, Gartner predicts',
    source: 'Gartner, May 2026',
    sourceUrl: 'https://www.gartner.com/en/newsroom/press-releases/2026-05-26-gartner-says-applying-uniform-governance-across-ai-agents-will-lead-to-enterprise-ai-agent-failure',
    steps: ['List every agent, its owner and what it can reach.', 'Set checks by level: read, advise, act with approval, act alone.', 'Practise switching an agent off before you need to.'],
    topics: ['Four levels of autonomy', 'An owner and identity for every agent', 'Approvals people will actually use', 'Monitoring, rollback and incidents', 'Governing agents from several vendors'],
    tone: 'sky',
  },
  {
    id: 'data-ready-for-ai',
    topic: 'Data',
    title: 'Is your data ready for AI?',
    line: 'What ready means, one use case at a time',
    readers: 'For CIOs and data leaders',
    short: 'You don’t need perfect data across the company. You need the right data for the first use case: findable, trusted, current and explained in your own business terms. Start there, and each use case leaves the foundation stronger for the next.',
    figure: '53%',
    figureText: 'of mid-sized companies with weaker AI pilots name data quality as the obstacle',
    source: 'RSM Middle Market AI Survey 2026',
    sourceUrl: 'https://www.rsmus.com/newsroom/2026/rsm-survey-middle-market-embraced-ai-now-comes-hard-part',
    steps: ['Choose one use case and list the data it needs.', 'Write down what your key terms mean, such as “active customer”.', 'Decide who may see what before you connect anything.'],
    topics: ['What AI‑ready data means', 'Giving AI your business context', 'Connecting older systems', 'Access, privacy and ownership', 'A readiness self‑assessment'],
    tone: 'peach',
  },
];
