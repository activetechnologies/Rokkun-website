/** Every guide built from blocks, by slug. The first guide (digital twin cost) has a page of its own. Add a guide: write its file, list it here and in src/config/routes.ts as `guide-<slug>`. */
import type { GuideContent } from './types';
import { guide as plc } from './digital-twin-existing-plc-data';
import { guide as uk } from './digital-twin-uk-manufacturers';
import { guide as costIndia } from './ai-implementation-cost-india';
import { guide as australia } from './ai-consulting-australia';
import { guide as pilots } from './ai-pilots-to-production';
import { guide as twinTypes } from './digital-twin-in-manufacturing';
import { guide as maintenance } from './predictive-maintenance-in-manufacturing';
import { guide as factory } from './ai-in-manufacturing';
import { guide as agents } from './ai-agents-for-business';
import { guide as rag } from './rag-vs-fine-tuning';
import { guide as fde } from './forward-deployed-engineer';

export const guides: Record<string, GuideContent> = {
  'digital-twin-existing-plc-data': plc,
  'digital-twin-uk-manufacturers': uk,
  'ai-implementation-cost-india': costIndia,
  'ai-consulting-australia': australia,
  'ai-pilots-to-production': pilots,
  'digital-twin-in-manufacturing': twinTypes,
  'predictive-maintenance-in-manufacturing': maintenance,
  'ai-in-manufacturing': factory,
  'ai-agents-for-business': agents,
  'rag-vs-fine-tuning': rag,
  'forward-deployed-engineer': fde,
};

/** The Guides page: which guides stand in which group, and one line on each. `pic` is what the card shows from the guide. */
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
  groups: [
    { id: 'twins', eyebrow: 'Manufacturing', title: 'Digital twins, maintenance and AI for people who run a plant', lead: 'Start with the types and examples if the topic is new to you, or with the cost guide if you have a machine in mind. The readiness check shows whether its data is good enough.', items: [
      { slug: 'digital-twin-cost', pic: 'bars' as const, title: 'How much does a digital twin cost?', text: 'Price ranges in India, what each line of a quote pays for, and when you do not need one.', has: 'Payback calculator' },
      { slug: 'digital-twin-existing-plc-data', pic: 'check' as const, title: 'Digital twin using existing PLC and machine data', text: 'Which signals help, how to read them safely, and when you still need a sensor.', has: 'Readiness check' },
      { slug: 'digital-twin-uk-manufacturers', pic: 'calc' as const, title: 'Digital twin for UK manufacturers', text: 'Prices in pounds, grants and tax relief, and what NCSC advises on connecting machines.', has: 'Payback calculator' },
      { slug: 'digital-twin-in-manufacturing', pic: 'check' as const, title: 'Digital twin in manufacturing: types and examples', text: 'Model, shadow or twin, results from real plants, and whether you need one at all.', has: 'Quick check' },
      { slug: 'predictive-maintenance-in-manufacturing', pic: 'calc' as const, title: 'Predictive maintenance in manufacturing', text: 'Which machines suit it, which sensor sees which fault, and what it costs.', has: 'Payback calculator' },
      { slug: 'ai-in-manufacturing', pic: 'bars' as const, title: 'AI in manufacturing', text: 'Eight uses, the data each one needs, prices, and how to choose the first.', has: 'First project check' },
    ] },
    { id: 'ai', eyebrow: 'AI', title: 'What AI costs, how it is built, and how to get it into daily use', lead: 'Prices in rupees and Australian dollars, plain words on agents and RAG, and help with a pilot or a rollout that is stuck. Each guide ends with a form for your own question.', items: [
      { slug: 'ai-implementation-cost-india', pic: 'bars' as const, title: 'AI implementation cost in India', text: 'Price ranges by size of project, monthly running costs, and why quotes differ.', has: 'Payback calculator' },
      { slug: 'ai-pilots-to-production', pic: 'check' as const, title: 'Why AI pilots fail to reach production', text: 'What the studies really say, five causes, and whether to fix, stop or scale yours.', has: 'Go-live check' },
      { slug: 'ai-consulting-australia', pic: 'calc' as const, title: 'AI consulting for mid-sized companies in Australia', text: 'Prices in Australian dollars, the new privacy rule, and how to choose a consultant.', has: 'Payback calculator' },
      { slug: 'ai-agents-for-business', pic: 'calc' as const, title: 'AI agents for business', text: 'Agent or chatbot, six uses, why long tasks go wrong, and prices in India.', has: 'Payback calculator' },
      { slug: 'rag-vs-fine-tuning', pic: 'check' as const, title: 'RAG or fine-tuning', text: 'Which problem each one solves, what they cost, and how to repair bad answers.', has: 'Readiness check' },
      { slug: 'forward-deployed-engineer', pic: 'bars' as const, title: 'What does a forward deployed engineer do?', text: 'The role, salaries in India, and when a startup should hire one.', has: 'Founder’s check' },
    ] },
  ],
  enquiry: {
    title: 'Is your question missing?',
    text: 'Ask it here. An engineer will answer, and it may become the next guide.',
    question: 'What do you want to find out?',
    example: 'For example: can a digital twin help a food plant that changes products five times a day?',
  },
};
