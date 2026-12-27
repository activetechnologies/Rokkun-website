/** Guide "AI consulting for mid-sized companies in Australia". To check the figures again: team400.ai/blog/2026-04-03-ai-consulting-cost-australia, osher.com.au/ai-consulting-services, aivy.com.au/resources/ai-consulting-costs-australia, rba.gov.au Bulletin November 2025 "Technology Investment and AI", NAB "SME AI adoption" April 2026, OAIC fact sheet APP 1.7 to 1.9 and APP Guidelines chapter 8, ai.gov.au "Guidance for AI Adoption", nsw.gov.au/imaf, business.vic.gov.au Digital Jobs Program, business.qld.gov.au AI Uplift. The cities were asked for by Akshay on 25 Dec 2026. */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI consulting in Australia: cost, rules and cities | Rokkun',
    description: 'AI consulting in Australia for mid-sized companies: prices in A$, the new privacy rule, and what differs in Sydney, Melbourne and Brisbane.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'AI consulting in Australia for mid-sized companies',
    lead: 'Some companies need no AI consultant, and some need only a plan, which costs about A$8,000 to A$60,000. A test on your own data costs A$20,000 to A$60,000, and a system in daily use A$50,000 to A$300,000.',
    leadSource: 1,
    button: 'Ask about your project',
    facts: ['For companies with about 50 to 1,000 people', 'Prices and rules checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'price', chapter: 'Prices in A$', eyebrow: 'AI consulting cost in Australia', title: 'What AI consulting costs in Australia, one step after another',
      lead: 'These are prices that Australian consultancies published in 2026. The steps build on each other, and you can stop after any of them and keep what was made up to that point.',
      unit: 'A$ thousand', max: 300, ticks: [0, 75, 150, 225, 300],
      rows: [
        { name: 'A plan', text: 'Which uses of AI are worth it, in which order, with cost, risk and expected return.', price: 'A$8,000 to A$60,000', time: '1 to 6 weeks', from: 8, to: 60, source: 1 },
        { name: 'A test on your data', text: 'One use built far enough to measure how often it is right. Ends with a decision to go on or stop.', price: 'A$20,000 to A$60,000', time: '2 to 6 weeks', from: 20, to: 60, source: 1 },
        { name: 'One use in daily work', text: 'Connected to your systems, tested, secured, with training and support after launch.', price: 'A$50,000 to A$300,000', time: '6 to 20 weeks', from: 50, to: 300, source: 1 },
      ],
      notes: [
        { title: 'Smaller builds exist', text: 'One consultancy lists document reading and support drafting from A$20,000 to A$60,000, plus A$400 to A$1,500 a month to run. That fits one team with one clear task.', source: 1 },
        { title: 'Hourly rates', text: 'Published rates run from A$200 to A$400 an hour for independent consultants and small firms, and up to A$600 for the largest. Compare the price of the result, because a cheaper hour can take longer.', source: 1 },
      ],
    },
    {
      type: 'stats', id: 'where', chapter: 'Where others are', eyebrow: 'AI in Australian companies', title: 'Where other medium and large companies in Australia are',
      lead: 'The Reserve Bank surveyed 105 mostly medium and large firms from June to August 2025. Most had started with AI, but few of them reported large gains in productivity so far.', leadSource: 2,
      items: [
        { value: 'About two-thirds', text: 'have adopted AI in some form' },
        { value: 'Nearly 40%', text: 'use it very little, mostly assistants for emails and summaries' },
        { value: 'Around 30%', text: 'use it in real processes, such as forecasting or stock' },
        { value: 'Under 10%', text: 'have no plans for it' },
      ],
    },
    {
      type: 'table', id: 'need', chapter: 'Do you need a consultant?', eyebrow: 'Before you hire anyone', title: 'When you need an AI consultant, and when you do not',
      lead: 'Firms told the Reserve Bank that unclear uses and returns, finding skilled people and old systems hold them back. Each of these needs a different kind of help, or none at all.', leadSource: 2,
      head: ['Your situation', 'What to do first', 'What to avoid'], strong: 1,
      rows: [
        { cells: ['Staff want help with emails, notes and documents', 'Buy an assistant, write a one-page policy, train people', 'A consulting project. You do not need one yet'] },
        { cells: ['Many ideas, no agreement on which', 'A short plan that ranks them by value and effort', 'Ten small pilots at once'] },
        { cells: ['One expensive task that everyone can name', 'A test on your own data', 'A long strategy before the test'] },
        { cells: ['A pilot works but nobody uses it', 'Fix the process, access and ownership around it', 'A second pilot with a newer model'] },
        { cells: ['Data is spread over old systems', 'Connect the two or three that the first use needs', 'A two-year data programme before any result'] },
      ],
      note: 'If your pilot is stuck, find the cause first. We list five in [why AI pilots fail to reach production](guide-ai-pilots-to-production).',
    },
    {
      type: 'table', id: 'rules', chapter: 'Rules to know', eyebrow: 'Privacy and AI rules', title: 'What Australian privacy and AI rules ask of your company',
      lead: 'Australia has no single AI law. The Privacy Act already covers most of what matters to a mid-sized company, and one new duty on automated decisions started in December 2026.',
      head: ['Rule', 'What it means', 'What to do'], strong: 0,
      rows: [
        { cells: ['Automated decisions, since 10 December 2026', 'If a computer program uses personal information to make, or substantially support, decisions that significantly affect people, your privacy policy must say so', 'List such programs, bought ones too. Hiring filters, credit checks and personal pricing are typical cases'], sources: [3] },
        { cells: ['Sending personal information abroad', 'Before an overseas team can see it, you must take reasonable steps to protect it. You stay accountable for what they do with it', 'Remove names where you can. Otherwise use a contract with Australian privacy terms, for subcontractors too'], sources: [4] },
        { cells: ['Government guidance for AI adoption', 'Six practices: name who is accountable, understand the impact, manage risks, share information, test and monitor, keep people in control', 'Use it as a checklist for your supplier'], sources: [5] },
      ],
      note: 'This is general information and not legal advice. Ask your lawyer how the Privacy Act applies to your company.',
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Payback calculator', title: 'When does it pay back? Work it out for one of your tasks', currency: 'AUD',
      lead: 'Take one task that your team does every week and put in your own numbers. The ones shown are an example of a task that takes 160 hours a month, about one full-time job.',
      fields: [
        { id: 'hours', label: 'Hours spent on the task, a month', help: 'All people together.', value: 160 },
        { id: 'rate', label: 'Cost of one hour, {cur}', help: 'Pay with super and overheads.', value: 60 },
        { id: 'share', label: 'Hours the AI takes over, %', help: 'Leave out the time people need for checking.', value: 50, max: 100 },
        { id: 'build', label: 'Project cost, {cur}', help: 'With your own team’s time.', value: 60000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Model use, hosting and support.', value: 12000 },
      ],
      example: { big: '16 months', saved: 'A$57,600', net: 'A$45,600', need: '37% of the hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Choose a task with more hours, or buy a ready-made tool.',
        need: 'To pay back in two years, it must take over', needValue: '{n}% of the hours', needOver: 'more hours than the task has',
        sentence: 'From the payback calculator: {hours} hours a month on the task, {cur}{rate} an hour, {share}% taken over, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Saved hours count only if people use them for other work or you hire fewer. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'table', id: 'team', chapter: 'Local or offshore?', eyebrow: 'Who does the work', title: 'Local, offshore or both: who should do which part of it?',
      lead: 'Rokkun’s engineers are in Bengaluru, so read this as the view of an offshore team. For some of the work a local firm is the better choice, and the two can work together.',
      head: ['Work', 'Better done locally', 'Works well from India'], strong: 0,
      rows: [
        { cells: ['Finding the right use', 'Workshops with many people in one room, or on the shop floor', 'Interviews and process reviews by video, with one planned visit'] },
        { cells: ['Building and testing', 'When data may not be seen from abroad', 'When names can be removed or access given inside your own cloud account'] },
        { cells: ['Changing how people work', 'Training and support on site', 'Short video sessions and written guides'] },
        { cells: ['Support', 'When you need someone in the building', 'When remote support is enough. Bengaluru is five and a half hours behind Sydney in summer, so your afternoon is our morning'] },
      ],
      note: 'If you want engineers for longer than one project, see how [a remote team in India](remote-teams) works as part of yours.',
    },
    {
      type: 'table', id: 'cities', chapter: 'Sydney, Melbourne, Brisbane', eyebrow: 'By city', title: 'AI consulting in Sydney, Melbourne and Brisbane: what differs',
      lead: 'The same privacy rules apply in all three. What changes is the state support you may get, mostly for manufacturers, and the hours you share with a team in India.',
      head: ['City', 'When it is 9 AM in Bengaluru', 'State support for new technology'], strong: 0,
      rows: [
        { cells: ['Sydney', '2:30 PM in summer, 1:30 PM in winter', 'New South Wales plans a second round of its manufacturing technology fund for early 2027, with A$5 million in grants. In the first round, work done outside the state had to be justified, so ask before you choose a supplier'], sources: [7] },
        { cells: ['Melbourne', '2:30 PM in summer, 1:30 PM in winter', 'Victoria pays for six-week courses, AI and data among them, for staff of manufacturers and builders with fewer than 200 employees. The last round starts in February 2027'], sources: [8] },
        { cells: ['Brisbane', '1:30 PM all year, because Queensland does not change its clocks', 'Queensland ran an AI trial for manufacturers with services worth up to A$250,000 each. It closed on 6 November 2026, so watch for a new round'], sources: [9] },
      ],
      note: 'Checked on 25 December 2026. Programmes open and close quickly, so confirm the dates with the state before you plan around one.',
    },
    {
      type: 'ask', id: 'quote', chapter: 'Questions to ask', eyebrow: 'Choosing a consultant', title: 'Questions for an AI consultant, and what the answers tell you',
      lead: 'Ask everyone on your list the same questions, us included. The answers show who will do the work, what you will own at the end and whether you can stop after the first test.',
      items: [
        { q: 'Who will do the work, by name?', why: 'Meet them before you sign. The person who sells is often someone else.' },
        { q: 'What did your last project change, in numbers?', why: 'Ask for the value before and after, and how it was measured.' },
        { q: 'What would you advise us not to do?', why: 'A consultant who likes every idea is selling hours.' },
        { q: 'Do you earn from the software you recommend?', why: 'Commissions and partner deals should be disclosed.' },
        { q: 'Can we stop after the test?', why: 'Each step should be useful without the next one.' },
        { q: 'Who outside Australia can see our data?', why: 'Ask for subcontractors, support teams and model providers.' },
        { q: 'What do we own at the end?', why: 'Code, instructions, test cases and documents.' },
        { q: 'Who runs it in a year?', why: 'Your team should be able to, or know what support costs.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'Plan your first step with AI: three pages that help you begin', lead: 'If you have many ideas and no order, begin with a strategy. If a trial is stuck, look for the cause. If you know what to build and lack the people, look at a remote team.',
      items: [
        { name: 'AI consulting services', text: 'Our 4 to 6 week AI strategy engagement that ends in an investment decision.', to: 'ai-strategy' },
        { name: 'Why AI pilots fail to reach production', text: 'Five causes, and a check to run before you go live.', to: 'guide-ai-pilots-to-production' },
        { name: 'Build remote teams', text: 'AI engineers in India who work as part of your team.', to: 'remote-teams' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Questions mid-sized companies ask',
    items: [
      { q: 'Are we big enough for AI consulting?', a: 'You are if one task costs you far more than the project. In a company of 80 people, a team of three who type orders all day can be reason enough. If you cannot name such a task, start with an assistant on subscription.' },
      { q: 'How long until something is in use?', a: 'With one clear task, three to six months from the first talk to daily use is realistic. Most of that goes into data, connections and testing. Approval by your own IT and legal teams can add weeks, so involve them at the start.' },
      { q: 'Do small and mid-sized companies in Australia really use AI?', a: 'Yes. In a bank survey of about 670 firms at the end of 2025, 42% used AI, 14% planned to and 44% did not. Using it in one task is common. Changing a whole process with it is still rare.' },
      { q: 'Do you work with companies in Sydney, Melbourne and Brisbane?', a: 'Yes. Our engineers work from Bengaluru, by video and inside your own systems, and we plan a visit when the work needs people in one room. If you need someone on site every week, a local firm suits you better.' },
      { q: 'Can you show a result that was measured?', a: 'Yes. At a components manufacturer in Asia, cameras show staff which moulding press to clean. Defective parts fell from 15% to 11% within six months. Other things may also have changed on the line, so we do not credit every point to the cameras.', link: { label: 'Read the case study', to: 'case-press-monitoring' } },
      { q: 'Will it replace staff?', a: 'About half of the firms the Reserve Bank asked expect AI to reduce headcount slightly over three years, all else equal. In mid-sized companies the first effect is usually that a team handles more work without hiring. Tell your people early what will change.' },
      { q: 'What does Rokkun charge Australian companies?', a: 'We agree a fixed fee for a set scope, or time and materials, after a first conversation. Travel is charged at cost and agreed before booking.', link: { label: 'See our AI strategy work', to: 'ai-strategy' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the prices, survey figures and rules come from', lead: 'Consultancies’ prices are not independently checked. All prices are in Australian dollars. Ask whether a quote includes GST, because that changes the total by a tenth.',
    items: [
      { by: 'Consultancies in Australia', what: 'Three price guides published or updated in 2026. Ranges are our summary.' },
      { by: 'Reserve Bank of Australia', what: 'Technology Investment and AI: What Are Firms Telling Us? Bulletin, November 2025. 105 firms, most with 200 staff or more.' },
      { by: 'Office of the Australian Information Commissioner', what: 'Fact sheet on Australian Privacy Principles 1.7 to 1.9, in force from 10 December 2026.' },
      { by: 'Office of the Australian Information Commissioner', what: 'Australian Privacy Principles guidelines, chapter 8: cross-border disclosure of personal information.' },
      { by: 'National AI Centre, Australian Government', what: 'Guidance for AI Adoption: Foundations, October 2025.' },
      { by: 'National Australia Bank', what: 'Survey of about 670 small and medium firms, November to December 2025, published in April 2026.' },
      { by: 'NSW Government', what: 'Innovative Manufacturing Adoption Fund, stage 1 rules and announcement of stage 2, 2026.' },
      { by: 'Business Victoria', what: 'Digital Jobs Program, programme overview and questions, September 2026.' },
      { by: 'Business Queensland', what: 'Queensland Manufacturing AI Uplift Trial Program, updated in November 2026.' },
    ],
  },
  enquiry: {
    title: 'Ask about your first use of AI',
    text: 'Tell us which task costs your team the most time. We will say whether you need a project, a tool or nothing yet.',
    question: 'Which task is it, and who does it today?',
    example: 'For example: we are a distributor in Brisbane with 120 people. Three of them type orders from emails into our ERP.',
  },
};
