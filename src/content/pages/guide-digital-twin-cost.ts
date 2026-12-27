/** Guide "How much does a digital twin cost?": every word of the page. `source` and `sources` are numbers in the list of sources, from 1. */
import type { Question } from '../types';

export const content = {
  meta: {
    title: 'How much does a digital twin cost? Prices and payback | Rokkun',
    description: 'Digital twin cost in India: prices for one machine and for several, what each line of a quote pays for, and a payback calculator.',
  },
  hero: {
    eyebrow: 'Guide',
    title: 'How much does a digital twin cost?',
    lead: 'A digital twin of one machine costs ₹15 lakh to ₹35 lakh in India, and our own price is in the same range. Monitoring that machine without a twin costs ₹80,000 to ₹4.5 lakh. If you only need to know when it runs and why it stops, monitoring is enough.',
    button: 'Ask about your machine',
    facts: ['For plant, operations and finance heads', 'Prices checked on 25 December 2026'],
  },
  price: {
    eyebrow: 'Digital twin price range',
    title: 'Digital twin prices in India, by the size of the first project',
    lead: 'These are planning prices in India in 2026, and Rokkun works in the same range for a first machine. Use them to set a budget, or to test a quote that you already have.',
    unit: '₹ lakh',
    /** Bars are drawn to scale from `from` and `to`, in lakh. */
    max: 120,
    ticks: [0, 30, 60, 90, 120],
    rows: [
      { name: 'Monitoring of one machine', text: 'Shows readings, running time and alarms. There is no model of the machine, so it does not predict failures or let you test changes.', price: '₹80,000 to ₹4.5 lakh', time: 'About 6 weeks', from: 0.8, to: 4.5, source: 1 },
      { name: 'Digital twin of one machine', text: 'Sensors, a model of the machine, and one decision it helps with, such as when to service it.', price: '₹15 lakh to ₹35 lakh', time: '4 to 6 months', from: 15, to: 35, source: 1 },
      { name: 'The same twin on 5 to 20 similar machines', text: 'The first model is reused as a template and set up for each machine.', price: '₹40 lakh to ₹1.2 crore', time: '8 to 12 months', from: 40, to: 120, source: 1 },
    ],
    notes: [
      { title: 'The first machine costs the most', text: 'If ₹40 lakh covers 5 machines and ₹1.2 crore covers 20, each one costs ₹6 lakh to ₹8 lakh. The first costs ₹15 lakh to ₹35 lakh, because it pays for the model that the others reuse. Machines of a different type need a model of their own.' },
      { title: 'Twins of buildings are priced by floor area', text: 'A US government report lists US$510,000 to US$720,000 for a 300,000 sq ft high-tech factory or laboratory, with an estimated payback of 9 years. That twin covers running the building. It does not model the machines inside, so do not compare it with a machine quote.', source: 2 },
    ],
  },
  parts: {
    eyebrow: 'Digital twin implementation cost',
    title: 'What the money in a digital twin quote pays for, line by line',
    lead: 'The hardware is the small part. About 70% of the cost is the model, feeding it live data and proving it right, according to the estimate that one supplier has published.',
    leadSource: 1,
    head: ['Line in the quote', 'What it covers', 'Typical price'],
    rows: [
      { name: 'Sensors', text: 'Only for what the machine’s controller (PLC) does not already measure, often vibration or temperature.', price: '₹2,000 to ₹10,000 each for basic ones, about ₹20,000 to ₹55,000 for most industrial wireless vibration sensors', sources: [1, 3] },
      { name: 'Gateway', text: 'A small industrial computer that reads the controller and sends the data on.', price: '₹10,000 to ₹60,000 each', sources: [1] },
      { name: 'Wiring and panel work', text: 'Fitting it all, usually in a planned shutdown. Costs more if the electrical panel has to be changed.', price: '₹10,000 to ₹50,000 for one machine', sources: [1] },
      { name: 'Connecting the data', text: 'Finding the right signals in the controller, naming them, and setting up screens and alarms. In a monitoring project this is the line that varies most.', price: '₹50,000 to ₹3 lakh for one machine', sources: [1] },
      { name: 'The model and its testing', text: 'Building the model of the machine, feeding it live data, and checking it against failures you have already had.', price: 'Rarely shown alone. At 70% of ₹15 lakh to ₹35 lakh, about ₹10 lakh to ₹25 lakh', sources: [1] },
      { name: 'Software and hosting', text: 'Screens, storage of past readings, and the platform the model runs on.', price: '₹300 to ₹1,500 per machine a month for monitoring screens. Amazon’s example for a small factory twin is US$198 a month, with data storage and charts billed on top', sources: [1, 4] },
      { name: 'Yearly upkeep', text: 'Maintenance, and retraining the model when the machine, product or process changes.', price: '15% to 25% of the project cost, every year', sources: [1] },
    ],
    five: {
      title: 'Budget for five years',
      text: 'Upkeep at 20% a year adds up to the build cost again after five years. Ask for both numbers before you compare two quotes.',
      build: 'Build',
      upkeep: 'Upkeep',
      example: 'Example: a ₹25 lakh twin with upkeep of ₹5 lakh a year costs ₹50 lakh over five years.',
      years: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
    },
  },
  drivers: {
    eyebrow: 'What changes the cost',
    title: 'Why two quotes for the same digital twin differ so much',
    lead: 'Ask your maintenance and electrical teams to check these five things before you ask for a price. The answers make quotes easier to compare. This part is our own view.',
    head: ['Check', 'Costs less when', 'Costs more when'],
    rows: [
      { name: 'The controller', less: 'It has a network port, and you have its password and signal list.', more: 'It is locked by the machine builder, or too old to connect. You then need extra sensors or the builder’s help.' },
      { name: 'Past records', less: 'Breakdowns are logged with date, part and cause.', more: 'The log says “machine down”. Someone has to rebuild the history, or wait for new failures.' },
      { name: 'The question', less: 'You want one answer, such as when the bearing will need changing.', more: 'You want wear, power, quality and speed settings answered at once.' },
      { name: 'Your other machines', less: 'Several are the same make and model.', more: 'Every machine is different, so little can be reused.' },
      { name: 'Who acts on it', less: 'The twin advises and a person decides.', more: 'The twin changes machine settings by itself. That needs safety checks and more testing.' },
    ],
  },
  need: {
    eyebrow: 'Before you buy',
    title: 'When you do not need a digital twin, and what to buy instead',
    lead: 'The US standards institute NIST says simpler methods, such as tracking the data, may cost less and bring the same or similar benefits. Your question decides what you need.',
    leadSource: 2,
    head: ['Your question', 'What answers it'],
    rows: [
      { q: 'Is the machine running, and how long did it stop?', a: 'Monitoring', text: 'Running hours and stop reasons are enough.', twin: false },
      { q: 'Is a temperature or vibration reading drifting?', a: 'Monitoring with alarms', text: 'Set a limit and watch the trend.', twin: false },
      { q: 'Which part will fail, and in how many days?', a: 'A prediction model, sometimes a twin', text: 'It needs past failures to learn from. A twin helps when speed, load or product changes how the part wears.', twin: true },
      { q: 'What happens if we change the speed, the product or the service date?', a: 'A digital twin', text: 'Only a model of the machine can test a change before you make it.', twin: true },
    ],
    note: 'If your answers are in the first two rows, start with monitoring. The gateway, wiring and data stay useful if you add a twin later. See [which signals your PLC already gives you](guide-digital-twin-existing-plc-data).',
  },
  payback: {
    eyebrow: 'Payback calculator',
    title: 'Will a twin pay for itself? Work it out for your own machine',
    lead: 'Put in your own numbers and the result changes as you type. The ones shown are an example, with a project price from the middle of the range above.',
    fields: [
      { id: 'hours', label: 'Unplanned stops, hours a month', help: 'From the maintenance log of this one machine.', value: 10, step: 1, money: false },
      { id: 'rate', label: 'Cost of one stopped hour, {cur}', help: 'Lost margin, idle wages and scrap. Use margin, not sales, and leave it out if you make up the output later.', value: 40000, step: 1000, money: true },
      { id: 'share', label: 'Hours you expect to avoid, %', help: 'Count only stops that gave a warning first. Power cuts and missing material do not count.', value: 30, step: 1, money: false, max: 100 },
      { id: 'build', label: 'Project cost, {cur}', help: 'All of it, with wiring and the shutdown.', value: 2500000, step: 50000, money: true },
      { id: 'run', label: 'Yearly cost, {cur}', help: 'Upkeep, software and hosting.', value: 500000, step: 10000, money: true },
    ],
    /** The results of the example, so that they stand in the page before the script runs. tests/guides.spec.ts compares them with what the script works out. */
    example: { big: '32 months', saved: '₹14.4 lakh', net: '₹9.4 lakh', need: '37% of the stopped hours' },
    result: {
      label: 'It pays back in',
      months: '{n} months',
      never: 'It does not pay back',
      neverText: 'At these numbers the yearly cost is as high as the saving. Try a machine that stops more often, or start with monitoring.',
      empty: 'Fill in every field',
      saved: 'Saved a year',
      net: 'Left after the yearly cost',
      need: 'To pay back in two years, it must avoid',
      needValue: '{n}% of the stopped hours',
      needOver: 'more hours than you lose today',
      send: 'Send us these numbers',
      /** How the numbers read in the enquiry. */
      sentence: 'From the payback calculator: {hours} stopped hours a month, {cur}{rate} an hour, {share}% avoided, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
      caveat: 'Counted from the day the twin is in use, and for avoided stops only. Savings in power or scrap come on top. Nothing is sent unless you send it to us.',
    },
  },
  quote: {
    eyebrow: 'Comparing suppliers',
    title: 'Eight questions to ask a digital twin supplier before you sign',
    lead: 'Send them to every supplier on your list, us included, and compare the answers side by side. They bring out costs that are often missing from the first quote you receive.',
    items: [
      { q: 'Is this price for one machine and one question?', why: 'If the scope is wider, ask what the smallest useful first step costs.' },
      { q: 'Which readings does our controller already give you?', why: 'Every signal you already have is a sensor you do not buy.' },
      { q: 'Who pays for the site survey, cabling and shutdown?', why: 'These are often left out of the first quote. Ask whether GST is included too.' },
      { q: 'Will you run the model on our past months first?', why: 'It should find failures you already had. Agree beforehand how many it must find, and how many false alarms you accept.' },
      { q: 'What do we pay each year, and for what?', why: 'Ask for upkeep, software and hosting as separate lines.' },
      { q: 'Does the licence grow with machines, users or data?', why: 'A low price for one machine can become a high one for twenty.' },
      { q: 'What do we keep if we stop working together?', why: 'Get it in writing who owns the data and the model, and in which format you can take them.' },
      { q: 'What will the second machine cost?', why: 'If it costs as much as the first, nothing is being reused.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Common cost questions',
    lead: 'Software licences, small plants, older machines, hosting, and what we charge.',
  },
  sources: {
    eyebrow: 'Sources',
    title: 'Where the digital twin prices in this guide come from',
    lead: 'Suppliers’ prices are their own estimates and are not independently checked. We found no independent survey of digital twin prices in India, so treat the ranges as a guide.',
    /* Guides never link to other websites (Akshay, 25 Dec 2026). To check the figures again: https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-61.pdf, https://m.indiamart.com/impcat/wireless-vibration-sensor.html, https://aws.amazon.com/iot-twinmaker/pricing */
    items: [
      { by: 'Suppliers in India', what: 'Prices, timelines and cost shares that suppliers of digital twins and machine monitoring published in 2026. The monitoring total is our sum of one-time costs; a software licence of up to ₹1.5 lakh a year is extra.' },
      { by: 'NIST, US Department of Commerce', what: 'Economics of Digital Twins, AMS 100-61, October 2024. Building costs are from Table 5.1, which cites Lengthorn, 2022.' },
      { by: 'IndiaMART', what: 'Sellers’ listed prices for wireless vibration sensors, seen in December 2026.' },
      { by: 'Amazon Web Services', what: 'AWS IoT TwinMaker pricing, small factory example, US East region, seen in December 2026.' },
    ],
  },
  enquiry: {
    title: 'Get a price for your first machine',
    text: 'Tell us about the machine that stops most. We will tell you whether a twin makes sense or monitoring is enough.',
    question: 'Which machine is it, and what goes wrong?',
    example: 'For example: a 10-year-old moulding press in Pune. The hydraulics fail every few weeks, and we lose a shift each time.',
  },
};

export const questions: Question[] = [
  { q: 'What does digital twin software cost?', a: 'Cloud platforms charge by use. Amazon’s small factory example comes to US$198 a month before data storage and charts. Large packaged platforms usually charge a licence for each machine or user, every year, and give a price on request. In both cases the platform comes without a model of your machine, so budget for that separately.' },
  { q: 'Can a small manufacturer afford one?', a: 'It depends on what a stopped hour costs. Take a twin at ₹25 lakh plus ₹5 lakh a year. On a machine that loses ₹4 lakh a month to breakdowns, it has to avoid 37% of that loss to pay back in two years. If your machine loses much less than that, monitoring is the better first purchase.' },
  { q: 'Do we need new machines or new sensors?', a: 'Usually not new machines. If the controller can be connected, most of the readings are already there and you add sensors only for what is missing. Older machines without a usable controller need more sensors, which raises the hardware cost but rarely decides the project.' },
  { q: 'Is it cheaper in the cloud or on our own server?', a: 'The cloud costs less to start, because you buy no server and pay monthly. A server in the plant costs more at first and needs someone to look after it. Choose it when data may not leave the site or the internet connection is unreliable.' },
  { q: 'What does Rokkun charge?', a: 'A digital twin of a first machine usually costs ₹15 lakh to ₹35 lakh. We confirm the price after looking at the machine, as a fixed fee for an agreed scope or as time and materials. We check the twin against your past records before anyone relies on it. Your data stays yours, and the twin is licensed to you.', link: { label: 'See how we build one', to: 'digital-twin-physical-assets' } },
];

export const chapters = [
  { id: 'price', label: 'Prices by size' },
  { id: 'parts', label: 'What you pay for' },
  { id: 'drivers', label: 'Why quotes differ' },
  { id: 'need', label: 'Do you need one?' },
  { id: 'payback', label: 'Payback calculator' },
  { id: 'quote', label: 'Questions to ask' },
  { id: 'faq', label: 'Common questions' },
];
