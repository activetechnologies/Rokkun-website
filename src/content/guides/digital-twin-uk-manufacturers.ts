/** Guide "Digital twin for UK manufacturers". To check the figures again: softomatesolutions.com/blog/iot-manufacturing-uk-factories and /predictive-maintenance-uk-manufacturing, tech-now.io/en/blogs/digital-twins-manufacturing-sme-roi, madesmarter.uk/adoption/in-my-region, gov.uk/capital-allowances/annual-investment-allowance, the evaluation "Made Smarter Adoption programme: final impact evaluation, June 2025", NCSC "Secure connectivity principles for operational technology". */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Digital twin for UK manufacturers: cost and grants | Rokkun',
    description: 'Digital twins for UK manufacturers: what a first machine costs in pounds, grants and tax relief, a payback calculator, and how to connect machines safely.',
  },
  need: 'Digital twin',
  hero: {
    eyebrow: 'Guide',
    title: 'Digital twin for UK manufacturers',
    lead: 'A first digital twin of one machine is quoted at about £22,000 to £105,000. A Made Smarter grant can pay half of a project, up to £20,000, in parts of England. If you only ask how long it runs and why it stops, monitoring from about £400 will do.',
    leadSource: 1,
    button: 'Ask about your machine',
    facts: ['For owners, operations and finance directors', 'Prices and grants checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'price', chapter: 'Prices in pounds', eyebrow: 'Digital twin cost in the UK', title: 'What a digital twin costs in the UK, for one machine to begin with',
      lead: 'These are prices that suppliers in the UK and Europe published in 2026. Use them to set a budget or to test a quote, and compare only quotes that answer the same question.',
      unit: '£ thousand', max: 120, ticks: [0, 30, 60, 90, 120],
      rows: [
        { name: 'Connect one machine for monitoring', text: 'Running, idle and fault times, and process readings where the controller can be read.', price: '£400 to £5,000', time: 'Days to a few weeks', from: 0.4, to: 5, source: 1 },
        { name: 'Predict failures on one machine', text: 'Sensors, a model of normal behaviour, and warnings that reach your maintenance system. First year.', price: '£25,000 to £50,000', time: '12 to 16 weeks', from: 25, to: 50, source: 1 },
        { name: 'Digital twin of one machine', text: 'As above, plus a model that can test a change in speed, product or service date. With a year of software.', price: '£22,000 to £105,000', time: '4 to 9 months to first results', from: 22, to: 105, source: 1 },
      ],
      notes: [
        { title: 'Why the last two overlap', text: 'Suppliers draw the line between a prediction model and a twin in different places. Ask which questions it will answer. If nobody needs to test a change, buy the prediction model. Our guide to [predictive maintenance](guide-predictive-maintenance-in-manufacturing) shows which machines suit it.' },
        { title: 'Money for the years after', text: 'Plan 15% to 25% of the project cost a year for upkeep, software and hosting. A £45,000 project then costs £79,000 to £101,000 over five years.' },
      ],
    },
    {
      type: 'table', id: 'fit', chapter: 'Do you need one?', eyebrow: 'Before you buy', title: 'Digital twin, prediction or monitoring: which do you need?',
      lead: 'Start from the question you want answered. Many plants get what they need from the first two rows, which cost the least and give you the data for a digital twin later on.',
      head: ['Your question', 'What answers it', 'Why'], strong: 1,
      rows: [
        { cells: ['How much do we really run, and why do we stop?', 'Monitoring', 'Honest running hours often surprise a team, and cost the least to get.'] },
        { cells: ['Which machine uses the most power?', 'Monitoring with energy meters', 'Power per part shows waste that a monthly bill hides.'] },
        { cells: ['Will this pump, press or spindle fail soon?', 'A prediction model', 'It pays when one failure is frequent and expensive.'] },
        { cells: ['Can we run faster, or change over sooner, without scrap?', 'A digital twin', 'You test the change on the model first.'] },
        { cells: ['Would a new line or layout work?', 'A simulation, once', 'It needs no live data and no yearly cost.'] },
      ],
      note: 'For the first three rows, begin with what the machine already records. See [which PLC signals help](guide-digital-twin-existing-plc-data) and how to read an old controller.',
    },
    {
      type: 'table', id: 'funding', chapter: 'Grants and tax relief', eyebrow: 'Funding in the UK', title: 'Grants and tax relief that can pay part of a digital twin',
      lead: 'Check these before you sign an order, and ask whether a grant must be approved before the work begins. The rules differ by region and change every year, so ask for current terms.',
      head: ['Support', 'What it gives', 'What to check'], strong: 1,
      rows: [
        { cells: ['Made Smarter grant', 'Half of the project cost, up to £20,000', 'For small and medium-sized manufacturers. The South West and Yorkshire and the Humber both offer it. In Yorkshire you spend first and claim back after, and need fewer than 250 staff'], sources: [2] },
        { cells: ['Made Smarter advice', 'A free digital assessment and roadmap', 'In Yorkshire the grant follows the assessment, so ask for that first'], sources: [2] },
        { cells: ['Annual investment allowance', 'The full cost of most plant and machinery deducted from profit before tax, up to £1 million a year', 'Ask your accountant how sensors, software and services are treated. Services are usually an ordinary business cost'], sources: [3] },
      ],
      note: 'A grant lowers the bill but does not make the case. The official evaluation of the Made Smarter programme found no statistically significant effect on turnover, jobs or productivity up to December 2024, although firms reported better planning and lower costs. Choose a project that would pay back without the grant.', noteSource: 4,
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Payback calculator', title: 'Will a twin pay for itself? Work it out for your own machine', currency: 'GBP',
      lead: 'Put in your own numbers and the result changes as you type. The ones shown are an example of one machine that stops for eight hours in a normal month.',
      fields: [
        { id: 'hours', label: 'Unplanned stops, hours a month', help: 'From the log of this one machine.', value: 8 },
        { id: 'rate', label: 'Cost of one stopped hour, {cur}', help: 'Lost margin, idle wages and scrap. Use margin, not sales.', value: 1200 },
        { id: 'share', label: 'Hours you expect to avoid, %', help: 'Only stops that gave a warning first.', value: 30, max: 100 },
        { id: 'build', label: 'Project cost after any grant, {cur}', help: 'With sensors, wiring and your own team’s time.', value: 45000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Upkeep, software and hosting.', value: 9000 },
      ],
      example: { big: '21 months', saved: '£34,560', net: '£25,560', need: '28% of the stopped hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Try a machine that stops more often, or start with monitoring.',
        need: 'To pay back in two years, it must avoid', needValue: '{n}% of the stopped hours', needOver: 'more hours than you lose today',
        sentence: 'From the payback calculator: {hours} stopped hours a month, {cur}{rate} an hour, {share}% avoided, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Counted from the day the twin is in use, and for avoided stops only. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'ask', id: 'security', chapter: 'Connect safely', eyebrow: 'Cyber security', title: 'How to connect your machines the way the NCSC advises',
      lead: 'The National Cyber Security Centre published principles for connecting factory systems in January 2026. These six points turn them into questions that you can put to a supplier.', leadSource: 5,
      items: [
        { q: 'Does every connection start inside our plant?', why: 'Nothing on the shop floor should wait for calls from the internet.' },
        { q: 'Is there a copy of the data outside the machine network?', why: 'Office users and suppliers read the copy. They never query the controller.' },
        { q: 'Can we cut you off, and does production carry on?', why: 'Ask for an isolation plan and test it.' },
        { q: 'Who can log in, and is it recorded?', why: 'Named people, a second sign-in step, and a log that you can read.' },
        { q: 'Which protocols do you use?', why: 'Expect secure versions, such as OPC UA with encryption, wherever data leaves the machine network.' },
        { q: 'What happens to unsupported equipment?', why: 'Old controllers can stay, behind a gateway, if the risk is written down and limited.' },
      ],
    },
    {
      type: 'table', id: 'abroad', chapter: 'Working from India', eyebrow: 'Working with a team abroad', title: 'What changes for a UK plant if your engineers are in India',
      lead: 'Rokkun’s engineering team is in Bengaluru. This is what changes for a plant in the UK, what should stay the same, and what to agree in writing before anyone starts to work.',
      head: ['Topic', 'What to agree'], 
      rows: [
        { cells: ['Site work', 'Your electrician or a local contractor fits sensors and the gateway, with drawings and a video call from us. Visits are planned and priced separately.'] },
        { cells: ['Working hours', 'India is five and a half hours ahead in winter and four and a half in summer. Your morning is our afternoon, so calls fit before UK lunchtime.'] },
        { cells: ['Machine data', 'It can stay in your plant or your own UK cloud account. We work there with named accounts that you can switch off.'] },
        { cells: ['Names in the data', 'Operator names and logins are personal data. Remove them, or use a transfer contract approved under UK data protection law before anyone abroad can see them.'] },
        { cells: ['Ownership', 'Your data stays yours. The twin is licensed to you.'] },
      ],
      note: 'For AI outside the plant, such as orders or customer questions, see what an [AI consultancy in the UK](guide-ai-consultancy-uk) costs.',
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'Two more guides: the data you have, and the cost in detail', lead: 'Check your machine data before you ask for quotes, because it decides how many sensors you pay for. Then compare each line of a quote with the prices in the cost guide.',
      items: [
        { name: 'Digital twin using existing PLC and machine data', text: 'Which signals help, how to connect, and a readiness check.', to: 'guide-digital-twin-existing-plc-data' },
        { name: 'How much does a digital twin cost?', text: 'What each line of a quote pays for, with prices in India.', to: 'guide-digital-twin-cost' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common UK questions',
    items: [
      { q: 'Are we too small for a digital twin?', a: 'Size matters less than the cost of a stopped hour. If one machine holds up the whole factory and stops often, a twin can pay back in a company of 40 people. If a stop costs little, monitoring is the better first purchase.' },
      { q: 'Can we get a grant in Scotland, Wales or Northern Ireland?', a: 'The Made Smarter grants described here are for England. Scotland, Wales and Northern Ireland run their own business support, so ask your national enterprise agency what is open for digital projects.' },
      { q: 'Do we need new machines?', a: 'Usually not. A controller with a network port can often be read as it is. For older machines, clamp-on sensors show running time, load and vibration.' },
      { q: 'How soon do we see a result?', a: 'Running hours and stop reasons are visible within weeks of connecting. A prediction needs a period of normal running first, and then at least one correct warning before a team trusts it. Expect months for that.' },
      { q: 'What does Rokkun charge UK companies?', a: 'We confirm a price after looking at the machine and its data, as a fixed fee for an agreed scope or as time and materials.', link: { label: 'See how we build a twin', to: 'digital-twin-physical-assets' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the prices, grants and rules in this guide come from', lead: 'Suppliers’ prices are their own estimates, and we found no independent survey for the UK. This is general information, so check tax and grants with your accountant first.',
    items: [
      { by: 'Suppliers in the UK and Europe', what: 'Prices and timelines published in 2026. The twin was priced at €25,000 to €120,000, which we converted at €1.15 to the pound and rounded.' },
      { by: 'Made Smarter', what: 'Programme pages for the South West and for Yorkshire and the Humber, seen in December 2026.' },
      { by: 'GOV.UK', what: 'Claim capital allowances: annual investment allowance, seen in December 2026.' },
      { by: 'UK government', what: 'Made Smarter Adoption programme: final impact evaluation, June 2025, covering April 2022 to December 2024.' },
      { by: 'National Cyber Security Centre', what: 'Secure connectivity principles for operational technology, January 2026.' },
    ],
  },
  enquiry: {
    title: 'Ask about your first machine',
    text: 'Tell us which machine costs you most. We will say whether a twin, a prediction model or monitoring fits.',
    question: 'Which machine is it, and what goes wrong?',
    example: 'For example: a CNC cell in Leeds. The spindle fails twice a year, and we lose three days each time.',
  },
};
