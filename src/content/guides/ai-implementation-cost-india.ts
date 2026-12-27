/** Guide "AI implementation cost in India". To check the figures again: buildfastwithai.com/blogs/ai-deployment-cost-india, codingclave.com/blog/ai-agents-for-indian-business-2026, ecorpit.com/ai-app-development-cost-india-2026, dev.to/secuodsoft (cost breakdown), opsiocloud.com/in/knowledge-base/how-much-does-ai-cost-for-business, PIB release 2190655 (DPDP Rules). */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI development cost in India 2026: prices by project | Rokkun',
    description: 'AI development and implementation cost in India in 2026: prices by size of project, what a quote pays for, monthly costs and a payback calculator.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'AI development cost in India',
    lead: 'AI for one task costs about ₹3 lakh to ₹8 lakh in India. A system that works across several steps and connects to your software costs ₹8 lakh to ₹25 lakh. Running a connected system then costs ₹20,000 to ₹2 lakh a month.',
    leadSource: 1,
    button: 'Ask about your project',
    facts: ['For founders, finance and operations heads', 'Prices checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'price', chapter: 'Prices by size', eyebrow: 'AI development cost in India', title: 'AI project prices in India, from one task to your own model',
      lead: 'We compared price lists that Indian suppliers published in 2026 and left out the lowest and highest offers. Our own fixed-price projects start at US$10,000, about ₹9.3 lakh. GST is usually charged on top.',
      unit: '₹ lakh', max: 100, ticks: [0, 25, 50, 75, 100],
      rows: [
        { name: 'One task', text: 'For example, reading invoices or answering common customer questions. Uses a ready-made model and clean data.', price: '₹3 lakh to ₹8 lakh', time: '3 to 10 weeks', from: 3, to: 8, source: 1 },
        { name: 'Several steps, connected to your systems', text: 'For example, from enquiry to quote, with your ERP or CRM and approvals by people.', price: '₹8 lakh to ₹25 lakh', time: '10 to 24 weeks', from: 8, to: 25, source: 1 },
        { name: 'Several teams, or an AI product', text: 'Many tools and users, with access rights, records of every action and a design made for it.', price: '₹25 lakh to ₹60 lakh', time: '5 to 9 months', from: 25, to: 60, source: 1 },
        { name: 'A model of your own', text: 'Trained on your data, for work that ready-made models do badly.', price: '₹60 lakh to ₹1 crore or more', time: '8 to 14 months', from: 60, to: 100, source: 1 },
      ],
      notes: [
        { title: 'Off-the-shelf tools cost far less', text: 'An AI assistant on subscription costs from a few hundred to several thousand rupees per user a month. If one already does the job, buy it. Build when the work depends on your own data, rules or systems.', source: 2 },
        { title: 'Inspection by camera is priced separately', text: 'One supplier lists ₹8 lakh to ₹15 lakh for a small computer vision project and ₹35 lakh to ₹80 lakh for a large one. Lighting, cameras and labelled pictures of defects decide where you land. Our [cameras on moulding presses](case-press-monitoring) helped to cut defective parts from 15% to 11% within six months.', source: 3 },
      ],
    },
    {
      type: 'table', id: 'parts', chapter: 'What you pay for', eyebrow: 'What a quote covers', title: 'What the money in an AI quote pays for, part by part',
      lead: 'The model is only about a third of the work. The shares are one supplier’s published estimate, and the last column applies them to a project with a price of ₹15 lakh.', leadSource: 3,
      head: ['Part of the work', 'What it covers', 'Share of the cost', 'In a ₹15 lakh project'], strong: 3,
      rows: [
        { cells: ['Understanding the job', 'How the work is done today, what good looks like, and the number to improve', '10% to 15%', '₹1.5 lakh to ₹2.3 lakh'] },
        { cells: ['Preparing the data', 'Finding, cleaning and labelling it', '20% to 25%', '₹3 lakh to ₹3.8 lakh'] },
        { cells: ['The AI itself', 'Choosing a model, instructions, rules and improvement', '25% to 35%', '₹3.8 lakh to ₹5.3 lakh'] },
        { cells: ['Connecting your systems', 'ERP, CRM, email, WhatsApp, logins and access rights', '20% to 30%', '₹3 lakh to ₹4.5 lakh'] },
        { cells: ['Testing', 'Accuracy on real cases, security, and what happens when it is wrong', '10% to 15%', '₹1.5 lakh to ₹2.3 lakh'] },
        { cells: ['Going live', 'Set-up, training and support in the first weeks', '5% to 10%', '₹0.8 lakh to ₹1.5 lakh'] },
      ],
      note: 'If a quote has no line for data, connections or testing, ask where that work is. It has either been left out or left to you.',
    },
    {
      type: 'table', id: 'running', chapter: 'Monthly costs', eyebrow: 'Running costs', title: 'What you pay every month after the launch, and how to save',
      lead: 'Suppliers quote ₹20,000 to ₹2 lakh a month for a system connected to your software, and less for a single small task. Ask for each of these five lines separately in a quote.', leadSource: 1,
      head: ['Line', 'What drives it', 'How to keep it low'], strong: 0,
      rows: [
        { cells: ['Model use', 'You pay for the text sent in and out, often in US dollars', 'Use a small model for easy cases and a large one for hard ones. Keep 10% to 20% spare for exchange rates and growth'], sources: [2] },
        { cells: ['Hosting and storage', 'Users, documents and how long you keep records', 'Start small. Set a rule for deleting old data'] },
        { cells: ['Checking the answers', 'Someone reviews a sample every week', 'Test automatically against a fixed set of real cases'] },
        { cells: ['Upkeep', '10% to 25% of the build cost a year', 'Agree what it includes: fixes, new model versions, small changes'], sources: [1] },
        { cells: ['Your own people', 'Approvals and exceptions take time', 'Count these hours. They are often missing from the business case'] },
      ],
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Payback calculator', title: 'When does it pay back? Work it out for one of your tasks', currency: 'INR',
      lead: 'Use one task that your team does every day and put in your own numbers. The ones shown are an example: 400 hours a month, of which the AI takes over half of the work.',
      fields: [
        { id: 'hours', label: 'Hours spent on the task, a month', help: 'All people together.', value: 400 },
        { id: 'rate', label: 'Cost of one hour, {cur}', help: 'Salary with overheads, divided by hours worked.', value: 400 },
        { id: 'share', label: 'Hours the AI takes over, %', help: 'Leave out the time people need for checking and exceptions.', value: 50, max: 100 },
        { id: 'build', label: 'Project cost, {cur}', help: 'With your own team’s time.', value: 1000000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Model use, hosting and upkeep.', value: 400000 },
      ],
      example: { big: '21 months', saved: '₹9.6 lakh', net: '₹5.6 lakh', need: '47% of the hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Choose a task with more hours, or start with an off-the-shelf tool.',
        need: 'To pay back in two years, it must take over', needValue: '{n}% of the hours', needOver: 'more hours than the task has',
        sentence: 'From the payback calculator: {hours} hours a month on the task, {cur}{rate} an hour, {share}% taken over, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Saved hours count only if people use them for other work or you hire fewer. Faster replies and fewer mistakes come on top. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'table', id: 'drivers', chapter: 'Why quotes differ', eyebrow: 'What changes the cost', title: 'Why one AI quote is five times as high as another one',
      lead: 'Two suppliers can quote ₹3 lakh and ₹15 lakh for the same sentence in an email. These five points usually explain the difference. This part is our own view, without a source.',
      head: ['Point', 'Costs less when', 'Costs more when'], strong: 0,
      rows: [
        { cells: ['The data', 'It is in one system, in digital form', 'It is in scans, chats and personal spreadsheets'] },
        { cells: ['The systems', 'They have an interface (API) that others can use', 'They are old or closed, so someone has to build a bridge'] },
        { cells: ['A wrong answer', 'A person sees it before it matters', 'It goes straight to a customer, a payment or a patient'] },
        { cells: ['Languages', 'English only', 'Several Indian languages, mixed in one message or spoken'] },
        { cells: ['Where it runs', 'In a public cloud service', 'On your own servers, because data may not leave'] },
      ],
      note: 'If the AI has to act in several systems, read what [AI agents](guide-ai-agents-for-business) cost and where they fail. If data may not leave, see [private and sovereign AI](private-and-sovereign-ai).',
    },
    {
      type: 'ask', id: 'quote', chapter: 'Questions to ask', eyebrow: 'Comparing suppliers', title: 'What to ask every AI supplier before you compare the prices',
      lead: 'Send them to every supplier on your list, us included, and compare the answers side by side. A clear answer to the third question tells you more than any demonstration.',
      items: [
        { q: 'Which number will improve, and what is it today?', why: 'Without a starting value, nobody can tell whether it worked.' },
        { q: 'Will you test it on our own cases before the full build?', why: '20 to 50 real cases show more than any demo.' },
        { q: 'How often is it wrong, and what happens then?', why: 'Ask for the error rate and for the step where a person takes over.' },
        { q: 'What will we pay a month at three times the volume?', why: 'Model use grows with every request.' },
        { q: 'Who owns the code, the instructions and the data?', why: 'You should be able to move to another supplier.' },
        { q: 'Can we change the model later?', why: 'Prices and quality change several times a year.' },
        { q: 'Where is our data stored, and is it used for training?', why: 'Get the answer in the contract.' },
        { q: 'What would you leave out to halve the price?', why: 'A good supplier can name the smallest useful first step.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From the cost of AI to a decision: where to go from here', lead: 'If a trial is already running, check it against the five causes of failure before you pay for more. If you have not chosen a task yet, begin with where AI would pay back first.',
      items: [
        { name: 'Why AI pilots fail to reach production', text: 'Five causes, and a check to run before you go live.', to: 'guide-ai-pilots-to-production' },
        { name: 'AI consulting services', text: 'An AI strategy in about 4 to 6 weeks that shows where AI pays back first.', to: 'ai-strategy' },
        { name: 'AI transformation company in India', text: 'What Rokkun does, from the first use case to daily use.', to: 'ai-transformation-india' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common cost questions',
    items: [
      { q: 'What can we get for under ₹5 lakh?', a: 'One clear task with clean data and a person who checks the result. Good examples are sorting enquiries, reading one type of invoice, or searching your own documents. Leave out the connection to every other system until the first task works.' },
      { q: 'How much does an AI chatbot cost in India?', a: 'Published prices run from about ₹3 lakh to ₹8 lakh for a small business. The price rises when the chatbot has to look up orders, take payments or speak several languages, because each of those needs a connection and tests.' },
      { q: 'Is it cheaper to hire our own AI engineers?', a: 'It can be, if you have work for them for years. For a first project you also need someone for data, connections and testing, and one person rarely covers all of it. Many companies build the first system with a partner and hire while it runs.' },
      { q: 'Does the data protection law add cost?', a: 'Yes, if the AI uses personal data. The Digital Personal Data Protection Rules were notified in November 2025 with 18 months to comply, which ends in May 2027. Plan for clear notices, access control, records and deletion from the start. Adding them later costs more.' },
      { q: 'What does Rokkun charge?', a: 'A project with a fixed price starts at US$10,000, about ₹9.3 lakh. A smaller task is billed by the hour: US$50 to US$75 for an AI engineer and US$35 to US$50 for any other engineer, for at least one day of 8 hours. Before a full build we test the idea on your own cases, so you see early whether it is worth the money.', link: { label: 'See all our prices', to: 'guide-software-development-rates' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the AI prices and the rules in this guide come from', lead: 'Suppliers’ prices are their own estimates and are not independently checked. We found no independent survey of AI project prices in India, so treat the ranges as a guide.',
    items: [
      { by: 'Suppliers in India', what: 'Four price lists published between April and September 2026. Ranges are our summary.' },
      { by: 'A cloud services supplier in India', what: 'AI cost guide for businesses, June 2026: subscription prices and the buffer for exchange rates.' },
      { by: 'A software supplier in India', what: 'Cost shares by type of work and prices for computer vision, 2026. The rupee amounts in the table are our calculation.' },
      { by: 'Press Information Bureau, Government of India', what: 'Digital Personal Data Protection Rules, 2025, notified on 14 November 2025, with eighteen months for phased compliance.' },
    ],
  },
  enquiry: {
    title: 'Get a price for your project',
    text: 'Describe the task and how your team does it today. We will tell you what it takes and whether a ready-made tool is enough.',
    question: 'Which task is it, and who does it today?',
    example: 'For example: four people type 2,000 supplier invoices a month into our ERP. We want AI to read them.',
  },
};
