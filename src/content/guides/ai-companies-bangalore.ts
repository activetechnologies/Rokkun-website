/** Guide "AI companies in Bangalore". The phrases (AI companies, AI development company, AI agent development company in Bangalore) were chosen by Akshay on 30 Dec 2026. To check the figures again: clutch.co/in/developers/artificial-intelligence/bengaluru (pages 4, 5 and 6 of the list, and the page for generative AI: 131 different companies without us; 102 show a rate, 24 under US$25, 49 at US$25 to 49, 19 at US$50 to 99, 10 at US$100 or more; 111 show a smallest project, 37 at US$1,000, 68 up to US$5,000, 88 up to US$10,000), yourstory.com on the Bengaluru Innovation Report 2026 and on the report on capability centres (November 2026), kaam.work/blog/india-tech-salary-report and atr-blog.pages.dev/ai-engineer-hiring-bangalore-2026 (pay, days to hire), codingclave.com/guides/ai-voice-agent-development-india-2026 (voice agents), and the guide "AI development cost in India". Our own prices: src/content/site/prices.ts. Never call Bengaluru our headquarters, and do not say "three offices" on every page (Akshay, 30 Dec 2026). */
import type { GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI companies in Bangalore: prices, how to choose | Rokkun',
    description: 'Which kind of AI company in Bangalore builds for others, what an AI development company charges, prices for AI agents, and what to check on a first visit.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'AI companies in Bangalore: prices and how to choose',
    lead: 'We read 131 profiles of AI companies that take on projects in Bangalore. Of those that show a rate, about half ask US$25 to US$49 an hour. Six in ten accept a project of US$5,000. Find out first whether a company builds for others at all.',
    leadSource: 1,
    button: 'Ask about your project',
    facts: ['For companies with about 50 to 1,000 people', 'Prices checked on 30 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'kinds', chapter: 'Four kinds', eyebrow: 'Who is who', title: 'Four kinds of AI companies in Bangalore, and who builds for you',
      lead: 'A state report counts 799 AI startups in the city, and Karnataka has 1,088 technology centres of large groups. Many of these names will never take on your project.', leadSource: 2,
      head: ['Kind of company', 'What it sells', 'Go there when'], strong: 0,
      rows: [
        { cells: ['A startup with its own product', 'A licence for that product, with some set-up', 'The product already does your task. Ask for a trial on your own data'] },
        { cells: ['The technology centre of a large group', 'Nothing to you. It works for its own group', 'You are looking for a job'] },
        { cells: ['A small AI agency', 'Chatbots, voice agents and automations, often built on ready-made tools', 'The task is small, and you can live with it stopping for a day'] },
        { cells: ['An AI development company', 'Software built for you and connected to your systems, with tests and support', 'Several systems are involved, or a mistake costs money'] },
      ],
      note: 'This grouping is our own. We are the fourth kind, so read the table with that in mind.',
    },
    {
      type: 'bars', id: 'price', chapter: 'Hourly rates', eyebrow: 'AI development company rates', title: 'What an AI development company in Bangalore charges per hour',
      lead: 'These are the rates that 102 companies show in one large directory. A low rate says little on its own, because the number of hours decides what you pay in the end.', leadSource: 1,
      unit: '% of companies', max: 60, ticks: [0, 15, 30, 45, 60],
      rows: [
        { name: 'Under US$25', text: 'Ask to see an AI system of theirs that is in daily use.', price: '24% of companies', from: 0, to: 24, source: 1 },
        { name: 'US$25 to US$49', text: 'The most common price in the city.', price: '48% of companies', from: 0, to: 48, source: 1 },
        { name: 'US$50 to US$99', text: 'Our AI engineers are in this group, at US$50 to US$75.', price: '19% of companies', from: 0, to: 19, source: 1 },
        { name: 'US$100 or more', text: 'Ask what you pay for: a rare skill, or an office abroad.', price: '10% of companies', from: 0, to: 10, source: 1 },
      ],
      notes: [
        { title: 'The smallest project they accept', text: 'Of 111 companies that say so, 61% accept a project of US$5,000 and 79% one of US$10,000. Below that, look for a freelancer or a ready-made tool.', source: 1 },
        { title: 'From an hourly rate to a budget', text: 'For the price of a whole project in rupees, and for what you pay every month after launch, see [AI development cost in India](guide-ai-implementation-cost-india).' },
      ],
    },
    {
      type: 'table', id: 'agents', chapter: 'AI agents', eyebrow: 'AI agent development', title: 'What an AI agent development company in Bangalore charges',
      lead: 'The word agent covers anything from a chatbot to software that changes orders by itself. Name the one you mean, and the quotes you get can be compared with each other.',
      head: ['What you ask for', 'Usual price', 'What to agree on first'], strong: 1,
      rows: [
        { cells: ['An agent for one task, such as sorting requests and drafting replies', '₹3 lakh to ₹8 lakh', 'Who checks its work in the first month'], sources: [3] },
        { cells: ['A voice agent for simple calls in one language', '₹2 lakh to ₹4 lakh', 'When it hands the call to a person'], sources: [4] },
        { cells: ['A voice agent connected to your CRM', '₹5 lakh to ₹9 lakh', 'The price per minute. One supplier lists ₹4 to ₹12 with Indian speech tools'], sources: [4] },
        { cells: ['An agent that works across several systems', '₹8 lakh to ₹25 lakh', 'What it may do alone, and what a person approves'], sources: [3] },
      ],
      note: 'Not sure that you need an agent? Our guide to [AI agents for business](guide-ai-agents-for-business) shows when a simple automation is enough.',
    },
    {
      type: 'ask', id: 'visit', chapter: 'On a first visit', eyebrow: 'Meet them in person', title: 'Six things to check when you visit an AI company in Bangalore',
      lead: 'If you are in the city too, use it. An hour at their office shows you things that no proposal will, and a company that has nothing to hide will be glad to have you over.',
      items: [
        { q: 'Meet the engineers who would do your work', why: 'Ask each one what they built last. If you only meet sales people, ask why.' },
        { q: 'See a system that is running today', why: 'A real one, with the client’s names hidden. A demo made for you proves little.' },
        { q: 'Ask to see its mistakes', why: 'A team that runs AI every day keeps a list of wrong answers and knows the rate.' },
        { q: 'Bring 20 real cases', why: 'Let them say on the spot which ones AI will get wrong. Good engineers will find some.' },
        { q: 'Ask who takes over if someone leaves', why: 'Engineers change jobs. At least two people should know your system.' },
        { q: 'Read the page on ownership', why: 'Code, instructions and data should be yours once you have paid.' },
      ],
    },
    {
      type: 'table', id: 'hire', chapter: 'Hire or buy', eyebrow: 'Your own team or a company', title: 'Hire an AI engineer in Bangalore, or give the project to a company?',
      lead: 'Bangalore pays AI engineers more than Hyderabad, Pune, Chennai or Delhi do. Hiring makes sense when you have work for years, and it takes longer than most first projects can wait.', leadSource: 5,
      head: ['Topic', 'Your own engineer', 'A company'], strong: 0,
      rows: [
        { cells: ['Cost', '₹22 lakh to ₹38 lakh a year with three to five years of experience, ₹40 lakh to ₹68 lakh for a senior', 'From ₹3 lakh for one task, then upkeep'], sources: [5, 3] },
        { cells: ['Until work starts', 'About 48 days to find a senior engineer, and then the notice period', 'Ask for a start date in writing, with the names of the people'], sources: [6] },
        { cells: ['Skills', 'One person rarely covers data, AI, connections and testing', 'Several people, each for a part of the time'] },
        { cells: ['Afterwards', 'The knowledge stays with you for as long as the person does', 'You need documents, a handover and a support contract'] },
      ],
      note: 'Many companies do both: a partner builds the first system, and they hire once it is worth looking after full time.',
    },
    {
      type: 'table', id: 'rokkun', chapter: 'Where we fit', eyebrow: 'Rokkun in Bangalore', title: 'When Rokkun is the right AI company for you, and when not',
      lead: 'We build AI agents, software and digital twins for growing companies. You can meet our engineers in Bengaluru, and we also work out of London and the San Francisco Bay Area.',
      head: ['Talk to us when', 'Look elsewhere when'], even: true,
      rows: [
        { cells: ['You have 50 to 1,000 people and one costly task', 'You want the lowest hourly rate in the city'] },
        { cells: ['The AI has to work with your ERP, CRM or machines', 'A ready-made chatbot on your website is all you need'] },
        { cells: ['You want a fixed price from ₹10 lakh, or smaller work by the hour', 'Your whole budget is under ₹3 lakh'] },
        { cells: ['You want to see it work on your own cases before you pay for the full build', 'You need it live next week'] },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From a list of names to a first project: where to go from here',
      lead: 'If you have a task in mind, see how we build an agent and prove it on real cases. If you do not know yet where AI would pay back, start with the strategy or with our overview.',
      items: [
        { name: 'Put AI to work', text: 'We build agents, prove them on real cases and connect them.', to: 'put-ai-to-work' },
        { name: 'AI transformation company in India', text: 'What Rokkun does, from the first use case to daily use.', to: 'ai-transformation-india' },
        { name: 'AI consulting services', text: 'An AI strategy in about 4 to 6 weeks that shows where AI pays back first.', to: 'ai-strategy' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common questions',
    items: [
      { q: 'Which AI companies in Bangalore build AI agents for businesses?', a: 'Look among the small agencies and the AI development companies, since the others sell their own product or work for one group. Rokkun is one of the development companies. For any name on your list, ask to see an agent that a client uses every day.' },
      { q: 'Which AI consulting company in Bangalore suits a mid-sized company?', a: 'One that will start with a single task, gives you the same people from the first call to the launch, and has worked with companies of your size. Ask for two such clients. Large consulting firms are built for larger budgets.' },
      { q: 'How much does an AI development company in Bangalore charge?', a: 'About half of those that show a rate ask US$25 to US$49 an hour. A project for one task usually costs ₹3 lakh to ₹8 lakh, and one that connects several systems ₹8 lakh to ₹25 lakh, both for India as a whole. GST usually comes on top.', link: { label: 'See prices by project', to: 'guide-ai-implementation-cost-india' } },
      { q: 'What does Rokkun charge?', a: 'AI engineers cost US$50 to US$75 an hour, booked by the day. A project with a fixed price starts at ₹10 lakh in India.', link: { label: 'See all our prices', to: 'guide-software-development-rates' } },
      { q: 'Does the company have to be in the same city?', a: 'No. Most of the work happens on a screen. Being close helps twice: when you choose the company, and when engineers need to watch how your people work.' },
      { q: 'I am looking for a job or an internship in AI. Can I apply to you?', a: 'Yes. Our open jobs are on the careers page, with what each one asks for. Please apply there, because the form on this page goes to the people who answer clients.', link: { label: 'See open jobs', to: 'careers' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the rates, prices and salaries in this guide come from', lead: 'Companies write their own profiles, and nobody checks the rates in them. We read part of the directory and left our own profile out, so treat the shares as a rough picture.',
    items: [
      { by: 'A business directory', what: 'Profiles of 131 AI companies that serve Bengaluru, out of 519 listed, seen in November and December 2026. The counts are ours.' },
      { by: 'Government of Karnataka and research firms', what: 'Bengaluru Innovation Report 2026 (AI startups) and a report on technology centres in Karnataka, both November 2026.' },
      { by: 'Suppliers in India', what: 'Price lists published between April and November 2026. The ranges are the ones in our guides to AI costs and AI agents.' },
      { by: 'A software supplier in India', what: 'Guide to voice agent prices, May 2026. These are the author’s estimates.' },
      { by: 'A job site in India', what: 'Technology salary report for five cities, updated in June 2026. Pay without company shares, and without service companies.' },
      { by: 'A newsletter on AI hiring', what: 'Hiring AI engineers in Bangalore, June 2026. The 48 days are what recruiters told its authors.' },
    ],
  },
  enquiry: {
    title: 'Ask about one task',
    text: 'Tell us which task costs your team the most time. We will say what it takes, and whether you need a company for it.',
    question: 'Which task is it, and who does it today?',
    example: 'For example: we are a distributor in Peenya with 120 people. Five of them answer the same questions about orders on WhatsApp all day.',
  },
};
