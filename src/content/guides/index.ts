/** Every guide built from blocks, by slug. The first guide (digital twin cost) has a page of its own. Add a guide: write its file, list it here and in src/config/routes.ts as `guide-<slug>`. */
import type { GuideContent } from './types';
import { guide as plc } from './digital-twin-existing-plc-data';
import { guide as uk } from './digital-twin-uk-manufacturers';
import { guide as costIndia } from './ai-implementation-cost-india';
import { guide as australia } from './ai-consulting-australia';
import { guide as pilots } from './ai-pilots-to-production';

export const guides: Record<string, GuideContent> = {
  'digital-twin-existing-plc-data': plc,
  'digital-twin-uk-manufacturers': uk,
  'ai-implementation-cost-india': costIndia,
  'ai-consulting-australia': australia,
  'ai-pilots-to-production': pilots,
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
    { id: 'twins', eyebrow: 'Digital twins', title: 'What a digital twin costs, and what your data has to deliver', lead: 'Start with the cost guide for your country. If you are not sure whether your machines give enough data, take the readiness check first. It has only eight points.', items: [
      { slug: 'digital-twin-cost', pic: 'bars' as const, title: 'How much does a digital twin cost?', text: 'Price ranges in India, what each line of a quote pays for, and when you do not need one.', has: 'Payback calculator' },
      { slug: 'digital-twin-existing-plc-data', pic: 'check' as const, title: 'Digital twin using existing PLC and machine data', text: 'Which signals help, how to read them safely, and when you still need a sensor.', has: 'Readiness check' },
      { slug: 'digital-twin-uk-manufacturers', pic: 'calc' as const, title: 'Digital twin for UK manufacturers', text: 'Prices in pounds, grants and tax relief, and what NCSC advises on connecting machines.', has: 'Payback calculator' },
    ] },
    { id: 'ai', eyebrow: 'AI', title: 'What AI costs, and how to get it from a pilot into daily use', lead: 'Ranges in rupees and Australian dollars, what a supplier should tell you, and a check for a trial that is stuck. Each guide ends with a form for your own question.', items: [
      { slug: 'ai-implementation-cost-india', pic: 'bars' as const, title: 'AI implementation cost in India', text: 'Price ranges by size of project, monthly running costs, and why quotes differ.', has: 'Payback calculator' },
      { slug: 'ai-pilots-to-production', pic: 'check' as const, title: 'Why AI pilots fail to reach production', text: 'What the studies really say, five causes, and whether to fix, stop or scale yours.', has: 'Go-live check' },
      { slug: 'ai-consulting-australia', pic: 'calc' as const, title: 'AI consulting for mid-sized companies in Australia', text: 'Prices in Australian dollars, the new privacy rule, and how to choose a consultant.', has: 'Payback calculator' },
    ] },
  ],
  enquiry: {
    title: 'Is your question missing?',
    text: 'Ask it here. An engineer will answer, and it may become the next guide.',
    question: 'What do you want to find out?',
    example: 'For example: can a digital twin help a food plant that changes products five times a day?',
  },
};
