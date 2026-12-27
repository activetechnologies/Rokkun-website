/** Guide "Software and AI development rates": what Rokkun charges. Our figures are Akshay's, 27 December 2026: AI engineering US$50 to US$75 an hour, all other engineering US$35 to US$50, one day of 8 hours at least, fixed-price projects from US$10,000, ₹10 lakh, A$15,000 or £8,000 (set by Akshay for each currency, not converted), outcome-based work from a monthly retainer of US$1,500, agents for recruitment agencies from £300 a month. How each way works comes from How we work. To check the market figures again: raftlabs.com/blog/software-development-consulting-rates (bands by region) and index.dev/blog/remote-developer-rates (AI engineers by region, August 2026). */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Software development rates 2026, with AI engineers | Rokkun',
    description: 'Our software development rates: AI engineers US$50 to US$75 an hour, other engineers US$35 to US$50. With fixed-price and outcome-based pricing compared.',
  },
  need: 'A price for a project',
  hero: {
    eyebrow: 'Guide',
    title: 'Software and AI development rates',
    lead: 'An AI engineer at Rokkun costs US$50 to US$75 an hour. All other engineering costs US$35 to US$50. You book at least one day of 8 hours. If you prefer a fixed price, projects start at US$10,000, and outcome-based work starts at US$1,500 a month.',
    button: 'Ask for a price',
    facts: ['For founders, CTOs and finance heads', 'Prices checked on 27 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'price', chapter: 'Our prices', eyebrow: 'Our rate card', title: 'What we charge by the hour, by the project and by the month',
      lead: 'We confirm the exact price once we understand the scope. Travel, when you need us on site, is charged at cost with no mark-up.',
      head: ['Way of paying', 'Price', 'What you pay for', 'Choose it when'], strong: 1,
      rows: [
        { cells: ['AI engineering, by the hour', 'US$50 to US$75 an hour', 'The hours worked, one day of 8 hours at least', 'You will learn what you need as you go'] },
        { cells: ['All other engineering, by the hour', 'US$35 to US$50 an hour', 'The hours worked, one day of 8 hours at least', 'You know the tasks, but not how long they take'] },
        { cells: ['Fixed-price project', 'From US$10,000, or ₹10 lakh in India, A$15,000 in Australia and £8,000 in the UK', 'An agreed scope, paid by milestone', 'You can describe what should be finished'] },
        { cells: ['Outcome-based', 'From US$1,500 a month', 'AI agents, by the value they deliver', 'You want the cost tied to a result'] },
      ],
      note: 'AI agents for recruitment agencies have a price of their own. One agent starts at £300 a month, and most agencies would pay £1,500 to £2,000 for several. The guide to [AI for recruitment agencies](guide-ai-for-recruitment-agencies) shows what that includes.',
    },
    {
      type: 'table', id: 'bill', chapter: 'What it adds up to', eyebrow: 'From rate to bill', title: 'What one engineer costs for a day, a week, two weeks or a month',
      lead: '[AI engineering](ai-engineering) means the work on models, search in your documents and AI agents. Software, data, cloud, testing and security work is billed at the other rate.',
      head: ['Time booked', 'Hours', 'AI engineer', 'Other engineer'], strong: 2,
      rows: [
        { cells: ['One day', '8', 'US$400 to US$600', 'US$280 to US$400'] },
        { cells: ['One week', '40', 'US$2,000 to US$3,000', 'US$1,400 to US$2,000'] },
        { cells: ['Two weeks', '80', 'US$4,000 to US$6,000', 'US$2,800 to US$4,000'] },
        { cells: ['Four weeks', '160', 'US$8,000 to US$12,000', 'US$5,600 to US$8,000'] },
      ],
      note: 'One AI engineer and one software engineer for four weeks come to US$13,600 to US$20,000. If you want engineers inside your own team for longer, ask for the monthly price of a [remote team](remote-teams).',
    },
    {
      type: 'bars', id: 'market', chapter: 'Rates by country', eyebrow: 'Software development rates by country', title: 'How our hourly rates compare with firms in other countries',
      lead: 'The rows for other firms are for small consultancies and agencies. They come from one supplier’s price guide, which does not say how it collected them, so use them for orientation only.', leadSource: 1,
      unit: 'US$ an hour', max: 300, ticks: [0, 75, 150, 225, 300],
      rows: [
        { name: 'Rokkun, AI engineering', text: 'Models, search in your documents, AI agents.', price: 'US$50 to US$75', from: 50, to: 75 },
        { name: 'Rokkun, all other engineering', text: 'Software, data, cloud, testing, security.', price: 'US$35 to US$50', from: 35, to: 50 },
        { name: 'Firms in India', text: 'All kinds of software work.', price: 'US$25 to US$75', from: 25, to: 75, source: 1 },
        { name: 'Firms in Eastern Europe', text: 'Poland, Romania and Ukraine.', price: 'US$50 to US$120', from: 50, to: 120, source: 1 },
        { name: 'Firms in the UK and Ireland', text: 'Small firms, without the large consultancies.', price: 'US$130 to US$250', from: 130, to: 250, source: 1 },
        { name: 'Firms in the United States', text: 'Small firms, without the large consultancies.', price: 'US$150 to US$300', from: 150, to: 300, source: 1 },
      ],
      notes: [
        { title: 'AI engineers cost more in every region', text: 'A marketplace for remote developers lists senior AI engineers at US$55 to US$90 an hour in India and US$150 to US$220 in the United States. Its senior backend developers in India cost US$36 to US$56.', source: 2 },
        { title: 'A low rate can still be the higher bill', text: 'At US$25 an hour, 400 hours cost US$10,000. At US$50, 180 hours cost US$9,000. Ask every supplier for the hours they expect as well as the rate.' },
      ],
    },
    {
      type: 'table', id: 'compare', chapter: 'Fixed or hourly', eyebrow: 'Fixed price vs time and materials', title: 'Fixed price or hourly: who carries the risk when plans change',
      lead: 'Paying by the hour is also called time and materials. If you are unsure, fix the price for a first part, and decide about the rest when you have seen us deliver it.',
      head: ['Question', 'Fixed price', 'By the hour'], strong: 0,
      rows: [
        { cells: ['What do you know before the start?', 'Scope, timeline and total price', 'The hourly rate and the plan for the next two weeks'] },
        { cells: ['What if the work takes longer?', 'The price stays the same for the agreed scope', 'You pay for the extra hours'] },
        { cells: ['What if you change your mind?', 'A written change request, with its cost agreed first', 'It goes into the next plan, two weeks later at most'] },
        { cells: ['When do you pay?', 'At each milestone', 'For the hours of each two-week sprint'] },
        { cells: ['What do you see every week?', 'A release you can try', 'What was done, and how many hours it took'] },
      ],
      note: 'The page on [how we work](how-we-work) shows who is on the team and what happens in a normal week.',
    },
    {
      type: 'flow', id: 'outcome', chapter: 'Outcome-based pricing', eyebrow: 'Outcome-based pricing for AI agents', title: 'How you pay for an AI agent by the value it delivers to you',
      lead: 'This is for companies that bring AI into their daily work with us. You pay a monthly retainer from US$1,500, and after three months we check together whether the agent is worth it.',
      items: [
        { time: 'Before the start', name: 'Agree the number', text: 'We measure how the work goes today and set a target with you.' },
        { time: 'Every month', name: 'Pay the retainer', text: 'The cost of each agent is spread evenly over 24 months.' },
        { time: 'Month three', name: 'Check the value', text: 'We compare the agent with the number from before the start.' },
        { time: 'After the check', name: 'Go on, or get credit', text: 'An agent that delivers keeps running. If it does not, what you paid for it becomes credit for another agent.' },
      ],
      note: 'The credit is for building another agent with us. To see which jobs suit an agent, and where agents fail, read [AI agents for business](guide-ai-agents-for-business).',
    },
    {
      type: 'check', id: 'fit', chapter: 'Which one fits?', eyebrow: 'Fixed-price check', title: 'Is your project ready for a fixed price? Tick what is true',
      lead: 'A fixed price is only as good as the description behind it. Every line that you cannot tick is something a supplier has to guess, and a careful supplier adds money for each guess.',
      items: [
        { text: 'We can say what must work on the last day', help: 'In a list that a stranger would understand.', gap: 'Write ten sentences that start with “A user can”.' },
        { text: 'We know what is not part of it', help: 'The things you will do later.', gap: 'Make a second list, called “later”, and put half of your wishes there.' },
        { text: 'We know which systems it connects to', help: 'ERP, CRM, payments, logins.', gap: 'List each system, and who can give access to it.' },
        { text: 'The data is there and we may use it', help: 'Someone has looked at it this month.', gap: 'Take a sample of 50 records and look for gaps.' },
        { text: 'One person decides when it is finished', help: 'And has time for a weekly demo.', gap: 'Name that person before you ask for prices.' },
        { text: 'The plan will hold for three months', help: 'No new strategy or product on the way.', gap: 'Fix the price for the first part only.' },
      ],
      levels: [
        { upTo: 2, title: 'Pay by the hour first', text: 'Book a few days to find out what you need. After that, a fixed price is possible.' },
        { upTo: 4, title: 'Fix the price of a first part', text: 'Take the part you can describe well, and leave the rest open.' },
        { upTo: 6, title: 'Ready for a fixed price', text: 'Send the same description to every supplier, so that you can compare the offers.' },
      ],
      ...checkWords, sentence: 'From the fixed-price check: {n} of {total}. Not true yet: {gaps}.',
    },
    {
      type: 'ask', id: 'questions', chapter: 'Questions to ask', eyebrow: 'Comparing hourly rates', title: 'What to ask any software company about its hourly rate',
      lead: 'Two suppliers with the same rate can send very different bills. These questions bring out most of the difference, and they are fair to ask us too.',
      items: [
        { q: 'How many hours do you expect?', why: 'Ask for a low and a high number, and what would lead to the high one.' },
        { q: 'Who will do the work?', why: 'Ask for names and years of experience, and meet them before you sign.' },
        { q: 'What is the smallest booking?', why: 'With us it is one day of 8 hours. A longer minimum costs you money when the job is small.' },
        { q: 'What is billed on top?', why: 'Project management, testing, cloud costs and AI model use are the usual ones.' },
        { q: 'How will we see the hours?', why: 'A weekly list by task lets you stop early when something takes too long.' },
        { q: 'Who owns the code?', why: 'You own what we create for you. Check that every other contract says so too.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'Look up what a whole project costs, by kind and by country',
      lead: 'The cost guides show what whole projects cost on the market, with a calculator to see when they pay back.',
      items: [
        { name: 'AI development cost in India', text: 'Market prices in rupees by size of project, and monthly running costs.', to: 'guide-ai-implementation-cost-india' },
        { name: 'How much does a digital twin cost?', text: 'From monitoring one machine to a twin of twenty.', to: 'guide-digital-twin-cost' },
        { name: 'AI consulting in Australia', text: 'Market prices in Australian dollars, from a plan to daily use.', to: 'guide-ai-consulting-australia' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common pricing questions',
    items: [
      { q: 'What is the hourly rate of an AI engineer?', a: 'At Rokkun it is US$50 to US$75. A marketplace for remote developers lists senior AI engineers at US$55 to US$90 in India, US$85 to US$135 in Eastern Europe and US$150 to US$220 in the United States.', link: { label: 'Compare rates by country', to: 'guide-software-development-rates#market' } },
      { q: 'Can we book you for just a few hours?', a: 'The smallest booking is one day of 8 hours. That is US$400 to US$600 for an AI engineer and US$280 to US$400 for any other engineer.' },
      { q: 'What is the smallest fixed-price project?', a: 'US$10,000, or ₹10 lakh in India, A$15,000 in Australia and £8,000 in the UK. If your task is smaller than that, book engineers by the day.' },
      { q: 'What does an AI agent cost a month?', a: 'With outcome-based pricing, the monthly retainer starts at US$1,500. Recruitment agencies have their own offer, where one agent starts at £300 a month.', link: { label: 'See prices for recruitment agencies', to: 'guide-ai-for-recruitment-agencies#price' } },
      { q: 'What happens if an AI agent brings no value?', a: 'With outcome-based pricing we check at month three. If the agent has not delivered value by then, everything you paid for it goes into your wallet as credit, and you use it to build another agent with us.', link: { label: 'See how the credit works', to: 'how-we-work#obp' } },
      { q: 'Can we change from hourly to a fixed price later?', a: 'Yes. Many projects are unclear at the start and easy to describe a few weeks later. Once the scope is agreed, we can give you a fixed price for it.' },
      { q: 'How soon can you start?', a: 'A project can start within two weeks of signing. An engineer for your own team can join your daily meeting five business days after you sign.', link: { label: 'See how a project runs', to: 'how-we-work' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the hourly rates of the other firms in this guide come from', lead: 'Both sources are companies that sell engineering work, and neither figure is independently checked. Rokkun’s prices are our own.',
    items: [
      { by: 'A software consultancy, 2026', what: 'Hourly rates of small consultancies and agencies by region. It does not explain how it collected them.' },
      { by: 'A marketplace for remote developers, August 2026', what: 'Median hourly rates of senior developers by region and skill, from its own marketplace.' },
    ],
  },
  enquiry: {
    title: 'Get a price for your project',
    text: 'Describe what you want built or fixed. We will tell you which way of paying fits, and what it is likely to cost.',
    question: 'What should be finished, and by when?',
    example: 'For example: we need one AI engineer for about six weeks, to add a search in our help pages to our product. Our own team does the rest.',
  },
};
