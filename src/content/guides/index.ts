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

/** The Guides page: which guides stand in which group, and one line on each. The first of a group stands large, with its `answer`. */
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
  read: 'Read the guide',
  groups: [
    { id: 'twins', eyebrow: 'Manufacturing', title: 'Digital twins, maintenance and AI for people who run a plant', lead: 'Start with the types and examples if the topic is new to you, or with the cost guide if you have a machine in mind. The readiness check shows whether its data is good enough.', items: [
      { slug: 'digital-twin-cost', title: 'How much does a digital twin cost?', text: 'Price ranges in India, what each line of a quote pays for, and when you do not need one.', answer: { value: '₹15 lakh to ₹35 lakh', text: 'for a digital twin of one machine in India' }, has: 'Payback calculator' },
      { slug: 'digital-twin-in-manufacturing', title: 'Digital twin in manufacturing: types and examples', text: 'Model, shadow or twin, results from real plants, and whether you need one at all.', has: 'Quick check' },
      { slug: 'digital-twin-existing-plc-data', title: 'Digital twin using existing PLC and machine data', text: 'Which signals help, how to read them safely, and when you still need a sensor.', has: 'Readiness check' },
      { slug: 'digital-twin-uk-manufacturers', title: 'Digital twin for UK manufacturers', text: 'Prices in pounds, grants and tax relief, and what NCSC advises on connecting machines.', has: 'Payback calculator' },
      { slug: 'predictive-maintenance-in-manufacturing', title: 'Predictive maintenance in manufacturing', text: 'Which machines suit it, which sensor sees which fault, and what it costs.', has: 'Payback calculator' },
      { slug: 'ai-in-manufacturing', title: 'AI in manufacturing', text: 'Eight uses, the data each one needs, prices, and how to choose the first.', has: 'First project check' },
    ] },
    { id: 'ai', eyebrow: 'AI', title: 'What AI costs, how it is built, and how to get it into daily use', lead: 'Prices in rupees and Australian dollars, plain words on agents and RAG, and help with a pilot or a rollout that is stuck. Each guide ends with a form for your own question.', items: [
      { slug: 'ai-implementation-cost-india', title: 'AI implementation cost in India', text: 'Price ranges by size of project, monthly running costs, and why quotes differ.', answer: { value: '₹8 lakh to ₹25 lakh', text: 'for AI that takes over several steps and is connected to your systems' }, has: 'Payback calculator' },
      { slug: 'ai-pilots-to-production', title: 'Why AI pilots fail to reach production', text: 'What the studies really say, five causes, and whether to fix, stop or scale yours.', has: 'Go-live check' },
      { slug: 'ai-agents-for-business', title: 'AI agents for business', text: 'Agent or chatbot, six uses, why long tasks go wrong, and prices in India.', has: 'Payback calculator' },
      { slug: 'ai-consulting-australia', title: 'AI consulting for mid-sized companies in Australia', text: 'Prices in Australian dollars, the new privacy rule, and how to choose a consultant.', has: 'Payback calculator' },
      { slug: 'rag-vs-fine-tuning', title: 'RAG or fine-tuning', text: 'Which problem each one solves, what they cost, and how to repair bad answers.', has: 'Readiness check' },
      { slug: 'forward-deployed-engineer', title: 'What does a forward deployed engineer do?', text: 'The role, salaries in India, and when a startup should hire one.', has: 'Founder’s check' },
    ] },
  ],
  enquiry: {
    title: 'Is your question missing?',
    text: 'Ask it here. An engineer will answer, and it may become the next guide.',
    question: 'What do you want to find out?',
    example: 'For example: can a digital twin help a food plant that changes products five times a day?',
  },
};

/** The words in the drawings of the Guides page (src/components/pages/guides/CoverArt.tsx). Each repeats what its guide says. */
export const art = {
  types: { from: 'Machine to model', to: 'Model to machine', rows: [{ name: 'Model', out: false, back: false }, { name: 'Shadow', out: true, back: false }, { name: 'Twin', out: true, back: true }] },
  signals: [{ name: 'Stops', answer: 'PLC is enough' }, { name: 'Temperature', answer: 'PLC is enough' }, { name: 'Bearing wear', answer: 'Add a sensor' }],
  grant: { label: 'A £40,000 project with a Made Smarter grant', value: '£20,000', grant: 'Grant', you: 'You pay' },
  warning: { label: 'Vibration of a bearing', time: 'Time to plan', warn: 'Warning', stop: 'Stop' },
  trials: 'of AI trials are dropped before production',
  steps: { value: '60%', text: 'of cases end well when each of ten steps is 95% right', first: 'Step 1', last: 'Step 10' },
  shares: 'Machine builders that use AI for',
  from: 'From',
  sheets: { label: 'When one fact changes', sides: [{ name: 'RAG', text: 'Replace one document' }, { name: 'Fine-tuning', text: 'Train again' }] },
  roles: { rows: [{ name: 'Solutions engineer', until: 33.3 }, { name: 'Implementation consultant', until: 66.6 }, { name: 'Forward deployed engineer', until: 100 }], marks: ['Contract', 'Go-live', 'Result'] },
};
