/** Overview service page "AI transformation company in India" (/ai-transformation/company-in-india): for people who search for a company. Not in the menu; linked from the footer and the AI transformation pages. */
import type { GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI transformation and consulting company in India | Rokkun',
    description: 'Rokkun is an AI transformation and consulting company in Bengaluru. We find where AI pays back, prove it on your own cases, build it and keep it running.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'AI transformation',
    title: 'AI transformation company in India',
    lead: 'We help growing companies move from trying AI to using it in daily work. Our engineers in Bengaluru find where it pays back, prove it on your own cases, connect it to your systems and keep it running.',
    button: 'Discuss your AI project',
    facts: ['Bengaluru, India', 'ISO 9001 and ISO 27001 certified', 'Your code and IP are yours'],
  },
  blocks: [
    {
      type: 'table', id: 'services', chapter: 'What we do', eyebrow: 'What we do', title: 'Four kinds of AI work, for wherever your company is today',
      lead: 'Find your situation in the first column and start there. Few companies need all of it at once, and each kind of work gives you a result that is useful without the next one.',
      head: ['Where you are', 'What we do', 'What you have at the end'], strong: 1,
      rows: [
        { cells: ['Many ideas, no plan', 'AI strategy and readiness assessment', 'A ranked list of uses, a costed plan and a clear “not now” list'] },
        { cells: ['Data in many places', 'Prepare data and systems', 'The data that the first use needs, clean and connected'] },
        { cells: ['One task worth changing', 'Build AI and prove it on your cases', 'A working system with a person in control, measured against today'] },
        { cells: ['AI in use, results unclear', 'Run, check and improve it', 'Known accuracy and cost for each case, and support'] },
      ],
    },
    {
      type: 'flow', id: 'move', chapter: 'Rokkun MOVE', eyebrow: 'Rokkun MOVE', title: 'How an AI project runs, from first number to daily use',
      lead: 'Our method has four steps and one rule: without a number to improve, we do not build. Each step ends with something you can check, so you decide whether to go on or stop.',
      items: [
        { name: 'Measure the outcome', text: 'Pick the use, record today’s value on 20 to 50 real cases and set a target.' },
        { name: 'Organise data and systems', text: 'Connect what this use needs, with access rights.' },
        { name: 'Validate on real work', text: 'Build it, and compare it with the value from step one.' },
        { name: 'Evolve and scale', text: 'Roll it out, watch quality and cost, and take on the next use.' },
      ],
    },
    {
      type: 'table', id: 'examples', chapter: 'Good first uses', eyebrow: 'Where companies start', title: 'Good first uses of AI in five areas of a growing company',
      lead: 'These tasks happen often, follow rules most of the time and end in a result that a person can check. That makes them safe to begin with and easy to measure against today.',
      head: ['Area', 'What AI does', 'What a person still does', 'What to measure'], strong: 0,
      rows: [
        { cells: ['Finance', 'Reads invoices and matches them to orders', 'Approves payments and unclear cases', 'Minutes per invoice'] },
        { cells: ['Sales', 'Turns an enquiry into a draft quote', 'Checks the price and sends it', 'Hours from enquiry to quote'] },
        { cells: ['Customer service', 'Sorts requests and drafts replies', 'Answers what is new or sensitive', 'Time to first useful reply'] },
        { cells: ['Production', 'Finds defects in pictures', 'Decides on borderline parts', 'Defects that reach customers'] },
        { cells: ['Maintenance', 'Warns before a machine fails', 'Plans the repair', 'Unplanned stops a month'] },
      ],
    },
    {
      type: 'stats', id: 'why', chapter: 'Why Rokkun', eyebrow: 'Why Rokkun', title: 'The engineering company behind your AI transformation',
      lead: 'The company that advises you also builds AI products for technology companies. So the plan you get is one that our own engineers would be willing to build and to look after.',
      items: [
        { value: '18 years', text: 'of software and data engineering' },
        { value: '100+', text: 'engineers, more than 40 of them in AI' },
        { value: '37 months', text: 'average length of an engagement' },
        { value: '9.2 / 10', text: 'rating by our clients' },
      ],
    },
    {
      type: 'table', id: 'fit', chapter: 'Are we a fit?', eyebrow: 'The right fit', title: 'When we are the right AI company for you, and when we are not',
      lead: 'If the right column sounds like you, we will say so in the first call too. It is better for both of us to know that early than to find out in the middle of a long project.',
      head: ['We fit well when', 'Look elsewhere when'], even: true,
      rows: [
        { cells: ['One person in the business owns the result', 'AI is the goal, whatever it is used for'] },
        { cells: ['You want one use working before you plan ten', 'You need hundreds of consultants in many countries at once'] },
        { cells: ['Your own people will use it and can give us time', 'You want a report and no change'] },
        { cells: ['You want to own the code', 'A ready-made tool already does the job. Then buy it'] },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'More detail', eyebrow: 'More detail', title: 'Look closer: the services, prices and results behind this', lead: 'These pages go into the detail behind this overview. If you want a budget first, begin with the cost guide. If you want to see what changed for others, read the case studies.',
      items: [
        { name: 'AI consulting services', text: 'AI strategy consulting and a readiness assessment, in about 4 to 6 weeks.', to: 'ai-strategy' },
        { name: 'Put AI to work', text: 'Building AI and proving it on your own cases.', to: 'put-ai-to-work' },
        { name: 'Run and scale', text: 'Checks, cost control and support after launch.', to: 'run-and-scale' },
        { name: 'AI implementation cost in India', text: 'Price ranges, monthly costs and a payback calculator.', to: 'guide-ai-implementation-cost-india' },
        { name: 'Case studies', text: 'What we built for others, and what changed.', to: 'case-studies' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Before you contact us', lead: 'Size, price, location, data and time.',
    items: [
      { q: 'What does an AI transformation company do?', a: 'It helps a company change how work is done with AI: choosing the right tasks, preparing data, building and connecting the systems, training people and checking results. A company that only advises leaves the building to you. We do both.' },
      { q: 'Are you an AI consulting company or an AI development company?', a: 'Both. We work out which task is worth it and what it should bring, and our own engineers then build the system, connect it and keep it running. You can also take only the first part.' },
      { q: 'What size of company do you work with?', a: 'Mostly growing companies that are big enough to have a costly task and small enough to decide quickly. We also build AI for technology start-ups.' },
      { q: 'What does it cost?', a: 'It depends on the task, your data and the systems it connects to. Our cost guide shows the usual ranges in India, and our prices are within them. We confirm a fixed fee for an agreed scope, or work on time and materials.', link: { label: 'See the usual ranges', to: 'guide-ai-implementation-cost-india' } },
      { q: 'How soon will we see a result?', a: 'An AI strategy takes about 4 to 6 weeks. A first use is then built and tested over a few weeks to a few months, depending on scope. You see results on your own cases before it goes live.' },
      { q: 'Is our data safe with you?', a: 'We are ISO 27001 certified and can sign an NDA before you share anything. We can work inside your own cloud account, and AI can run on your own servers when data may not leave.', link: { label: 'See how we protect data', to: 'trust-and-security' } },
      { q: 'Do you work with companies outside India?', a: 'Yes. We work remotely with clients in several countries, with planned visits where they help. Our office is in Bengaluru.' },
    ],
  },
  enquiry: {
    title: 'Tell us what you want to change',
    text: 'A specialist will talk it through with you for 30 minutes, with no commitment.',
    question: 'Which task or result should improve?',
    example: 'For example: our quotes take three days because two people check every drawing. We want to answer the same day.',
  },
};
