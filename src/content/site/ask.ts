/**
 * The short enquiry form with our AI (docs/STYLE.md, "Enquiry form"): what it asks on each page. The words around it are in src/content/pages/guides.ts.
 * On a computer it stands in the next step section of the For enterprises and For tech startups pages, under that section's own headline.
 * On phones and upright tablets every Get in touch opens it in a drawer, on every page but Contact and Careers, where it opens the job application.
 * `need` is what the enquiry email calls the topic when the AI finds none: a label from `form.topics` in src/content/pages/contact.ts, or nothing.
 */
import type { RouteDef } from '@/config/routes';

export interface Ask { question: string; example: string; need: string }

export const drawer = {
  title: 'Get in touch',
  text: 'A few words are enough. Our AI sums them up, asks one question back, and a specialist replies.',
  whatsapp: 'Message us on WhatsApp',
};

const services: Record<string, Ask> = {
  'ai-strategy': { need: 'AI', question: 'Which AI initiative would you like to talk about?', example: 'For example: we tried three AI pilots last year and cannot tell which one deserves a budget.' },
  'data-and-systems': { need: 'Data', question: 'Which use case is your data holding back?', example: 'For example: we want to forecast demand, but sales sit in the ERP and stock sits in spreadsheets.' },
  'put-ai-to-work': { need: 'AI', question: 'Which work should AI take on first?', example: 'For example: our support team answers the same 30 questions every day, and we want an assistant to draft the replies.' },
  'run-and-scale': { need: 'AI', question: 'What is running today, and what should come next?', example: 'For example: our invoice assistant works in one office, and we want it in the other five.' },
  'private-and-sovereign-ai': { need: 'Private AI', question: 'What should the AI do, and which data does it need?', example: 'For example: we want to search patient records with AI, and they may not leave our own servers.' },
  'digital-twin-physical-assets': { need: 'Digital twin', question: 'Which machine or line is it, and what goes wrong?', example: 'For example: our moulding press stops every few weeks, and we only find out when it happens.' },
  'digital-twin-operations': { need: 'Digital twin', question: 'Which work keeps you waiting?', example: 'For example: we plan the next shift by hand, and one late truck changes everything.' },
  'build-ai-first-software': { need: 'New software', question: 'What do you need built, and who will use it?', example: 'For example: an app for our 200 field engineers that fills in the service report from their notes.' },
  'modernise-existing-systems': { need: 'Modernise a system', question: 'Which system is it, and what does it hold up?', example: 'For example: our order system is 15 years old, and only one person still dares to change it.' },
  'ai-engineering': { need: 'AI', question: 'What are you building, and where is it stuck?', example: 'For example: our AI search works in the demo, but it gives wrong answers on real customer data.' },
  'product-engineering': { need: 'New software', question: 'What are you building, and what do you need next?', example: 'For example: we have a first version with 40 customers and need to rebuild it before we grow.' },
  'data-engineering': { need: 'Data', question: 'Which question can your data not answer yet?', example: 'For example: we cannot see which customers will leave, because usage and billing are in two systems.' },
  'devops-cloud-engineering': { need: 'DevOps and cloud', question: 'What does your setup look like, and what worries you?', example: 'For example: we run on AWS, every release takes a night, and the bill doubled this year.' },
  'qa-engineering': { need: 'Testing and QA', question: 'How do you test today, and what gets through?', example: 'For example: two people test by hand before each release, and customers still find bugs in checkout.' },
  'cybersecurity-ai-security': { need: 'Security', question: 'What do you have to pass, and by when?', example: 'For example: a bank sent us a security questionnaire with 180 questions, due in three weeks.' },
  'forward-deployment-engineering': { need: 'New software', question: 'Which customer is waiting, and for what?', example: 'For example: our first hospital wants the product on its own servers, and we have never done that.' },
  'remote-teams': { need: 'Engineers for your team', question: 'Who do you need, and what will they work on?', example: 'For example: two senior React engineers for our booking app, from February.' },
};

/** The other pages. */
const home: Ask = { need: '', question: 'What would you like to build or improve?', example: 'For example: we want an AI assistant for our support team and do not know where to start.' };
const industry: Ask = { need: '', question: 'What would you like to improve in your business?', example: 'For example: our team copies orders from emails into the ERP, and it takes half the day.' };
const project: Ask = { need: '', question: 'What would you like to build or improve?', example: 'For example: we need something similar for our own clinics, connected to the system we use today.' };
const any: Ask = { need: '', question: 'How can we help?', example: 'For example: we want to use AI in customer service and do not know where to start.' };
const legal: Ask = { need: '', question: 'What is your question?', example: 'For example: Privacy. Please tell me which data you hold about me.' };

/** Contact is the form itself, on Careers Get in touch is the job application, and the others bring their own question or have it in the page. */
const NONE = ['contact', 'careers', 'guides', 'ai-transformation-india', 'digital-twin-india'];

export function askOn({ id, group, parent }: Pick<RouteDef, 'id' | 'group' | 'parent'>): Ask | null {
  if (services[id]) return services[id];
  if (NONE.includes(id) || parent === 'guides' || group === 'system') return null;
  if (group === 'home') return home;
  if (id === 'white-papers') return any;
  return group === 'industries' ? industry : group === 'insights' ? project : group === 'legal' ? legal : any;
}
