/** Guide "AI agents for business". To check the figures again: gartner.com press release of 25 June 2025 (agentic AI projects), price lists of codingclave.com (April 2026) and factoryjet.com (November 2026), and the guide "AI development cost in India". The table of steps is plain multiplication: 0.95 to the power of 5, 10 and 20. */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI agents for business: uses, limits and cost in India | Rokkun',
    description: 'AI agents for business: how they differ from a chatbot, six uses that work, why they fail, what an AI agent costs in India, and a payback calculator.',
  },
  need: 'AI agents',
  hero: {
    eyebrow: 'Guide',
    title: 'AI agents for business: uses, cost and limits',
    lead: 'An AI agent is given a goal, works through several steps and uses your systems to get there. It suits work with clear rules, many cases a week and a result that a person can check. In India, one for a single task costs about ₹3 lakh to ₹8 lakh to build.',
    button: 'Ask about your process',
    facts: ['For operations, finance and technology heads', 'Prices checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'agent', chapter: 'Agent or chatbot?', eyebrow: 'AI agent vs chatbot', title: 'Chatbot, automation or AI agent: which one do you need?',
      lead: 'Many products are called agents today and are not. Use the simplest of these four that does the job, since each step down this table costs more to build, test and look after.',
      head: ['Tool', 'What it does', 'Example', 'Choose it when'], strong: 0,
      rows: [
        { cells: ['Chatbot', 'Answers questions', '“What is your return policy?”', 'People need information'] },
        { cells: ['Automation', 'Follows fixed rules', 'Copies each web order into the ERP', 'Every case is the same'] },
        { cells: ['AI step in a process', 'Reads or sorts, then rules take over', 'Reads an invoice, a rule posts it', 'Only one step needs judgement'] },
        { cells: ['AI agent', 'Decides which steps to take, and takes them', 'Finds out why an order is late, rebooks it, drafts the reply', 'Cases differ and need several systems'] },
      ],
      note: 'If you can draw the process as a flow chart with no “it depends”, you do not need an agent.',
    },
    {
      type: 'table', id: 'uses', chapter: 'Six uses', eyebrow: 'Agentic AI use cases', title: 'Six uses of AI agents in business, and who should approve',
      lead: 'These uses have clear rules, many cases a week and a result that a person can check. The last column is where we would keep someone in charge, at least for the first months.',
      head: ['Process', 'What the agent does', 'What a person approves'], strong: 0,
      rows: [
        { cells: ['Customer service', 'Looks up the order, finds the cause, prepares a refund or new delivery', 'Refunds over a limit, and upset customers'] },
        { cells: ['Order to cash', 'Turns an email into an order, checks stock and credit', 'New customers and unusual prices'] },
        { cells: ['Procure to pay', 'Matches invoice, order and delivery, and asks about differences', 'Every payment'] },
        { cells: ['Sales', 'Collects facts on a new enquiry and drafts a quote', 'The quote before it is sent'] },
        { cells: ['HR', 'Answers policy questions, prepares letters, books interviews', 'Anything that decides about a person'] },
        { cells: ['IT support', 'Resets access, gathers logs, suggests a fix', 'Changes to live systems'] },
      ],
      note: 'An agent that answers from your manuals or policies also needs a search over those documents. [RAG or fine-tuning](guide-rag-vs-fine-tuning) explains how that works.',
    },
    {
      type: 'table', id: 'steps', chapter: 'Why agents fail', eyebrow: 'Agent reliability', title: 'Why long tasks go wrong: small errors add up at every step',
      lead: 'An agent that gets each step right 95% of the time sounds good. Over ten steps, only 60% of its cases end well. This is simple arithmetic, for steps that nobody checks.',
      head: ['Each step is right', '5 steps', '10 steps', '20 steps'], strong: 2,
      rows: [
        { cells: ['95% of the time', '77% of cases', '60% of cases', '36% of cases'] },
        { cells: ['98% of the time', '90% of cases', '82% of cases', '67% of cases'] },
        { cells: ['99% of the time', '95% of cases', '90% of cases', '82% of cases'] },
      ],
      note: 'So keep the task short, let ordinary software do the exact steps such as sums, and place a check where a mistake would be expensive.',
    },
    {
      type: 'ask', id: 'cancelled', chapter: 'Before you start', eyebrow: 'Avoid a cancelled project', title: 'Six things to settle before you build an AI agent at work',
      lead: 'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, because of rising costs, unclear value or weak controls. These six points deal with all three.', leadSource: 1,
      items: [
        { q: 'Which number should change?', why: 'Hours, days or errors, with the value today. No metric, no build.' },
        { q: 'What may it do alone?', why: 'Write a list: read, draft, send, change, pay. Start with the first two.' },
        { q: 'Which cases go to a person?', why: 'Set limits by amount, by doubt and by type of customer.' },
        { q: 'Does it have its own login?', why: 'With only the rights it needs, so that you can see and stop what it does.' },
        { q: 'What does one case cost?', why: 'An agent may call the model ten times for a single task. Put a limit on it.' },
        { q: 'How will you know that it got worse?', why: 'Test it on the same real cases every week, and after each change.' },
      ],
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'AI agent development cost', title: 'What AI agent development costs in India, by size of task',
      lead: 'The ranges match our guide to [AI development cost in India](guide-ai-implementation-cost-india). Some suppliers list a single-task agent from ₹1 lakh. Check if that includes connections and tests.', leadSource: 2,
      unit: '₹ lakh', max: 60, ticks: [0, 15, 30, 45, 60],
      rows: [
        { name: 'One task, one system', text: 'For example, sorting service requests and drafting replies.', price: '₹3 lakh to ₹8 lakh', time: '3 to 10 weeks', from: 3, to: 8, source: 3 },
        { name: 'A process with several systems', text: 'For example, from an emailed order to the ERP, with approvals.', price: '₹8 lakh to ₹25 lakh', time: '10 to 24 weeks', from: 8, to: 25, source: 3 },
        { name: 'Several agents or teams', text: 'With access rights, a record of every action and central control.', price: '₹25 lakh to ₹60 lakh', time: '5 to 9 months', from: 25, to: 60, source: 3 },
      ],
      notes: [
        { title: 'Monthly costs', text: 'Suppliers list ₹8,000 to ₹50,000 a month for smaller agents and ₹1 lakh or more for several agents working together. It grows with the number of cases.', source: 2 },
        { title: 'Upkeep', text: 'Plan 10% to 30% of the build price a year for tests, new model versions and small changes.', source: 2 },
      ],
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Payback calculator', title: 'Would an AI agent pay back? Try it with one of your tasks', currency: 'INR',
      lead: 'Choose one task and put in your own numbers. The ones shown are an example: a team spends 300 hours a month on a task, and the agent takes over half of that time.',
      fields: [
        { id: 'hours', label: 'Hours spent on the task, a month', help: 'All people together.', value: 300 },
        { id: 'rate', label: 'Cost of one hour, {cur}', help: 'Salary with overheads, divided by hours worked.', value: 450 },
        { id: 'share', label: 'Hours the agent takes over, %', help: 'Leave out approvals and exceptions.', value: 50, max: 100 },
        { id: 'build', label: 'Project cost, {cur}', help: 'With your own team’s time.', value: 600000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Model use, hosting and upkeep.', value: 300000 },
      ],
      example: { big: '14 months', saved: '₹8.1 lakh', net: '₹5.1 lakh', need: '38% of the hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Choose a task with more hours, or use simple automation.',
        need: 'To pay back in two years, it must take over', needValue: '{n}% of the hours', needOver: 'more hours than the task has',
        sentence: 'From the payback calculator: {hours} hours a month on the task, {cur}{rate} an hour, {share}% taken over, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Saved hours count only if people use them for other work or you hire fewer. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From one task to an agent that works every day: read on here',
      lead: 'If you have a task in mind, see how we prove an agent on your own cases. If you still need a budget, use the cost guide. If a pilot is stuck before launch, look for the cause first.',
      items: [
        { name: 'Put AI to work', text: 'We build agents, prove them on real cases and connect them.', to: 'put-ai-to-work' },
        { name: 'AI for recruitment agencies', text: 'The agents for one industry, desk by desk.', to: 'guide-ai-for-recruitment-agencies' },
        { name: 'AI knowledge base for company documents', text: 'When staff only need the right answer, with its source.', to: 'guide-ai-knowledge-base-for-company-documents' },
        { name: 'AI development cost in India', text: 'What each part of a quote pays for.', to: 'guide-ai-implementation-cost-india' },
        { name: 'Why AI pilots fail to reach production', text: 'Five causes, and a go-live check.', to: 'guide-ai-pilots-to-production' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common agent questions',
    items: [
      { q: 'What is the difference between AI agents and agentic AI?', a: 'An AI agent is one piece of software with a job. Agentic AI is the general name for AI that plans and acts in several steps, often with more than one agent. Suppliers use both words loosely, so ask what the system does without a person.' },
      { q: 'Can we build one with a no-code tool?', a: 'For a small internal task, yes, and it is a good way to learn. It becomes hard when the agent needs safe access to your ERP, tests before each change, and a record of what it did.' },
      { q: 'Can an agent work on WhatsApp?', a: 'Yes. Many customers in India prefer it. The agent still needs a connection to your orders or bookings to be of use, and a way to hand the chat to a person. Check the current rules and message prices of WhatsApp Business before you plan the budget.' },
      { q: 'Is it safe to give an agent access to our systems?', a: 'It can be, if its rights are narrow. Give it its own login, let it read before it may write, and keep payments and deletions with people. Be careful with agents that read emails or web pages, since a text can contain hidden instructions.', link: { label: 'See how we secure AI', to: 'cybersecurity-ai-security' } },
      { q: 'Which process should we begin with?', a: 'One with many similar cases, rules that people can explain, and a mistake that is cheap to correct. Sorting requests, matching invoices and preparing quotes are common first choices.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures on AI agents and prices here come from', lead: 'The share of cancelled projects is a forecast. Prices are what suppliers publish about themselves, and nobody has checked them independently. Use them as a guide.',
    items: [
      { by: 'Gartner, 25 June 2025', what: 'Press release: over 40% of agentic AI projects will be canceled by end of 2027.' },
      { by: 'Suppliers in India', what: 'Price lists for AI agents, April and November 2026: build prices, monthly costs and yearly upkeep.' },
      { by: 'Suppliers in India', what: 'The price lists behind our guide “AI development cost in India”, 2026. Ranges are our summary.' },
    ],
  },
  enquiry: {
    title: 'Ask about your process',
    text: 'Describe one task from start to finish. We will tell you if it needs an agent, a simple automation or neither.',
    question: 'Which task is it, and which systems does it touch?',
    example: 'For example: customers email orders as PDF. Two people type them into SAP and check stock and credit.',
  },
};
