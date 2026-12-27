/** Guide "AI in manufacturing". To check the figures again: iot-analytics.com "AI in machine building 2026" (May 2026, 120 decision-makers), Sandia "Visual Inspection Reliability for Precision Manufactured Parts" (Human Factors, 2015), and the price lists of the guide "AI development cost in India". */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI in manufacturing: uses, prices and where to start | Rokkun',
    description: 'AI in manufacturing in plain words: eight uses, the data each one needs, prices in India, and a check that shows if your idea is a good first project.',
  },
  need: 'AI in manufacturing',
  hero: {
    eyebrow: 'Guide',
    title: 'AI in manufacturing: what it does and where to start',
    lead: 'AI already inspects parts, warns of breakdowns and reads purchase orders in factories. In India, a first project costs from ₹3 lakh for reading documents up to ₹35 lakh for predicting failures. Start with one use, on one line, for a number that you already count.',
    button: 'Ask about your plant',
    facts: ['For owners, plant heads and IT heads', 'Checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'uses', chapter: 'Eight uses', eyebrow: 'AI use cases in manufacturing', title: 'Eight uses of AI in manufacturing, and the data they need',
      lead: 'Look for the row that names your most expensive problem, then read its last column. If that data does not exist yet, collecting it is your first project, and it is a cheap one.',
      head: ['Use', 'What it does', 'Data you need first'], strong: 0,
      rows: [
        { cells: ['Quality inspection', 'A camera finds scratches, missing parts or wrong labels', 'Pictures of good parts and of every kind of defect'] },
        { cells: ['Predictive maintenance', 'Warns that a machine is wearing out', 'Machine readings and a log of past failures'] },
        { cells: ['Process settings', 'Suggests settings that cut scrap or power', 'Settings, material and quality result of each batch'] },
        { cells: ['Demand and stock', 'Forecasts what will sell and what to order', 'Two years or more of orders by product'] },
        { cells: ['Production planning', 'Proposes a new plan when an order or machine drops out', 'Routings, changeover times and live order status'] },
        { cells: ['Orders and invoices', 'Reads them and types them into your ERP', 'A few hundred real documents'] },
        { cells: ['Questions on the shop floor', 'Answers from manuals and work instructions, in local languages', 'Manuals that are up to date'] },
        { cells: ['Safety', 'A camera notices people without helmets or in a danger zone', 'Camera pictures, and consent and rules agreed with staff'] },
      ],
    },
    {
      type: 'bars', id: 'adoption', chapter: 'What others use', eyebrow: 'AI adoption', title: 'What machine builders already use AI for in their factories',
      lead: 'A research company asked 120 decision-makers at machine builders in 2026. The shares count companies that use AI fully or in part for the task in their own production.', leadSource: 1,
      unit: '% of companies asked', max: 100, ticks: [0, 25, 50, 75, 100],
      rows: [
        { name: 'Predictive maintenance', text: '18% use it fully and 36% in part.', price: '54%', from: 0, to: 54, source: 1 },
        { name: 'Automating workflows', text: 'Work around production, such as reports and handovers.', price: '37%', from: 0, to: 37, source: 1 },
        { name: 'Machine vision', text: 'Cameras that inspect, count or guide.', price: '35%', from: 0, to: 35, source: 1 },
      ],
      notes: [
        { title: 'What holds them back', text: '54% call the cost of AI a critical barrier. 43% name data that is not ready, and the same share name missing skills.', source: 1 },
        { title: 'Read it with care', text: 'Machine builders have more engineers and data than most factories. In a plant that makes parts or food, expect lower shares.' },
      ],
    },
    {
      type: 'stats', id: 'inspection', chapter: 'Quality inspection', eyebrow: 'Visual inspection', title: 'Why quality inspection is often the first use of AI to pay',
      lead: 'People find it hard to look for rare defects for hours. A US national laboratory measured how trained inspectors do on precision parts. Test yours before you judge a camera.', leadSource: 2,
      items: [
        { value: '85%', text: 'of the defective parts were found by the 82 inspectors. The authors put the industry average at about 80%.' },
        { value: '35%', text: 'of the good parts were rejected by mistake, which means scrap or a second check.' },
        { value: '50 to 100', text: 'pictures of each defect are a useful start for a first test of a camera. This is our own rule of thumb, and rare defects take longest to collect.' },
      ],
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'Cost of AI in manufacturing', title: 'What AI in manufacturing costs in India, by kind of project',
      lead: 'These ranges come from price lists that Indian suppliers published in 2026. Our own fixed-price projects [start at US$10,000](guide-software-development-rates), about ₹9.3 lakh. Cameras, lights and sensors may be extra, and so is GST.',
      unit: '₹ lakh', max: 80, ticks: [0, 20, 40, 60, 80],
      rows: [
        { name: 'Reading orders or invoices', text: 'One type of document, one connection to your ERP.', price: '₹3 lakh to ₹8 lakh', time: '3 to 10 weeks', from: 3, to: 8, source: 3 },
        { name: 'Camera inspection, small', text: 'One product, one station, clear defects.', price: '₹8 lakh to ₹15 lakh', from: 8, to: 15, source: 4 },
        { name: 'Planning or forecasting, connected', text: 'Works across several steps with your ERP, and people approve.', price: '₹8 lakh to ₹25 lakh', time: '10 to 24 weeks', from: 8, to: 25, source: 3 },
        { name: 'Predictive maintenance of a first machine', text: 'Sensors where needed and a model tested on past failures.', price: '₹15 lakh to ₹35 lakh', time: '4 to 6 months', from: 15, to: 35, source: 3 },
        { name: 'Camera inspection, large', text: 'Many products or lines, at production speed.', price: '₹35 lakh to ₹80 lakh', from: 35, to: 80, source: 4 },
      ],
      notes: [
        { title: 'The second line costs less', text: 'Connections, labelled pictures and training can be used again. Ask for the price of the next line in the first quote.' },
        { title: 'What cameras changed in one plant', text: 'We put cameras on moulding presses that show staff which press to clean. Defective parts fell from 15% to 11% within six months, though other things may also have changed on the line. [Read the case study](case-press-monitoring).' },
      ],
    },
    {
      type: 'check', id: 'first', chapter: 'Check your idea', eyebrow: 'First project check', title: 'Is your idea a good first AI project? Tick what is true today',
      lead: 'Take one idea at a time and compare the scores. The best first project is seldom the most impressive one. It is small, somebody wants it, and its result can be counted.',
      items: [
        { text: 'It costs us money every week', help: 'In scrap, stops, hours or late orders.', gap: 'Put a rupee figure on the problem, even a rough one.' },
        { text: 'We can count it today', help: 'Such as reject rate, hours or days.', gap: 'Measure it for four weeks before anything is built.' },
        { text: 'It happens often', help: 'At least many times a week.', gap: 'Choose a task that repeats more often. AI learns from repetition.' },
        { text: 'The data exists, or we can collect it in a month', help: 'Pictures, readings or documents.', gap: 'Start to collect the data now. One station is enough.' },
        { text: 'A person can check the result', help: 'Before it reaches a customer or a machine.', gap: 'Plan who checks the result in the first months.' },
        { text: 'It fits one line, one product or one document', help: 'And can be copied later.', gap: 'Cut the idea down to one line, product or document.' },
        { text: 'The shift leader wants it', help: 'And was asked.', gap: 'Ask the people on the shift what they would change about it.' },
        { text: 'A simpler fix has been tried', help: 'A guide pin, a checklist, a better light.', gap: 'Try the simple fix first. It may be all you need.' },
      ],
      levels: [
        { upTo: 2, title: 'Not yet', text: 'Keep the idea on the list and look at another one. The first two gaps show why.' },
        { upTo: 5, title: 'Prepare it first', text: 'A month of counting and collecting can turn this into a good project.' },
        { upTo: 7, title: 'A strong candidate', text: 'Close the gaps below, then test it on real cases before you buy anything.' },
        { upTo: 8, title: 'Start with this one', text: 'Agree the number, the target and an end date, and begin with a test.' },
      ],
      ...checkWords, sentence: 'From the first project check: {n} of {total}. Not true yet: {gaps}.',
    },
    {
      type: 'flow', id: 'plan', chapter: 'First 90 days', eyebrow: 'How to begin', title: 'The first 90 days of AI in a plant, from an idea to a decision',
      lead: 'This is our own plan for one use on one line. It is short on purpose: after three months you should know from your own numbers if it is worth going on, and what it will cost.',
      items: [
        { time: 'Weeks 1 to 2', name: 'Count', text: 'Agree one number and write down its value today.' },
        { time: 'Weeks 3 to 5', name: 'Collect', text: 'Pictures, readings or documents, with the odd cases.' },
        { time: 'Weeks 6 to 9', name: 'Test beside people', text: 'The AI runs next to the present way of working. Nothing depends on it.' },
        { time: 'Weeks 10 to 12', name: 'Compare', text: 'Who was right, how often, and what did a mistake cost?' },
        { time: 'Week 13', name: 'Decide', text: 'Stop, improve, or put it to work on this line.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'See it in a real plant, and go deeper into two of the uses',
      lead: 'If scrap is your problem, start with the case study. If it is breakdowns, read about predictive maintenance. For orders, invoices and planning, the cost guide has the price ranges.',
      items: [
        { name: 'AI CCTV with the cameras you already have', text: 'What your cameras can see, and what video analytics costs.', to: 'guide-ai-for-existing-cctv-cameras' },
        { name: 'Case study: camera AI on moulding presses', text: 'Defective parts fell from 15% to 11% within six months.', to: 'case-press-monitoring' },
        { name: 'Predictive maintenance in manufacturing', text: 'Which machines suit it, sensors, and a payback calculator.', to: 'guide-predictive-maintenance-in-manufacturing' },
        { name: 'AI development cost in India', text: 'Price ranges, monthly costs and questions for suppliers.', to: 'guide-ai-implementation-cost-india' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common factory questions',
    items: [
      { q: 'Is AI worth it for a small manufacturer?', a: 'It can be, for one clear task. Reading orders or checking one product by camera can pay back in a plant with 50 people. A plan to use AI everywhere rarely does. Ask what the problem costs you a year, and do not spend more than that on solving it.' },
      { q: 'Do we need new machines?', a: 'Rarely. Cameras and clamp-on sensors work beside old machines, and many controllers can be read without changing their program. What you may need is a network connection on the shop floor and one computer in the plant.' },
      { q: 'Will AI replace our people?', a: 'In the uses above it takes over looking, typing and searching. People still decide what happens to a doubtful part and fix the machine. Tell your team early what will change, because they know the odd cases that the AI has to learn.' },
      { q: 'Does our production data leave the plant?', a: 'It does not have to. Camera inspection usually runs on a computer next to the line, since it has to answer in a fraction of a second. For other uses, agree in the contract where data is kept and that it is not used to train models for others.', link: { label: 'See private and sovereign AI', to: 'private-and-sovereign-ai' } },
      { q: 'Who should lead the project?', a: 'Someone from production who owns the number, with support from IT and an engineer who knows the line. When IT leads alone, the result often works in a test and is then ignored on the shift.' },
      { q: 'What is agentic AI in manufacturing?', a: 'It means AI that carries out several steps by itself, for example noticing a late delivery, checking stock, and preparing a changed plan for approval. It is useful in planning and purchasing. We would not let it change machine settings without a person.', link: { label: 'Read the guide to AI agents', to: 'guide-ai-agents-for-business' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures on AI in factories in this guide come from', lead: 'The survey covers machine builders, and the inspection study covers precision parts in the United States. Neither describes an Indian plant, so compare them with your own numbers.',
    items: [
      { by: 'IoT Analytics, May 2026', what: 'AI Adoption in Machine Building 2026. Survey of 120 decision-makers in 22 kinds of machine building.' },
      { by: 'Human Factors, journal, December 2015', what: 'Visual Inspection Reliability for Precision Manufactured Parts, Sandia National Laboratories. 82 inspectors, 140 parts, eight kinds of defects.' },
      { by: 'Suppliers in India', what: 'The price lists behind our guides to AI and digital twin costs, 2026. Ranges are our summary.' },
      { by: 'A software supplier in India', what: 'Prices for computer vision projects, 2026.' },
    ],
  },
  enquiry: {
    title: 'Ask about your plant',
    text: 'Tell us what costs you most: scrap, stops, late orders or paperwork. We will say where AI could help and where it would not.',
    question: 'What costs you most today?',
    example: 'For example: we reject 6% of our castings after machining, and nobody sees the defect before that.',
  },
};
