/** Guide "AI consulting in the UAE, Saudi Arabia and Oman". The places were asked for by Akshay on 27 Dec 2026. To check the figures again: appinventiv.com/blog/how-much-does-it-cost-to-hire-an-ai-consultant-in-the-uae, cubix.co/ae/blog/how-much-does-ai-development-cost-in-dubai, riseuplabs.com/ai-software-development-cost-in-dubai-uae, middleeastainews.com/p/only-10-of-gcc-firms-scale-governed (IDC), business-ciso.com/blog/uae-pdpl-executive-regulations-status, recordinglaw.com UAE data privacy laws, kslaw.com "International personal data transfers under Saudi Arabia's data protection law", gowlingwlg.com and akingump.com on the October 2026 draft, cms.law "Saudi Arabia regional headquarters update" and "Oman personal data protection law: entering the enforcement phase", trowers.com June 2026 on Oman, dubaichambers.com/en/chamber-ai-hub, gulfnews.com "Factory Forward". */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI consulting in Dubai, Abu Dhabi, Riyadh and Oman | Rokkun',
    description: 'AI consulting in the UAE, Saudi Arabia and Oman: prices in dirhams, where your data may go, what differs by city, and a payback calculator.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'AI consulting in the UAE, Saudi Arabia and Oman',
    lead: 'The work is the same in Dubai, Abu Dhabi, Riyadh and Muscat, but the data laws differ, and they decide where your AI may run. In the UAE a plan costs about AED 50,000 to AED 180,000, and one AI assistant or agent AED 75,000 to AED 300,000.',
    leadSource: 1,
    button: 'Ask about your project',
    facts: ['For companies with about 50 to 1,000 people', 'Prices and rules checked on 27 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'price', chapter: 'Prices in dirhams', eyebrow: 'AI consulting cost in the UAE', title: 'What AI consulting costs in the UAE, from a plan to daily use',
      lead: 'These are prices that suppliers in the UAE market published in 2026. We found none good enough to print for Saudi Arabia or Oman, so use these as a first guide there.',
      unit: 'AED thousand', max: 800, ticks: [0, 200, 400, 600, 800],
      rows: [
        { name: 'A plan', text: 'Which uses of AI are worth it, in which order, with cost, risk and the data rules that apply.', price: 'AED 50,000 to AED 180,000', time: '1 to 3 months', from: 50, to: 180, source: 1 },
        { name: 'One assistant or agent', text: 'One clear task, such as answering customers or reading orders, with a few connections.', price: 'AED 75,000 to AED 300,000', time: '6 weeks to 4 months', from: 75, to: 300, source: 1 },
        { name: 'AI on your own company data', text: 'Search, answers or forecasts from your documents and systems, with access rights and testing.', price: 'AED 250,000 to AED 750,000', time: '4 to 8 months', from: 250, to: 750, source: 1 },
      ],
      notes: [
        { title: 'Money for the years after', text: 'One supplier advises 15% to 25% of the project cost a year for support, hosting and updates. For a project of AED 200,000 that is AED 30,000 to AED 50,000.', source: 1 },
        { title: 'In riyals', text: 'The dirham and the Saudi riyal are both tied to the US dollar, so AED 100,000 is about SAR 102,000. In Omani rial it is about OMR 10,500.' },
      ],
    },
    {
      type: 'stats', id: 'where', chapter: 'Where others are', eyebrow: 'AI in Gulf companies', title: 'Where other companies in the UAE and Saudi Arabia are with AI',
      lead: 'IDC asked 159 companies in both countries in July 2026 about AI that talks to customers. Most have started. Few run it on a large scale with people watching over it.', leadSource: 2,
      items: [
        { value: '75%', text: 'have AI agents that deal with customers' },
        { value: '62%', text: 'have not taken them beyond a single channel' },
        { value: '10%', text: 'run them at scale with human oversight' },
        { value: '51%', text: 'need data kept in the country or the Gulf' },
      ],
    },
    {
      type: 'table', id: 'cities', chapter: 'City by city', eyebrow: 'By city', title: 'AI consulting in Dubai, Abu Dhabi, Riyadh and Muscat compared',
      lead: 'What changes from city to city is the law that covers your data, the support you can get and, in Riyadh, who may sell to the government.',
      head: ['City', 'What is different', 'What to do first'], strong: 0,
      rows: [
        { cells: ['Dubai', 'Dubai Chambers opened an AI hub in October 2026 with 22 ready-made agents for companies. Firms in the DIFC free zone have their own data law, with a rule for AI', 'See whether a ready-made agent does your task before you pay for a build'], sources: [3, 4] },
        { cells: ['Abu Dhabi', 'Firms in the ADGM free zone have a data law of their own too, with fines of up to US$28 million', 'Write down which of your companies sit in ADGM and which on the mainland'], sources: [4] },
        { cells: ['Riyadh', 'Government bodies may not normally sign contracts of SAR 1 million or more with foreign firms that have no regional head office in the country', 'If you sell to the government, ask early how its rules apply to your suppliers'], sources: [5] },
        { cells: ['Muscat', 'Oman has fully enforced its data law since 5 February 2026. A special zone for AI companies was set up in April 2026', 'Check that you have consent before personal data leaves Oman'], sources: [7, 8] },
      ],
      note: 'Manufacturers anywhere in the UAE can also look at Factory Forward, a programme by the Ministry of Industry with assessments, expert help and access to finance.', noteSource: 9,
    },
    {
      type: 'table', id: 'rules', chapter: 'Where data may go', eyebrow: 'Data protection and AI', title: 'Can your data leave the country? What each data law asks',
      lead: 'This decides where the AI may run and who may work on it. The answer is about personal data. Machine readings, stock and prices without names are usually much simpler.',
      head: ['Country', 'What the law says', 'What it means for an AI project'], strong: 0,
      rows: [
        { cells: ['UAE, mainland', 'Personal data may go to countries with good protection, or with a contract or consent. The detailed rules had not been published by early December 2026', 'Choose a cloud region in the UAE where you can, and put protection terms in the contract'], sources: [4] },
        { cells: ['UAE, DIFC and ADGM', 'Each zone has a list of approved places and standard contract terms. The UAE mainland is on neither list', 'Moving data from a zone to your own mainland company needs a contract too'], sources: [4] },
        { cells: ['Saudi Arabia', 'Data may leave for a permitted purpose, with safeguards and a risk assessment. A draft from October 2026 would make companies store personal data inside the country', 'Plan for storage in the Kingdom now, so that a new rule does not force a rebuild'], sources: [6] },
        { cells: ['Oman', 'Sending personal data abroad needs the clear consent of the person, and equal protection where it goes', 'Take names out first, or keep the system in Oman'], sources: [7] },
      ],
      note: 'This is general information and not legal advice. Banks, health care and government have stricter rules of their own, so ask your lawyer. Where data may not leave, [private AI](private-and-sovereign-ai) can run inside the country.',
    },
    {
      type: 'table', id: 'need', chapter: 'Do you need a consultant?', eyebrow: 'Before you hire anyone', title: 'When you need an AI consultant, and when a tool is enough',
      lead: 'A good first talk can end with no project. These are the five situations we would expect in a company of 50 to 1,000 people, and what we would do first in each of them.',
      head: ['Your situation', 'What to do first', 'What to avoid'], strong: 1,
      rows: [
        { cells: ['Staff want help with emails and documents', 'Buy an assistant, write a one-page policy, train people', 'A consulting project. You do not need one yet'] },
        { cells: ['Customers write in Arabic and English', 'Test on 200 of your own messages, dialect and mixed ones too', 'Trusting a demonstration in formal Arabic'] },
        { cells: ['One expensive task that everyone can name', 'A test on your own data', 'A long strategy before the test'] },
        { cells: ['Many ideas, no agreement on which', 'A short plan that ranks them by value and effort', 'Ten small pilots at once'] },
        { cells: ['A group with companies in several countries', 'Start in one country, with its data rules', 'One system for all of them from the first day'] },
      ],
      note: 'For the second and third rows, read [what an AI agent can do for a business](guide-ai-agents-for-business), and when a chatbot is enough.',
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Payback calculator', title: 'When does it pay back? Work it out for one of your tasks', currency: 'AED',
      lead: 'Take one task that your team does every week and put in your own numbers. The ones shown are an example of a task that takes 320 hours a month, about two full-time jobs.',
      fields: [
        { id: 'hours', label: 'Hours spent on the task, a month', help: 'All people together.', value: 320 },
        { id: 'rate', label: 'Cost of one hour, {cur}', help: 'Pay with housing, visa and overheads.', value: 90 },
        { id: 'share', label: 'Hours the AI takes over, %', help: 'Leave out the time people need for checking.', value: 50, max: 100 },
        { id: 'build', label: 'Project cost, {cur}', help: 'With your own team’s time.', value: 150000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Model use, hosting and support.', value: 30000 },
      ],
      example: { big: '13 months', saved: 'AED 172,800', net: 'AED 142,800', need: '31% of the hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Choose a task with more hours, or buy a ready-made tool.',
        need: 'To pay back in two years, it must take over', needValue: '{n}% of the hours', needOver: 'more hours than the task has',
        sentence: 'From the payback calculator: {hours} hours a month on the task, {cur}{rate} an hour, {share}% taken over, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Saved hours count only if people use them for other work or you hire fewer. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'table', id: 'team', chapter: 'Local or from India?', eyebrow: 'Who does the work', title: 'A local firm, a team in India or both: who should do what?',
      lead: 'Rokkun has no office in the Gulf. Our engineers are in Bengaluru, so read this as the view of a team in India. For some of the work a local firm is the better choice.',
      head: ['Topic', 'Better done locally', 'Works well from India'], strong: 0,
      rows: [
        { cells: ['Finding the right use', 'Workshops with many people in one room', 'Interviews by video, with one planned visit'] },
        { cells: ['Personal data', 'When it may not be seen from abroad', 'When names are removed, or the work is done inside your own cloud account under your control'] },
        { cells: ['Working hours', 'Support on Sundays in Riyadh and Muscat, where Sunday is a working day', 'Weekdays. 9 AM in Bengaluru is 7:30 AM in Dubai, Abu Dhabi and Muscat and 6:30 AM in Riyadh, so we share almost the whole day'] },
        { cells: ['Arabic', 'Checking answers in your customers’ dialect', 'Building and testing, with your own people as judges of the Arabic'] },
      ],
    },
    {
      type: 'ask', id: 'quote', chapter: 'Questions to ask', eyebrow: 'Choosing a consultant', title: 'What to ask an AI consultant in the Gulf before you sign',
      lead: 'Ask everyone on your list the same questions, us included. The answers show who will do the work, where your data will be and whether you can stop after the first test.',
      items: [
        { q: 'Who will do the work, and in which country?', why: 'The person who sells is often someone else. Ask for names.' },
        { q: 'In which country will our data be stored?', why: 'Ask for backups, logs and the AI model as well.' },
        { q: 'Who outside the country can see it?', why: 'Seeing data from abroad can count as sending it abroad.' },
        { q: 'How did you test it in Arabic?', why: 'Ask for the test cases, and who judged the answers.' },
        { q: 'What did your last project change, in numbers?', why: 'Ask for the value before and after, and how it was measured.' },
        { q: 'Do you earn from the software you recommend?', why: 'Commissions and partner deals should be disclosed.' },
        { q: 'Can we stop after the test?', why: 'Each step should be useful without the next one.' },
        { q: 'What do we own at the end?', why: 'Code, instructions, test cases and documents.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'Plan your first step with AI: three pages that help you begin', lead: 'If you have many ideas and no order, begin with a strategy. If your data has to stay in the country, start with where the AI can run. For machines and plants, look at digital twins.',
      items: [
        { name: 'AI consulting services', text: 'Our 4 to 6 week AI strategy engagement that ends in an investment decision.', to: 'ai-strategy' },
        { name: 'Private and sovereign AI', text: 'AI that runs where your data has to stay.', to: 'private-and-sovereign-ai' },
        { name: 'Digital twin company in India', text: 'With a section on projects in the UAE and Saudi Arabia.', to: 'digital-twin-india' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Questions companies in the Gulf ask',
    items: [
      { q: 'Do you have an office in Dubai or Riyadh?', a: 'No. Our engineers work in Bengaluru, and you can also meet us in London and the San Francisco Bay Area. We work by video and inside your own systems, and plan a visit when the work needs people in one room. If you need someone on site every week, a local firm suits you better.' },
      { q: 'Does our data have to stay in the country?', a: 'It depends on the country, your sector and whether the data is about people. Oman asks for consent before personal data leaves. Saudi Arabia allows it with safeguards today and has proposed storage inside the country. Settle this before you choose a cloud or a model.' },
      { q: 'Can the AI run on our own servers?', a: 'Yes. Open models can run in your own data centre or in a cloud region in the country. They need more hardware and care than a model you rent, so it makes sense when the data may not leave.', link: { label: 'See private and sovereign AI', to: 'private-and-sovereign-ai' } },
      { q: 'How well does AI work in Arabic?', a: 'Formal Arabic works well in the leading models. Dialects, Arabic written in Latin letters and messages that mix Arabic and English go wrong more often. Collect 200 real messages and measure it before you decide.' },
      { q: 'How long until something is in use?', a: 'With one clear task, three to six months from the first talk to daily use is realistic. Legal approval and access to data often take longer than the building, so start with both in the first week.' },
      { q: 'Can you show a result that was measured?', a: 'Yes. At a components manufacturer in Asia, cameras show staff which moulding press to clean. Defective parts fell from 15% to 11% within six months. Other things may also have changed on the line, so we do not credit every point to the cameras.', link: { label: 'Read the case study', to: 'case-press-monitoring' } },
      { q: 'What does Rokkun charge companies in the Gulf?', a: 'We agree a fixed fee for a set scope, or time and materials, after a first conversation. Travel is charged at cost and agreed before booking.', link: { label: 'See our AI strategy work', to: 'ai-strategy' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the prices, survey figures and rules come from', lead: 'Suppliers’ prices are not independently checked. All prices are in dirhams. Ask whether a quote includes VAT, which is 5% in the UAE and Oman and 15% in Saudi Arabia.',
    items: [
      { by: 'Suppliers in the UAE market', what: 'Three price guides published or updated in 2026. Ranges are our summary.' },
      { by: 'IDC', what: 'Study of 159 companies in the UAE and Saudi Arabia, July 2026. Paid for by a company that sells messaging software.' },
      { by: 'Dubai Chambers', what: 'Chamber AI Hub, opened in October 2026.' },
      { by: 'Legal guides to UAE data protection', what: 'Two overviews of the federal law, DIFC and ADGM, updated in November and December 2026.' },
      { by: 'International law firm in Riyadh', what: 'Update on the regional headquarters rule, in force since 1 January 2024. There are exceptions.' },
      { by: 'Three international law firms', what: 'Saudi rules for sending personal data abroad, November 2025, and the draft changes of 6 October 2026.' },
      { by: 'International law firm in Muscat', what: 'Oman’s Personal Data Protection Law: entering the enforcement phase, 2026.' },
      { by: 'Law firm with a Muscat office', what: 'Personal data and AI: recent developments in Oman, June 2026.' },
      { by: 'Gulf News', what: 'Report on Factory Forward UAE, September 2026.' },
    ],
  },
  enquiry: {
    title: 'Ask about your first use of AI',
    text: 'Tell us which task costs your team the most time, and in which country. We will say whether you need a project, a tool or nothing yet.',
    question: 'Which task is it, and where are you?',
    example: 'For example: we are a distributor in Dubai with 150 people. Two of them answer order questions in Arabic and English all day.',
  },
};
