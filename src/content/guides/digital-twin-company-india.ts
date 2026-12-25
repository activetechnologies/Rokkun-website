/** Overview service page "Digital twin company in India" (/digital-twins/company-in-india): for people who search for a company. Not in the menu; linked from the footer and the digital twin pages. */
import type { GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Digital twin company in India, UAE and Saudi Arabia | Rokkun',
    description: 'Rokkun is a digital twin company in Bengaluru, India. We build twins and predictive maintenance for manufacturers in India, the UAE and Saudi Arabia.',
  },
  need: 'Digital twin',
  hero: {
    eyebrow: 'Digital twins',
    title: 'Digital twin company in India',
    lead: 'We are engineers in Bengaluru who build digital twins of machines, lines and business operations. We start with one machine or one process, prove the twin on your past records, and grow from there. We also take on projects in the UAE and Saudi Arabia.',
    button: 'Discuss a first twin',
    facts: ['Bengaluru, India', 'ISO 9001 and ISO 27001 certified', 'First twin of one machine from ₹15 lakh'],
  },
  blocks: [
    {
      type: 'table', id: 'build', chapter: 'What we build', eyebrow: 'Digital twins in manufacturing and operations', title: 'Four kinds of digital twin that we build for companies',
      lead: 'Start with the one whose question costs you most today. They can use the same data connections, so a second twin in the same plant does not have to begin again from nothing.',
      head: ['What we build', 'The question it answers', 'What it runs on'], strong: 0,
      rows: [
        { cells: ['Predictive maintenance', 'Which machine will stop next, and when should we service it?', 'PLC data, vibration, current and your maintenance log'] },
        { cells: ['Twin of a machine', 'What happens if we change the speed, the setting or the product?', 'PLC data, energy meters and quality records'] },
        { cells: ['Twin of a production line', 'Where is the bottleneck today, and what would remove it?', 'Counts, cycle times and stops from every station'] },
        { cells: ['Twin of business operations', 'What happens to orders, stock and cash if demand or supply changes?', 'ERP, warehouse and planning data'] },
      ],
    },
    {
      type: 'flow', id: 'work', chapter: 'How we work', eyebrow: 'How the work runs', title: 'From one machine to a working twin, in six clear steps',
      lead: 'We agree one number first and measure everything against it. You can stop after each step and keep what was made, and nothing in your control system is changed on the way.',
      items: [
        { name: 'Agree the number', text: 'Stops, power, scrap or output, with today’s value.' },
        { name: 'Read the data', text: 'From the PLC, meters and records you already have. Read-only.' },
        { name: 'Build the model', text: 'Of the machine or process, with your maintenance team.' },
        { name: 'Prove it', text: 'The twin replays past months. You compare its warnings with what happened.' },
        { name: 'Use it', text: 'Warnings reach the right person as a job in your own system.' },
        { name: 'Add the next', text: 'Similar machines reuse the model and cost less.' },
      ],
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'Prices in India', title: 'What a digital twin costs for a first machine and for more',
      lead: 'We work in the usual range for India. The price is confirmed after we have seen the machine and its data, and later machines cost less because they reuse the first model.',
      unit: '₹ lakh', max: 120, ticks: [0, 30, 60, 90, 120],
      rows: [
        { name: 'A first machine', text: 'Sensors where needed, a model, and one decision it helps with.', price: '₹15 lakh to ₹35 lakh', time: '4 to 6 months', from: 15, to: 35 },
        { name: 'The same twin on 5 to 20 similar machines', text: 'The first model is reused and set up for each machine.', price: '₹40 lakh to ₹1.2 crore', time: '8 to 12 months', from: 40, to: 120 },
      ],
      notes: [
        { title: 'How we charge', text: 'A fixed fee for an agreed scope, or time and materials. Yearly upkeep, software and hosting are separate lines, so you can compare quotes.' },
        { title: 'When we say no', text: 'If a stop costs you little, or nobody would act on a warning, a twin will not pay back. We then suggest monitoring, or nothing.' },
      ],
    },
    {
      type: 'table', id: 'gulf', chapter: 'UAE and Saudi Arabia', eyebrow: 'Digital twin consulting in the Gulf', title: 'How we work on digital twins in the UAE and Saudi Arabia',
      lead: 'The engineering is done in Bengaluru, with planned visits to your site. This is how we would set up a project in the Gulf, from working hours to the place where data is kept.',
      head: ['Topic', 'How we handle it'],
      rows: [
        { cells: ['Working hours', 'The UAE is one and a half hours behind India and Saudi Arabia two and a half. We share almost the whole working day.'] },
        { cells: ['Site work', 'We plan site visits for the survey and going live. Your contractor fits sensors and panels, with our drawings.'] },
        { cells: ['Where data stays', 'In your plant, or in a cloud region you choose. We work inside your environment, with access that you control.'] },
        { cells: ['Personal data', 'Both countries have their own data protection law with rules for sending personal data abroad. We keep operator names out of the twin wherever we can. Your legal team confirms the rest.'] },
        { cells: ['Heat and dust', 'Cooling, compressors and filters work harder in the Gulf. They are often a good first machine to look at.'] },
      ],
    },
    {
      type: 'stats', id: 'why', chapter: 'Why Rokkun', eyebrow: 'Why Rokkun', title: 'The engineering company that stands behind your digital twin',
      lead: 'One company builds the data connections, the model and the software around it. That is useful when a twin has to reach your maintenance system and not only a screen on a wall.',
      items: [
        { value: '19 years', text: 'of software and data engineering' },
        { value: '100+', text: 'engineers, more than 40 of them in AI' },
        { value: '37 months', text: 'average length of an engagement' },
        { value: '9.2 / 10', text: 'rating by our clients' },
      ],
    },
    {
      type: 'ask', id: 'choose', chapter: 'Choosing a company', eyebrow: 'Choosing a digital twin company', title: 'Four questions to ask any digital twin company you compare',
      lead: 'Use these with us and with everyone else on your list. They show early whether a supplier has thought about the years after the first machine, or only about how to win the first order.',
      items: [
        { q: 'Can you prove the model on our past data?', why: 'It should find failures you already had before you rely on it.' },
        { q: 'Which part do we own?', why: 'With us, your data is yours and the twin is licensed to you. Know the answer from every supplier.' },
        { q: 'What will the second machine cost?', why: 'The first one pays for the model. The next should cost much less.' },
        { q: 'Who looks after it in year three?', why: 'Machines and products change, and the model has to follow.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'More detail', eyebrow: 'More detail', title: 'Look closer: our digital twin services, guides and industries', lead: 'These pages go into the detail behind this overview. If you want a budget first, begin with the cost guide. If you want to know what your data can do, take the readiness check.',
      items: [
        { name: 'Digital twins for physical assets', text: 'Machines, lines and utilities.', to: 'digital-twin-physical-assets' },
        { name: 'Digital twins for operations', text: 'Production, stock, deliveries and planning.', to: 'digital-twin-operations' },
        { name: 'AI for manufacturing', text: 'Use cases in the plant, from inspection to maintenance.', to: 'industry-manufacturing' },
        { name: 'How much does a digital twin cost?', text: 'What each line of a quote pays for, and a payback calculator.', to: 'guide-digital-twin-cost' },
        { name: 'Digital twin using existing PLC and machine data', text: 'Check what your own data can do.', to: 'guide-digital-twin-existing-plc-data' },
        { name: 'Digital twin in manufacturing: types and examples', text: 'Results from real plants, and a check whether you need one.', to: 'guide-digital-twin-in-manufacturing' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Before you contact us', lead: 'Industries, location, data and time.',
    items: [
      { q: 'Which industries do you build digital twins for?', a: 'Mainly manufacturing, from moulding and machining to process plants. Utilities such as compressors, chillers and pumps are a common start in any plant. Twins of operations also fit distribution and logistics.' },
      { q: 'Do you work outside Bengaluru?', a: 'Yes. Most of the work is done remotely, and we plan visits for the survey and going live anywhere in India, the UAE and Saudi Arabia. Travel is agreed with you before it is booked.' },
      { q: 'Do we need new sensors first?', a: 'Usually not to start. We begin with the PLC, meters and records you have, and suggest a sensor only where a reading is missing and the machine is worth it.' },
      { q: 'Is this the same as predictive maintenance?', a: 'Predictive maintenance is one use of a twin, and often the first to pay back. The same model can later test speeds, settings and new products.' },
      { q: 'Can the twin run inside our plant?', a: 'Yes. It can run on a computer in the plant or in your own cloud account. Your machine data can stay on site.' },
    ],
  },
  enquiry: {
    title: 'Tell us about your first machine',
    text: 'A specialist will look at it with you for 30 minutes. If a twin will not pay back, we will say so.',
    question: 'Which machine or process is it, and where are you?',
    example: 'For example: a cable plant in Pune. The extruder stops twice a month and the maintenance team finds out too late.',
  },
};
