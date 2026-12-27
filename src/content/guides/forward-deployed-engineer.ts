/** Guide "What does a forward deployed engineer do?". To check the figures again: reveliolabs.com/news/tech/forward-deployed-engineer-jobs-salary (22 December 2026), bloomberry.com analysis of 1,000 forward deployed engineer jobs (January 2026), landed.jobs and buildfastwithai.com on salaries in India (July and October 2026). */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Forward deployed engineer: role, skills, salary in India | Rokkun',
    description: 'Forward deployed engineer: roles and responsibilities, skills, salary in India, the difference from a solutions engineer, and when a startup needs one.',
  },
  need: 'Forward deployed engineering',
  hero: {
    eyebrow: 'Guide',
    title: 'Forward deployed engineer: role and salary in India',
    lead: 'A forward deployed engineer makes your product run inside a customer’s systems: they connect data, write code and stay until people use it. In India, the middle half of reported packages is ₹16 lakh to ₹42 lakh a year.',
    button: 'Ask about your rollout',
    facts: ['For founders, CTOs and heads of customer success', 'Checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'week', chapter: 'What they do', eyebrow: 'Roles and responsibilities', title: 'What a forward deployed engineer does from signing to renewal',
      lead: 'The job changes as the customer moves on, and only part of it is writing code. If your open position covers one of these rows alone, another job title will find better people.',
      head: ['Stage', 'What they do', 'What you have at the end'], strong: 0,
      rows: [
        { cells: ['Before the contract', 'Check if the product fits the customer’s systems and data', 'A plan without surprises'] },
        { cells: ['Set-up', 'Install in the customer’s cloud, connect sign-in, pass the security review', 'A running version that IT accepts'] },
        { cells: ['Connection', 'Write connectors to ERP, CRM or data warehouse, and clean the data', 'The product with real data'] },
        { cells: ['First users', 'Sit with them, watch, and fix what slows them down', 'People who use it every day'] },
        { cells: ['After launch', 'Measure results, and tell the product team what every customer needs', 'A renewal, and a better product'] },
      ],
    },
    {
      type: 'table', id: 'roles', chapter: 'Compare the roles', eyebrow: 'FDE and other roles', title: 'Forward deployed engineer, solutions engineer or consultant?',
      lead: 'The titles overlap, and companies use them loosely. Ask two questions about a role: does the person write code that stays in use, and do they answer for the result?',
      head: ['Role', 'Main job', 'Writes code that stays', 'Works until'], strong: 0,
      rows: [
        { cells: ['Forward deployed engineer', 'Makes the product work at one customer', 'Yes', 'The customer has a result'] },
        { cells: ['Solutions engineer', 'Shows the buyer that the product fits', 'Mostly demos', 'The contract is signed'] },
        { cells: ['Implementation consultant', 'Sets up the product with its own options', 'Rarely', 'It goes live'] },
        { cells: ['Customer success manager', 'Looks after use and renewal', 'No', 'The next renewal'] },
        { cells: ['Product engineer', 'Builds features for every customer', 'Yes', 'The feature is released'] },
      ],
    },
    {
      type: 'stats', id: 'market', chapter: 'The job market', eyebrow: 'Demand', title: 'Why forward deployed engineers are hard to hire right now',
      lead: 'Companies that sell AI now put engineers at the customer until it is in daily use. Many of them want the same few people, who can both write code and calm down a customer.',
      items: [
        { value: '7,500+', text: 'new job posts worldwide in October 2026. In January 2025 there were fewer than 150 (source 1).' },
        { value: '9 years', text: 'of work experience is the average among people in the role (source 1).' },
        { value: '68%', text: 'of 1,000 job posts studied in January 2026 ask for travel, and 47% ask for skill in dealing with customers (source 2).' },
      ],
    },
    {
      type: 'bars', id: 'salary', chapter: 'Salaries in India', eyebrow: 'Forward deployed engineer salary', title: 'What a forward deployed engineer earns in India, per year',
      lead: 'Figures for India are thin. One recruiter found that only about 4% of the job posts name a salary, so take these as a direction. Taxes, equipment and office come on top.', leadSource: 3,
      unit: '₹ lakh a year', max: 60, ticks: [0, 15, 30, 45, 60],
      rows: [
        { name: 'Middle half of reported packages', text: 'The median is about ₹17.6 lakh, with bonus and shares where people gave them.', price: '₹16 lakh to ₹42 lakh', time: 'October 2026', from: 16, to: 42, source: 3 },
        { name: 'Middle half in Bengaluru, another salary site', text: 'The average there is about ₹17 lakh.', price: '₹11 lakh to ₹36 lakh', time: 'July 2026', from: 11, to: 36, source: 4 },
        { name: 'One growing startup in Bengaluru', text: 'A single job post for 3 to 8 years of experience.', price: '₹25 lakh to ₹50 lakh', time: 'October 2026', from: 25, to: 50, source: 3 },
      ],
      notes: [
        { title: 'For comparison, the United States', text: 'Job posts there name $193,000 a year on average, against $150,000 for a software engineer.', source: 1 },
        { title: 'The cost that founders forget', text: 'Hiring takes months, and the first customers of a new engineer teach them your product. Until then your own senior engineers do the job.' },
      ],
    },
    {
      type: 'check', id: 'need', chapter: 'Do you need one?', eyebrow: 'Founder’s check', title: 'Does your startup need a forward deployed engineer right now?',
      lead: 'Tick what has been true in the last three months. The result tells you whether to wait, to share the work in your team, to get help for one rollout, or to hire someone for good.',
      items: [
        { text: 'A signed customer has waited over a month to go live', help: 'For set-up, data or security.', gap: 'Going live is quick today. Keep measuring the days from signing to first use.' },
        { text: 'Our core engineers are on customer calls every week', help: 'And the roadmap slips.', gap: 'Your team still has time for the roadmap. Count the hours spent on customers.' },
        { text: 'Customers want it in their own cloud or network', help: 'Or ask for a security review.', gap: 'No customer needs its own installation. Expect it with the first large one.' },
        { text: 'Each customer needs a connection to another system', help: 'Such as SAP, Salesforce or a data warehouse.', gap: 'Standard connections are enough so far. Write down each request for a new one.' },
        { text: 'One customer is worth more than an engineer costs', help: 'Compare a year of revenue with a year of salary.', gap: 'Contracts are still small. Make the set-up simpler before you add people to it.' },
        { text: 'More deployments like this are in the pipeline', help: 'At least three in the next six months.', gap: 'With one or two rollouts ahead, help for a limited time is cheaper than hiring.' },
      ],
      levels: [
        { upTo: 1, title: 'Not now', text: 'Your product team can handle customers. Learn as much as you can from each of them.' },
        { upTo: 3, title: 'Share the work', text: 'Give one engineer two fixed days a week for customers, and write down every step.' },
        { upTo: 5, title: 'Get help for the next rollout', text: 'You need the skill now. A partner can start while you find out if it is a full-time job.' },
        { upTo: 6, title: 'Hire, and bridge the gap', text: 'This is a lasting need. Begin hiring, and cover the customers who are waiting.' },
      ],
      ...checkWords, missing: 'What speaks for waiting', none: 'Nothing on this list speaks for waiting.', sentence: 'From the founder’s check: {n} of {total}. Not true for us: {gaps}.',
    },
    {
      type: 'table', id: 'options', chapter: 'Hire or partner', eyebrow: 'Your options', title: 'Hire, share or bring in a partner: what speaks for each way',
      lead: 'We offer the third option, called [forward deployment engineering](forward-deployment-engineering), so read this with that in mind. Many startups use a partner for the rollouts that wait now, and hire at the same time.',
      head: ['Option', 'Works well when', 'Watch out for'], strong: 0,
      rows: [
        { cells: ['Your own hire', 'Rollouts keep coming, and customers want the same face for years', 'Months of searching, and one person who can fall ill or leave'] },
        { cells: ['An engineer from your team', 'You have one to three customers and learn from each', 'The roadmap slows down, and good engineers may not like the travel'] },
        { cells: ['A partner’s engineers', 'Several customers wait at once, or need skills you lack', 'Agree who owns the code, who talks to the customer, and how knowledge comes back to you'] },
      ],
      note: 'If the gap is in your product and not at the customer, [engineers who join your team](remote-teams) fit better.',
    },
    {
      type: 'ask', id: 'rules', chapter: 'Do it well', eyebrow: 'Working rules', title: 'Six rules that keep customer work from splitting your product',
      lead: 'The danger of this role is ten customers with ten versions of your software. These rules are how we work on deployments for startups, and you can use them with your own team too.',
      items: [
        { q: 'No copy of the product for one customer', why: 'Differences live in settings, extensions and connectors around it.' },
        { q: 'Every connector is written to be used again', why: 'The second customer with SAP should take a fraction of the time.' },
        { q: 'One number per customer', why: 'Agree what should improve, and measure it before and after.' },
        { q: 'Install by script', why: 'If the set-up is a list of clicks, it goes wrong at the third customer.' },
        { q: 'A weekly hour with the product team', why: 'What three customers ask for belongs in the product.' },
        { q: 'A date to hand over', why: 'The customer’s own team should be able to run it.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'Where we can help: customer rollouts, engineers and AI work',
      lead: 'If customers are waiting to go live, begin with the first page: our engineers do the rollout, and you keep the code and the relationship. If the product needs hands, take the others.',
      items: [
        { name: 'Forward deployment engineering', text: 'We deploy your product inside each customer’s systems.', to: 'forward-deployment-engineering' },
        { name: 'Build remote teams', text: 'Engineers in India who work as part of your team.', to: 'remote-teams' },
        { name: 'AI engineering', text: 'Agents, RAG, fine-tuning and tests for your product.', to: 'ai-engineering' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common questions on the role',
    items: [
      { q: 'Which skills does a forward deployed engineer need?', a: 'Solid coding, usually in Python or TypeScript, cloud and data connections, and today some experience with AI models. The rarer half is about people: asking good questions, saying no politely, and explaining a delay to someone who is not technical.' },
      { q: 'Can the work be done remotely?', a: 'A large part of it. Set-up, connectors and tests work well from a distance if the customer gives access. Plan visits for the start, for the first days of use and for difficult meetings. Some customers, such as banks, may insist on more.' },
      { q: 'When is the best time to hire the first one?', a: 'After you have taken a few customers live yourselves. The founders and first engineers learn what goes wrong, and that becomes the job description. If you hire earlier, the new person has nothing to repeat.' },
      { q: 'How do you measure their work?', a: 'By days from signing to first real use, by how many people at the customer use the product after three months, and by how much of the work could be used again. Hours at the customer say little.' },
      { q: 'Who owns the code they write for a customer?', a: 'Settle it in the contract before the first line is written. The usual split: connectors and extensions that can be used again belong to you, and the customer owns their data and settings. When we do the work, you own all of it.' },
      { q: 'Is it the same as consulting?', a: 'It is close, and that is the risk. A consultant is paid for the work at one customer. A forward deployed engineer should make the next deployment shorter. If that does not happen, you are running a service business without having decided to.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the job market and salary figures here come from', lead: 'The role is new and its title is used loosely, so every count depends on what was included. Salaries come from what people and employers chose to report, which may not be typical.',
    items: [
      { by: 'Revelio Labs, 22 December 2026', what: 'Analysis of job posts and careers of forward deployed engineers. Counts are worldwide, salaries are from posts in the United States.' },
      { by: 'Bloomberry, January 2026', what: 'Analysis of 1,000 job posts for forward deployed engineers.' },
      { by: 'A recruitment website, October 2026', what: 'Salaries in India: reported packages from an international salary site, and single job posts. The number of people behind the packages is not given.' },
      { by: 'A training company in India, July 2026', what: 'Summary of salary sites for forward deployed engineers in Bengaluru.' },
    ],
  },
  enquiry: {
    title: 'Ask about your rollout',
    text: 'Tell us what your product does and what holds up the next customer. We will say what we would do first.',
    question: 'What stands between signing and going live?',
    example: 'For example: our first bank wants the product in its own AWS account, and we have never installed it outside ours.',
  },
};
