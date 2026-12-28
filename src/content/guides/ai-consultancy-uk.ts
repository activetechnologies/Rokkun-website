/** Guide "AI consultancy in the UK". London and Manchester were asked for by Akshay on 27 Dec 2026. To check the figures again: helium42.com/blog/ai-consultancy-pricing-uk, winder.ai/ai-consulting-costs-2026-hourly-rates-poc-production, whitehat-seo.co.uk/blog/ai-consulting-costs-roi, progressiverobot.com/services/ai-consulting, hoursback.co.uk/blog/best-ai-consultancies-uk-2026 (audits), wecallshotgun.com/blog/ai-consulting-costs-uk-2026 (day rates from job adverts and G-Cloud), gov.uk "AI Adoption Survey 2026" and its research report, lewissilkin.com on the ICO guidance of 9 December 2026, kennedyslaw.com on transfers (January 2026), accaglobal.com (India has no adequacy), ico.org.uk "New data protection complaints law now in force", alexanderclifford.co.uk on overseas R&D costs, growlondonlocal.london/do-more-with-ai, localgov.co.uk (£12m), mmu.ac.uk and allai.events (Responsible AI SME Charter), manchesterdigital.com/aims-for-smes, madesmarter.uk/adoption/in-my-region/north-west. Our own prices: src/content/site/prices.ts; US$400 to US$600 a day is £310 to £470 at US$1.28. */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI consultancy UK: costs, London and Manchester | Rokkun',
    description: 'What an AI consultancy costs in the UK, by project and by day, a check whether you need one, the data rules, and free support in London and Manchester.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'AI consultancy in the UK: costs and how to choose',
    lead: 'An audit or a plan costs about £2,000 to £25,000 in the UK, a test on your own data £5,000 to £40,000, and one AI system in daily use £45,000 to £250,000. If a task takes your team only a few hours a week, buy a ready-made tool.',
    leadSource: 1,
    button: 'Ask about your project',
    facts: ['For companies with about 50 to 1,000 people', 'Prices and rules checked on 28 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'price', chapter: 'Prices in pounds', eyebrow: 'AI consultancy cost in the UK', title: 'What an AI consultancy charges for a plan, a test and a system',
      lead: 'UK consultancies published these prices in 2026, and their ranges are wide. The size of the firm and the number of systems to connect explain much of the difference.',
      unit: '£ thousand', max: 260, ticks: [0, 65, 130, 195, 260],
      rows: [
        { name: 'An audit or a plan', text: 'Which tasks are worth it, what each would cost, and what your data allows.', price: '£2,000 to £25,000', time: '1 to 8 weeks', from: 2, to: 25, source: 1 },
        { name: 'A test on your data', text: 'One task, built far enough to count how often the AI is right.', price: '£5,000 to £40,000', time: '2 to 12 weeks', from: 5, to: 40, source: 1 },
        { name: 'One system in daily use', text: 'Connected to your software, secured, tested, and handed over with training.', price: '£45,000 to £250,000', time: '3 to 11 months', from: 45, to: 250, source: 1 },
      ],
      notes: [
        { title: 'The bill after launch', text: 'Two suppliers put yearly upkeep at 15% to 25% of the build. A system that cost £100,000 then needs £15,000 to £25,000 every year for hosting, checks and updates.', source: 1 },
        { title: 'Small jobs cost less', text: 'Small firms publish fixed prices from £2,000 to £15,000 for one narrow job with few connections. Ask what happens when that connection breaks. For our own prices, see [what Rokkun charges](guide-software-development-rates).', source: 1 },
      ],
    },
    {
      type: 'table', id: 'rates', chapter: 'Day rates', eyebrow: 'AI consultant day rates', title: 'What an AI consultant costs per day, by the kind of firm you hire',
      lead: 'The figures for consultancies are for one role, a business architect, on the government’s public price list. The others are for AI people, which makes this a rough comparison.',
      head: ['Who you hire', 'Price for a day', 'Good to know'], strong: 1,
      rows: [
        { cells: ['A freelancer', '£500 to £714, with £588 in the middle', 'You manage the work, and you need cover for holidays and illness'], sources: [2] },
        { cells: ['A small or mid-sized consultancy', '£840 to £1,250', 'Often the people you meet first also do the work. Ask whether that is so'], sources: [2] },
        { cells: ['One of the largest firms', '£1,337 to £3,010', 'Useful when a board or a regulator wants a known name on the report'], sources: [2] },
        { cells: ['AI engineers in India, at our rate', 'US$400 to US$600, about £310 to £470', 'You need someone on your side who answers questions every day'] },
      ],
      note: 'Two people for three weeks are 30 days of work. That is £17,640 at £588 a day and £90,300 at £3,010. Ask every firm for the number of days as well as the rate.',
    },
    {
      type: 'check', id: 'ready', chapter: 'Do you need one?', eyebrow: 'Before you hire anyone', title: 'Do you need an AI consultancy? Tick what is true for you today',
      lead: 'Think of one task as you go through the list, such as typing orders from emails. The result shows what to buy first, and that may be nothing from us.',
      items: [
        { text: 'The task takes us 200 hours a month or more', help: 'All people together. At £30 an hour that is £72,000 a year.', gap: 'Look for a task with more hours. For a small one, a ready-made tool costs less.' },
        { text: 'We tried a ready-made tool and know what it cannot do', help: 'The AI in your office software or CRM counts.', gap: 'Try the AI in the software you already pay for, for two weeks.' },
        { text: 'We know what the task costs us today', help: 'Hours, mistakes or days of delay.', gap: 'Count hours and mistakes for two normal weeks.' },
        { text: 'We can hand over real examples', help: '50 or more emails, orders, photos or calls.', gap: 'Collect 50 real examples, difficult ones too.' },
        { text: 'We know which personal data is in them', help: 'Names, health, pay, or anything about a customer’s private life.', gap: 'Ask whoever looks after data protection to read ten examples.' },
        { text: 'One person from that team has half a day a week for it', help: 'Someone who does the task, or did it until recently.', gap: 'Free half a day a week for one person who knows the task.' },
        { text: 'We have a budget for the years after launch', help: 'Plan 15% to 25% of the build cost a year.', gap: 'Add upkeep to the budget before you ask for quotes.' },
      ],
      levels: [
        { upTo: 2, title: 'Buy a tool first', text: 'A consultancy would mostly tell you what the list below says. Come back to it in a month.' },
        { upTo: 5, title: 'Start with a small audit', text: 'Keep it to one team and two or three weeks, and close the gaps below in that time.' },
        { upTo: 6, title: 'Ready for a test', text: 'Ask for a fixed price for a test on your own examples. Close the last gap while it runs.' },
        { upTo: 7, title: 'Ready to ask for quotes', text: 'Send three firms the same page with the task, the hours and ten examples.' },
      ],
      ...checkWords, sentence: 'From the check “Do you need an AI consultancy?”: {n} of {total}. Not in place yet: {gaps}.',
    },
    {
      type: 'stats', id: 'where', chapter: 'Where others are', eyebrow: 'AI in UK companies', title: 'How many UK companies use AI, and what they get out of it so far',
      lead: 'The government had 3,503 businesses interviewed between January and April 2026. Use has doubled in a year, but far fewer companies say that their costs went down.', leadSource: 3,
      items: [
        { value: '47%', text: 'of companies with 50 to 249 people use AI' },
        { value: '50%', text: 'of all users say their staff get more done' },
        { value: '24%', text: 'of users have lower operating costs' },
        { value: '£11,000', text: 'is what a company with 50 to 249 people spent on AI in 2025, on average' },
      ],
    },
    {
      type: 'table', id: 'cities', chapter: 'London and Manchester', eyebrow: 'By city', title: 'AI consultancy in London and Manchester, and who helps for free',
      lead: 'The survey found hardly any difference between regions in the use of AI. The help on offer does differ from city to city, and some of it is free.', leadSource: 3,
      head: ['Support', 'What you get', 'Who can have it'], strong: 0,
      rows: [
        { cells: ['Grow London Local', 'Guides, workshops and a free consultation on AI, paid for by the Mayor', 'Small businesses in London'], sources: [4] },
        { cells: ['The Mayor of London’s AI package', '£12 million over three years, announced in June 2026, for assessments, mentoring and workshops', 'Small and medium-sized companies in London. The final terms were not published when we looked'], sources: [4] },
        { cells: ['Responsible AI SME Charter, Manchester', 'A three-day course by Manchester Metropolitan University on 26 and 27 January and 2 February 2027, with no fee', 'Small and medium-sized companies with a trading address in Greater Manchester'], sources: [5] },
        { cells: ['Manchester Digital', 'A small team works on one of your problems for eight weeks, free of charge', 'Ten small or medium-sized companies in the North West'], sources: [5] },
        { cells: ['Made Smarter, North West', 'Up to half of the cost of a project, at most £20,000', 'Manufacturers in the North West with fewer than 250 people'], sources: [6] },
      ],
      note: 'Seen on 28 December 2026. Places and money run out. Confirm yours before you plan around it. If you make things, our guide for [UK manufacturers](guide-digital-twin-uk-manufacturers) has the grants and tax relief for machines.',
    },
    {
      type: 'table', id: 'rules', chapter: 'Rules in 2026', eyebrow: 'UK data protection and AI', title: 'Three UK data rules that changed in 2026, and what they ask of you',
      lead: 'The UK has no single law for AI. The data protection rules were rewritten in 2026, though, and they apply as soon as your system handles information about people.',
      head: ['Rule', 'What it says', 'What to do'], strong: 0,
      rows: [
        { cells: ['Decisions made by a computer alone, new rules since 5 February 2026', 'If a decision seriously affects a person, such as a job or a loan, you must tell them, listen to them, let them challenge it and let a person look again. Health and similar data has stricter rules', 'Give one trained person the time and the power to change the result. The regulator does not accept a rubber stamp'], sources: [7] },
        { cells: ['Complaints about personal data, since 19 June 2026', 'You need a way for people to complain, and must confirm that you received it within 30 days', 'Add complaints about the AI to the process you have'], sources: [8] },
        { cells: ['Personal data seen from abroad, new guidance since January 2026', 'If a supplier in another country can see the data, that counts as sending it there. India is not on the UK’s list of approved countries', 'Take names out, or sign the UK’s transfer agreement and assess the risk first'], sources: [9] },
      ],
      note: 'This is general information and not legal advice. Finance and health care have rules of their own that your lawyer should check.',
    },
    {
      type: 'table', id: 'team', chapter: 'Who does the work', eyebrow: 'UK firm or a team in India', title: 'Hire in the UK, in India or both? What each one does better',
      lead: 'We have an office in London, and our engineers work in Bengaluru. That makes us cheaper by the day and weaker at some things, so here is where we would send you to a UK firm.',
      head: ['Topic', 'Better with a UK firm', 'Works well from India'], strong: 0,
      rows: [
        { cells: ['Being there', 'Someone in your building every week', 'Video calls, with a planned visit when people need one room'] },
        { cells: ['Personal data', 'When it may not be seen from abroad', 'When names are removed first, or a transfer agreement is signed'] },
        { cells: ['R&D tax relief', 'If you want to claim for the supplier’s work, because it normally has to be done in the UK', 'When you will claim only for your own staff, or not at all'], sources: [10] },
        { cells: ['Working hours', 'Workshops in the late afternoon', 'Calls before lunch. Bengaluru is five and a half hours ahead in winter and four and a half in summer'] },
      ],
      note: 'If you already have a pilot that nobody uses, a new supplier rarely helps. First find out [why AI pilots fail](guide-ai-pilots-to-production).',
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From here: agree on a plan, choose a first task or book people', lead: 'Several ideas and no agreement call for a plan. If the task is clear, see what an AI agent can take over. If you know what to build, look at a team that works as part of yours.',
      items: [
        { name: 'AI consulting services', text: 'Our 4 to 6 week AI strategy engagement that ends in an investment decision.', to: 'ai-strategy' },
        { name: 'AI agents for business', text: 'Six uses, why long tasks go wrong, and when a chatbot is enough.', to: 'guide-ai-agents-for-business' },
        { name: 'Build remote teams', text: 'AI engineers in India who work as part of your team.', to: 'remote-teams' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Questions UK companies ask',
    items: [
      { q: 'What does an AI audit cost, and is a free one enough?', a: 'Published prices run from £350 for one task to about £10,000 for a whole organisation. A free call is a sales talk, and that can be fine. It is enough if you leave with one named task, its hours and a rough cost.' },
      { q: 'What is the difference between an AI consultancy and an AI agency?', a: 'Nobody checks who uses which word. Ask what you will have at the end: a report, a system that runs, or a trained team. Then ask who fixes it when it breaks in month four.' },
      { q: 'Does Rokkun have an office in London or Manchester?', a: 'We have an office in London, on City Road, and none in Manchester. The engineers are in Bengaluru. For Manchester we work by video and plan a visit when it helps.' },
      { q: 'Can we claim R&D tax relief for the project?', a: 'Perhaps, if the work tries to solve a technical problem that experts could not solve easily. For accounting periods that began on or after 1 April 2024, work by contractors abroad counts only in narrow cases, and a lower price is not one of them. Ask your accountant before you choose a supplier.' },
      { q: 'Can you show a result that was measured?', a: 'At a components manufacturer in Asia, cameras tell staff which moulding press to clean next. Defective parts went from 15% to 11% in six months. Other changes on the line may have helped, so we do not claim every point.', link: { label: 'Read the case study', to: 'case-press-monitoring' } },
      { q: 'What does Rokkun charge UK companies?', a: 'Projects at a fixed price start at £8,000. AI engineers cost US$50 to US$75 an hour, booked by the day. You get the exact price once we know the scope.', link: { label: 'See all our rates', to: 'guide-software-development-rates' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the prices, survey figures and rules come from', lead: 'Consultancies publish their own prices, and we could not verify them. They are in pounds, and many leave out VAT at 20%. Ask whether a quote includes it.',
    items: [
      { by: 'Consultancies in the UK', what: 'Five price guides published or updated in 2026. The ranges are our summary.' },
      { by: 'Job adverts and the government’s G-Cloud price list', what: 'Day rates collected by one consultancy, 22 December 2026. 68 adverts for AI consultants; the middle half is shown.' },
      { by: 'Department for Science, Innovation and Technology', what: 'AI Adoption Survey 2026, published in October 2026. Private companies with five people or more.' },
      { by: 'Grow London Local and LocalGov', what: 'Support for small businesses, seen in December 2026, and a report on the Mayor’s £12 million, 8 June 2026.' },
      { by: 'Manchester Metropolitan University and Manchester Digital', what: 'Responsible AI SME Charter, December 2026, and AI and automation support for companies in the North West.' },
      { by: 'Made Smarter', what: 'Programme page for the North West, seen in December 2026.' },
      { by: 'UK law firms', what: 'Two articles on automated decisions: the law of February 2026 and the ICO’s final guidance of 9 December 2026.' },
      { by: 'Information Commissioner’s Office', what: 'New data protection complaints law now in force, June 2026.' },
      { by: 'UK law firm and ACCA', what: 'The ICO’s guidance on international transfers, January 2026, and a page on data sent abroad that names India, February 2026.' },
      { by: 'UK tax adviser', what: 'Overseas R&D subcontractor costs: what qualifies, updated in August 2026.' },
    ],
  },
  enquiry: {
    title: 'Ask about one task',
    text: 'Tell us which task costs your team the most time. We will say whether a tool will do, or what a first test would cost.',
    question: 'Which task is it, and how many people do it?',
    example: 'For example: we are a wholesaler in Manchester with 90 people. Four of them type orders from emails and PDFs into our system.',
  },
};
