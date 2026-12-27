/** Guide "Digital twin in manufacturing: types and examples". To check the figures again: ISO 23247-1:2021, Kritzinger and others "Digital Twin in manufacturing: A categorical literature review and classification" (IFAC-PapersOnLine, 2018), NIST AMS 100-61 "Economics of Digital Twins" (2024), doi.org/10.3389/fmech.2025.1655565 (metalworking plant in Ecuador). */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Digital twin in manufacturing: types and examples | Rokkun',
    description: 'Digital twin in manufacturing, explained with examples: four types, published results with their limits, prices in India, and a check whether you need one.',
  },
  need: 'Digital twin',
  hero: {
    eyebrow: 'Guide',
    title: 'Digital twin in manufacturing: types and examples',
    lead: 'A digital twin is a model of a machine, line or plant that is kept up to date with real data and helps with a decision. Start with the smallest type that answers a question you have, and check first whether monitoring would do.',
    leadSource: 1,
    button: 'Ask about your plant',
    facts: ['For plant, operations and engineering heads', 'Checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'is', chapter: 'Is it a twin?', eyebrow: 'Model, shadow or twin', title: 'Digital model, digital shadow or digital twin: how they differ',
      lead: 'Suppliers use one word for three things. Researchers separate them by how the data flows between the machine and its copy, and that is the first question to ask about any offer.', leadSource: 2,
      head: ['Name', 'How data flows', 'What you can do with it'], strong: 0,
      rows: [
        { cells: ['Digital model', 'By hand, in both directions', 'Plan a new line, or try a layout before you build it'] },
        { cells: ['Digital shadow', 'From the machine to the model by itself', 'See what is happening, compare it with normal, get a warning'] },
        { cells: ['Digital twin', 'By itself in both directions', 'Test a change in the model, then send the new setting to the machine'] },
      ],
      note: 'Most projects sold as twins are shadows with a person at the end who decides. That is often the right design: a wrong setting on a real machine is expensive. We call it a twin too, and we say who makes the change.',
    },
    {
      type: 'table', id: 'types', chapter: 'Four types', eyebrow: 'Types of digital twin', title: 'Four types of digital twin in a factory, and what each answers',
      lead: 'They grow from one part to a whole process. Begin with the type that answers a question you already have. A twin of the entire plant is a poor first project for almost everyone.',
      head: ['Type', 'The question it answers', 'What it needs', 'Good first project?'], strong: 0,
      rows: [
        { cells: ['Component', 'How long will this bearing, seal or tool last?', 'Vibration, temperature or load of that part', 'Yes, if the part stops the line'] },
        { cells: ['Machine', 'What happens if we change speed, setting or product?', 'PLC signals, power and quality records', 'Yes'] },
        { cells: ['Line', 'Where is the bottleneck, and what would remove it?', 'Counts, cycle times and stops of every station', 'Yes, if every station already counts'] },
        { cells: ['Process or plant', 'What does a late order or a new shift do to everything else?', 'Data from ERP, planning and several lines', 'No. Come here after one that works'] },
      ],
      note: 'A twin of one machine can usually start from data you already have. See [which PLC signals help](guide-digital-twin-existing-plc-data) before you buy sensors.',
    },
    {
      type: 'table', id: 'examples', chapter: 'Examples', eyebrow: 'Digital twin examples', title: 'Digital twin examples in manufacturing, with their results',
      lead: 'We looked for plants that published figures and list what each one reported. The last column says how far you can trust the number, which most lists of examples leave out.',
      head: ['Plant', 'What the twin covers', 'What was reported', 'Keep in mind'], strong: 2,
      rows: [
        { cells: ['Metalworking plant, Ecuador', 'Milling, welding, material flow and a treatment tank', 'Downtime from 500 to 300 hours a year, material waste from 100 to 70 tons', 'Six months before and six after, in one plant. The authors built the twin'], sources: [3] },
        { cells: ['Car plant', 'A production process', 'Cycle time from 14 to 17 hours down to 9 to 10 hours, and 37% less machine downtime', 'Reported in a review by a US government institute, not measured by it'], sources: [4] },
        { cells: ['Cement plant, China', 'The whole plant, from construction on', '30% lower cost of operation and maintenance', 'A project of about $136 million. Few plants compare'], sources: [4] },
      ],
      note: 'The plant in Ecuador put its cost at $250,000, with $25,000 a year to run it. Successful projects are published more often than failed ones, so plan with half of what you read.',
      noteSource: 3,
    },
    {
      type: 'table', id: 'uses', chapter: 'Uses by industry', eyebrow: 'Applications', title: 'What a first twin could do in six kinds of Indian factories',
      lead: 'These are our own suggestions to start a discussion, and not client results. Each one is small enough for a single machine and ends in a decision that someone makes.',
      head: ['Factory', 'First twin', 'The decision it helps with'], strong: 0,
      rows: [
        { cells: ['Auto components', 'A press or CNC machine', 'When to change the tool'] },
        { cells: ['Plastics', 'A moulding machine and its chiller', 'Which settings hold quality when the material changes'] },
        { cells: ['Food and dairy', 'A pasteuriser or cold store', 'When to clean, and how low the power can go safely'] },
        { cells: ['Pharma', 'A dryer or coating pan', 'When the batch is ready, with a record for the auditor'] },
        { cells: ['Textiles', 'A stenter frame', 'The fastest speed that still dries the fabric'] },
        { cells: ['Steel and castings', 'A furnace', 'When to charge and hold, to use less power per ton'] },
      ],
    },
    {
      type: 'check', id: 'need', chapter: 'Do you need one?', eyebrow: 'Quick check', title: 'Do you need a digital twin, or is something simpler enough?',
      lead: 'Think of one machine or line and tick what is true. A low score is good news: it means that a cheaper tool will do the job, and the result tells you which one to look at first.',
      items: [
        { text: 'One decision about it comes up every week', help: 'Such as when to service, or which speed to run.', gap: 'Name the decision first. Without one, a twin is an expensive picture.' },
        { text: 'A wrong decision costs us real money', help: 'In stops, scrap, power or late orders.', gap: 'Work out what one wrong decision costs with your finance team.' },
        { text: 'Trying it out on the real machine is slow or risky', help: 'Or needs a stop you cannot afford.', gap: 'If you can safely try it on the machine, do that. It is cheaper than a model.' },
        { text: 'Several things change at the same time', help: 'Product, material, season, speed or operator.', gap: 'If one value tells the story, an alarm at a fixed limit is enough.' },
        { text: 'The machine already gives us data', help: 'From a PLC, meters or records, for three months or more.', gap: 'Start to store signals now. You need them for any next step.' },
        { text: 'We have more than one like it', help: 'In this plant or another.', gap: 'Look for a similar machine, so that the first model can be used again.' },
        { text: 'Someone will act on what it says', help: 'A named person with time and permission.', gap: 'Name the person who will act on the result.' },
      ],
      levels: [
        { upTo: 2, title: 'Start with the basics', text: 'Counting stops and measuring power will teach you more than a twin at this point.' },
        { upTo: 4, title: 'Monitoring is enough for now', text: 'Stored readings with alarms cost ₹80,000 to ₹4.5 lakh for one machine, and a twin can use them later.' },
        { upTo: 6, title: 'A twin is worth a closer look', text: 'Close the gaps below, then test the idea on past data before you pay for the full version.' },
        { upTo: 7, title: 'A good case for a first twin', text: 'You have the question, the data and the owner. Agree the number it should move, then begin.' },
      ],
      ...checkWords, sentence: 'From the check “do you need a twin”: {n} of {total}. Not true yet: {gaps}.',
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'Digital twin prices', title: 'What each step costs in India, from monitoring to many twins',
      lead: 'The ranges are the ones in our [digital twin cost guide](guide-digital-twin-cost), which also explains what each line of a quote pays for. Rokkun works in the same range.', leadSource: 5,
      unit: '₹ lakh', max: 120, ticks: [0, 30, 60, 90, 120],
      rows: [
        { name: 'Monitoring of one machine', text: 'Readings, running time and alarms, without a model.', price: '₹80,000 to ₹4.5 lakh', time: 'About 6 weeks', from: 0.8, to: 4.5, source: 5 },
        { name: 'Digital twin of one machine', text: 'Sensors, a model, and one decision it helps with.', price: '₹15 lakh to ₹35 lakh', time: '4 to 6 months', from: 15, to: 35, source: 5 },
        { name: 'The same twin on 5 to 20 similar machines', text: 'The first model is reused for each machine.', price: '₹40 lakh to ₹1.2 crore', time: '8 to 12 months', from: 40, to: 120, source: 5 },
      ],
      notes: [
        { title: 'Small plants: check the simple option first', text: 'The same US institute notes that for a small firm with costly machines, sensors and tracking may pay better than a full twin. We agree.', source: 4 },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From examples to your own machine: three pages to go on with',
      lead: 'Do the data check for one machine first. If the machine passes, work out the payback with the calculator in the cost guide, and then talk to us or anyone else about a first twin.',
      items: [
        { name: 'Digital twin using existing PLC and machine data', text: 'Which signals help, and a readiness check.', to: 'guide-digital-twin-existing-plc-data' },
        { name: 'How much does a digital twin cost?', text: 'What a quote covers, and a payback calculator.', to: 'guide-digital-twin-cost' },
        { name: 'Digital twin company in India', text: 'What we build, prices and how we work.', to: 'digital-twin-india' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common twin questions',
    items: [
      { q: 'What is the difference between a digital twin and a simulation?', a: 'A simulation answers “what if” with numbers that someone typed in. A digital twin uses the same kind of model but takes its starting point from the real machine, again and again. If your question comes up once, such as the layout of a new line, a simulation is enough.' },
      { q: 'Does a digital twin need a 3D model?', a: 'No. 3D helps with training, layout and finding a part in a large plant. For most decisions about maintenance, quality or power, a few clear charts are quicker to read and cheaper to keep up to date.' },
      { q: 'Is there a standard for digital twins in manufacturing?', a: 'Yes, ISO 23247. It describes the parts of a twin for manufacturing and how they exchange information. It does not certify a product, so ask a supplier which part of the standard they follow and why.' },
      { q: 'Do we have to buy a platform first?', a: 'Not for a first twin. A platform makes sense when you run many twins. For one machine, start with stored data and a model that you can take with you. Check that you can export both.' },
      { q: 'How long until we see a result?', a: 'For one machine with usable data, plan four to six months to a working twin. You should see a test on your own past data well before that, and it is the best moment to decide whether to go on.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the definitions and examples in this guide come from', lead: 'We left out examples that only a seller of digital twins has published. Even so, these results are single cases, and none of them promises the same result in your plant.',
    items: [
      { by: 'ISO 23247-1:2021', what: 'Digital twin framework for manufacturing, overview and general principles. The definition in this guide is our plain wording.' },
      { by: 'IFAC-PapersOnLine, 2018', what: 'Digital Twin in manufacturing: A categorical literature review and classification, by Kritzinger and others.' },
      { by: 'Frontiers in Mechanical Engineering, 2025', what: 'Study of a digital twin in a metalworking plant in Ecuador over twelve months. The return in the paper is a simplified estimate by its authors.' },
      { by: 'National Institute of Standards and Technology, USA', what: 'Economics of Digital Twins: Costs, Benefits, and Economic Decision Making, AMS 100-61, 2024.' },
      { by: 'Suppliers in India', what: 'The price lists behind our guide “How much does a digital twin cost?”, 2026. Ranges are our summary.' },
    ],
  },
  enquiry: {
    title: 'Ask about your plant',
    text: 'Describe the machine or line and the decision you want help with. We will tell you which type fits, or whether something simpler does.',
    question: 'Which decision would you like to make better?',
    example: 'For example: we never know how fast we can run the dryer when the weather changes, so we run it slowly all year.',
  },
};
