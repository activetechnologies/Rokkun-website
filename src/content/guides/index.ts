/** Every guide built from blocks, by slug. The first guide (digital twin cost) has a page of its own. Add a guide: write its file, list it here and in src/config/routes.ts as `guide-<slug>`. */
import type { GuideContent } from './types';
import { guide as plc } from './digital-twin-existing-plc-data';
import { guide as uk } from './digital-twin-uk-manufacturers';
import { guide as costIndia } from './ai-implementation-cost-india';
import { guide as australia } from './ai-consulting-australia';
import { guide as consultancyUk } from './ai-consultancy-uk';
import { guide as companiesBangalore } from './ai-companies-bangalore';
import { guide as gulf } from './ai-consulting-uae-saudi-arabia-oman';
import { guide as pilots } from './ai-pilots-to-production';
import { guide as twinTypes } from './digital-twin-in-manufacturing';
import { guide as maintenance } from './predictive-maintenance-in-manufacturing';
import { guide as factory } from './ai-in-manufacturing';
import { guide as agents } from './ai-agents-for-business';
import { guide as rag } from './rag-vs-fine-tuning';
import { guide as cameras } from './ai-for-existing-cctv-cameras';
import { guide as recruitmentAgencies } from './ai-for-recruitment-agencies';
import { guide as knowledge } from './ai-knowledge-base-for-company-documents';
import { guide as rates } from './software-development-rates';
import { guide as fde } from './forward-deployed-engineer';

export const guides: Record<string, GuideContent> = {
  'digital-twin-existing-plc-data': plc,
  'digital-twin-uk-manufacturers': uk,
  'ai-implementation-cost-india': costIndia,
  'ai-consulting-australia': australia,
  'ai-consultancy-uk': consultancyUk,
  'ai-companies-bangalore': companiesBangalore,
  'ai-consulting-uae-saudi-arabia-oman': gulf,
  'ai-pilots-to-production': pilots,
  'digital-twin-in-manufacturing': twinTypes,
  'predictive-maintenance-in-manufacturing': maintenance,
  'ai-in-manufacturing': factory,
  'ai-agents-for-business': agents,
  'rag-vs-fine-tuning': rag,
  'ai-for-existing-cctv-cameras': cameras,
  'ai-for-recruitment-agencies': recruitmentAgencies,
  'ai-knowledge-base-for-company-documents': knowledge,
  'software-development-rates': rates,
  'forward-deployed-engineer': fde,
};

/** One guide on the Guides page. `topic` is one of `topics`; `country` is the country its prices are for, or empty; `peek` is the block that the picture beside it shows. Which tool is inside is read from the guide itself. */
export interface GuideCard { slug: string; topic: string; ask: string; industry: string; country: string; peek: string; title: string; text: string; has: string }

/** The Guides page: its filters and one entry per guide, in the order they are shown. */
export const overview = {
  meta: {
    title: 'Guides to digital twins and AI: costs, data and pilots | Rokkun',
    description: 'Practical guides from Rokkun’s engineers: what digital twins and AI cost, what your data must look like, and how to get from a pilot to daily use.',
  },
  hero: {
    eyebrow: 'Guides',
    title: 'Plan it before you pay for it',
    lead: 'Prices, checklists and calculators for people who have to decide about AI or a digital twin. Written by the engineers who build them. Free, with no sign-up.',
  },
  list: {
    eyebrow: 'All guides',
    title: 'Find the guide for your question about digital twins or AI',
    lead: 'Start with the types and examples if the topic is new to you, or with a cost guide if you have a project in mind. The checks show whether your data is good enough.',
    read: 'Read guide',
    filter: 'Filter the guides',
    topic: 'Topic',
    allTopics: 'All topics',
    ask: 'Your question',
    allAsks: 'Any question',
    industry: 'Industry',
    allIndustries: 'All industries',
    country: 'Prices for',
    allCountries: 'All countries',
    shown: '{n} guides',
    one: '1 guide',
    clear: 'Clear filters',
    pages: 'Pages of guides',
    range: 'Guides {a} to {b} of {n}',
    rangeOne: 'Guide {a} of {n}',
  },
  /* What people look for: the technology, the question they have, their industry, and the country of the prices. A guide can have several, with a space between them. */
  topics: [{ id: 'vision', name: 'Computer vision' }, { id: 'agents', name: 'AI agents' }, { id: 'language', name: 'Language models' }, { id: 'twins', name: 'Digital twins' }, { id: 'maintenance', name: 'Predictive maintenance' }, { id: 'projects', name: 'AI projects' }, { id: 'teams', name: 'Engineering teams' }],
  asks: [{ id: 'cost', name: 'What does it cost?' }, { id: 'how', name: 'How does it work?' }, { id: 'start', name: 'Where do I start?' }, { id: 'choose', name: 'Which one do I need?' }],
  industries: [{ id: 'manufacturing', name: 'Manufacturing' }, { id: 'healthcare', name: 'Healthcare' }, { id: 'hospitality', name: 'Hospitality' }, { id: 'realestate', name: 'Real estate' }, { id: 'retail', name: 'Retail' }, { id: 'recruitment', name: 'Recruitment' }, { id: 'startups', name: 'Tech startups' }],
  countries: [{ id: 'in', name: 'India' }, { id: 'uk', name: 'United Kingdom' }, { id: 'au', name: 'Australia' }, { id: 'ae', name: 'United Arab Emirates' }],
  items: [
    { slug: 'digital-twin-cost', topic: 'twins', ask: 'cost', industry: 'manufacturing', country: 'in', peek: 'price', title: 'How much does a digital twin cost?', text: 'Price ranges in India, what each line of a quote pays for, and when you do not need one.', has: 'Payback calculator' },
    { slug: 'ai-implementation-cost-india', topic: 'projects', ask: 'cost', industry: '', country: 'in', peek: 'price', title: 'AI development cost in India', text: 'Price ranges by size of project, monthly running costs, and why quotes differ.', has: 'Payback calculator' },
    { slug: 'software-development-rates', topic: 'projects teams', ask: 'cost choose', industry: '', country: '', peek: 'price', title: 'Software and AI development rates', text: 'What we charge by the hour, by the project and by the month, and which way of paying fits you.', has: 'Fixed-price check' },
    { slug: 'digital-twin-in-manufacturing', topic: 'twins', ask: 'how choose', industry: 'manufacturing', country: 'in', peek: 'types', title: 'Digital twin in manufacturing: types and examples', text: 'Model, shadow or twin, results from real plants, and whether you need one at all.', has: 'Quick check' },
    { slug: 'ai-pilots-to-production', topic: 'projects', ask: 'start', industry: '', country: '', peek: 'ready', title: 'Why AI pilots fail to reach production', text: 'What the studies really say, five causes, and whether to fix, stop or scale yours.', has: 'Go-live check' },
    { slug: 'digital-twin-existing-plc-data', topic: 'twins maintenance', ask: 'how start', industry: 'manufacturing', country: '', peek: 'ready', title: 'Digital twin using existing PLC and machine data', text: 'Which signals help, how to read them safely, and when you still need a sensor.', has: 'Readiness check' },
    { slug: 'ai-agents-for-business', topic: 'agents', ask: 'cost how', industry: '', country: 'in', peek: 'payback', title: 'AI agents for business', text: 'Agent or chatbot, six uses, why long tasks go wrong, and prices in India.', has: 'Payback calculator' },
    { slug: 'digital-twin-uk-manufacturers', topic: 'twins', ask: 'cost start', industry: 'manufacturing', country: 'uk', peek: 'payback', title: 'Digital twin for UK manufacturers', text: 'Prices in pounds, grants and tax relief, and what NCSC advises on connecting machines.', has: 'Payback calculator' },
    { slug: 'rag-vs-fine-tuning', topic: 'language', ask: 'choose how cost', industry: '', country: 'in', peek: 'compare', title: 'RAG vs fine-tuning', text: 'Which problem each one solves, what they cost, and how to repair bad answers.', has: 'Readiness check' },
    { slug: 'predictive-maintenance-in-manufacturing', topic: 'maintenance', ask: 'cost how', industry: 'manufacturing', country: 'in', peek: 'sensors', title: 'Predictive maintenance in manufacturing', text: 'Which machines suit it, which sensor sees which fault, and what it costs.', has: 'Payback calculator' },
    { slug: 'ai-consulting-australia', topic: 'projects', ask: 'cost choose', industry: '', country: 'au', peek: 'price', title: 'AI consulting in Australia', text: 'Prices in Australian dollars, the new privacy rule, and how to choose a consultant.', has: 'Payback calculator' },
    { slug: 'ai-consultancy-uk', topic: 'projects', ask: 'cost choose', industry: '', country: 'uk', peek: 'price', title: 'AI consultancy in the UK', text: 'Prices by project and by day, whether you need one at all, and free support in London and Manchester.', has: 'Quick check' },
    { slug: 'ai-companies-bangalore', topic: 'projects agents', ask: 'cost choose', industry: '', country: 'in', peek: 'price', title: 'AI companies in Bangalore', text: 'Which ones build for others, what they charge by the hour, prices for AI agents, and six checks for a first visit.', has: 'Visit checklist' },
    { slug: 'ai-consulting-uae-saudi-arabia-oman', topic: 'projects', ask: 'cost choose', industry: '', country: 'ae', peek: 'price', title: 'AI consulting in the UAE, Saudi Arabia and Oman', text: 'Prices in dirhams, where your data may go, and what differs between Dubai, Abu Dhabi, Riyadh and Muscat.', has: 'Payback calculator' },
    { slug: 'ai-knowledge-base-for-company-documents', topic: 'language', ask: 'cost start choose', industry: '', country: 'uk', peek: 'uses', title: 'AI knowledge base for company documents', text: 'Answers for staff from your own files: uses by team, access rights, buy or build, and prices in pounds.', has: 'Payback calculator' },
    { slug: 'ai-for-recruitment-agencies', topic: 'agents', ask: 'cost how start', industry: 'recruitment', country: 'uk au', peek: 'uses', title: 'AI for recruitment agencies', text: 'Which agents help consultants and the back office, prices from £300 a month, and the new rules.', has: 'Payback calculator' },
    { slug: 'ai-for-existing-cctv-cameras', topic: 'vision', ask: 'cost how start', industry: 'manufacturing hospitality healthcare retail realestate', country: 'in', peek: 'uses', title: 'AI CCTV with the cameras you already have', text: 'What video analytics can see in restaurants, factories, shops and hospitals, what it costs, and how to respect privacy.', has: 'Camera check' },
    { slug: 'ai-in-manufacturing', topic: 'vision maintenance projects', ask: 'start cost', industry: 'manufacturing', country: 'in', peek: 'uses', title: 'AI in manufacturing', text: 'Eight uses, the data each one needs, prices, and how to choose the first.', has: 'First project check' },
    { slug: 'forward-deployed-engineer', topic: 'teams', ask: 'how choose', industry: 'startups', country: 'in', peek: 'week', title: 'Forward deployed engineer: role and salary', text: 'What they do, what they earn in India, and when a startup should hire one.', has: 'Founder’s check' },
  ] satisfies GuideCard[] as GuideCard[],
  enquiry: {
    title: 'Is your question missing?',
    text: 'Ask it here. An engineer will answer, and it may become the next guide.',
    question: 'What do you want to find out?',
    example: 'For example: can a digital twin help a food plant that changes products five times a day?',
  },
};

