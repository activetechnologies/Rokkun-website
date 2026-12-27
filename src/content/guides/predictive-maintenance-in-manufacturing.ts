/** Guide "Predictive maintenance in manufacturing". To check the figures again: pnnl.gov/projects/om-best-practices/maintenance-approaches, NIST "Maintenance Costs and Advanced Maintenance Techniques in Manufacturing Machinery" (Thomas and Weiss, 2021), reliamag.com electric motor failure statistics (IEEE 1985, EPRI 1982), sensor list prices of October and November 2026. */
import { calcWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Predictive maintenance in manufacturing: cost and payback | Rokkun',
    description: 'Predictive maintenance in manufacturing: which machines suit it, which sensor sees which fault, prices in India, and a payback calculator for your machine.',
  },
  need: 'Predictive maintenance',
  hero: {
    eyebrow: 'Guide',
    title: 'Predictive maintenance in manufacturing',
    lead: 'Predictive maintenance repairs a machine when its readings show wear, before it stops. It pays on a few machines in most plants and is wasted on the rest. The good candidates hold up the whole line, fail slowly, and have failed in the same way before.',
    button: 'Ask about your machine',
    facts: ['For maintenance, plant and finance heads', 'Prices checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'types', chapter: 'Four strategies', eyebrow: 'Maintenance strategies', title: 'Reactive, preventive or predictive: when each one is right',
      lead: 'Every plant needs a mix of these. The skill is in giving each machine the cheapest strategy that is good enough, and keeping the expensive one for machines that earn it.',
      head: ['Strategy', 'When you repair', 'Right for'], strong: 0,
      rows: [
        { cells: ['Reactive', 'After it breaks', 'Cheap parts with a spare on the shelf, such as a small fan'] },
        { cells: ['Preventive', 'On a date or after a number of hours', 'Parts that wear evenly, such as filters, belts and oil'] },
        { cells: ['Condition-based', 'When a reading passes a limit', 'Motors, pumps and gearboxes where one value tells the story'] },
        { cells: ['Predictive', 'When a model expects a failure, with time to plan', 'Costly machines whose failures build up over days or weeks'] },
      ],
      note: 'Condition-based maintenance is the usual first step. Its stored readings are what a predictive model learns from later.',
    },
    {
      type: 'stats', id: 'numbers', chapter: 'What it saves', eyebrow: 'What the studies found', title: 'How much predictive maintenance saves, in published studies',
      lead: 'Two public research bodies in the United States give the figures that are quoted most. Read them as a direction for your plan. Your own log of stops is better evidence.',
      items: [
        { value: '8% to 12%', text: 'Estimated saving in maintenance cost against a purely preventive programme. Where most repairs are reactive today, it could reach 30% to 40% (source 1).' },
        { value: '18.5%', text: 'Less unplanned downtime in plants that lean on predictive maintenance than in those that lean on preventive (source 2).' },
        { value: '52.7%', text: 'Less unplanned downtime in plants that rely on both than in plants that mostly repair after a failure (source 2).' },
      ],
    },
    {
      type: 'table', id: 'choose', chapter: 'Choose the machine', eyebrow: 'Where to start', title: 'Which machine to start with: five signs of a good first one',
      lead: 'Take your list of last year’s stops and mark each machine against these five points. A machine with four or five is a good first project. With two or fewer, choose another.',
      head: ['Sign', 'Good first machine', 'Leave it for later'], strong: 1,
      rows: [
        { cells: ['Cost of a stop', 'The whole line waits', 'Another machine takes over'] },
        { cells: ['How it fails', 'Slowly: heat, noise, vibration or current rise first', 'Suddenly, such as an electronic board'] },
        { cells: ['How often', 'Several times in two years, in the same way', 'Once in ten years'] },
        { cells: ['Time to repair', 'Parts take days to arrive', 'Fixed in ten minutes'] },
        { cells: ['How many alike', 'Several of the same kind', 'The only one in the plant'] },
      ],
    },
    {
      type: 'table', id: 'sensors', chapter: 'Sensors', eyebrow: 'Condition monitoring', title: 'Which sensor sees which fault, and what it costs in India',
      lead: 'Bearings caused 41% to 44% of the failures in two large surveys of electric motors, so vibration is often the first sensor to buy. Prices are list prices for one sensor before GST.', leadSource: 3,
      head: ['Reading', 'Faults it shows', 'Sensor price'], strong: 0,
      rows: [
        { cells: ['Vibration', 'Bearing wear, imbalance, misalignment, loose mounting', '₹5,000 to ₹50,000'], sources: [4] },
        { cells: ['Temperature', 'Poor lubrication, overload, blocked cooling', '₹2,000 to ₹10,000'], sources: [5] },
        { cells: ['Motor current', 'Overload, blockage, rising friction', 'Often free, if the drive already reports it'] },
        { cells: ['Pressure and flow', 'Pump wear, leaks, clogged filters', 'Often in the PLC already'] },
        { cells: ['Oil sample', 'Metal particles, water, old oil', 'Sent to a laboratory a few times a year'] },
      ],
      note: 'The sensor is the small part of the bill. Fitting it, naming its signal, and having someone who acts on the warning cost more. Before you buy any, check [what your PLC already records](guide-digital-twin-existing-plc-data).',
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'Predictive maintenance cost', title: 'Predictive maintenance prices in India, by size of project',
      lead: 'These are the ranges from our [digital twin cost guide](guide-digital-twin-cost), because a predictive model of a machine is the first job of many twins. Rokkun works in the same range. GST is extra.',
      unit: '₹ lakh', max: 120, ticks: [0, 30, 60, 90, 120],
      rows: [
        { name: 'Condition monitoring of one machine', text: 'Sensors, stored readings and alarms at fixed limits.', price: '₹80,000 to ₹4.5 lakh', time: 'About 6 weeks', from: 0.8, to: 4.5, source: 6 },
        { name: 'Prediction for one critical machine', text: 'A model tested on your past failures, with warnings your team can act on.', price: '₹15 lakh to ₹35 lakh', time: '4 to 6 months', from: 15, to: 35, source: 6 },
        { name: 'The same model on 5 to 20 similar machines', text: 'The first model is reused and set up for each machine.', price: '₹40 lakh to ₹1.2 crore', time: '8 to 12 months', from: 40, to: 120, source: 6 },
      ],
      notes: [
        { title: 'Many plants should stop at the first row', text: 'If fixed limits already warn you a week ahead, a model adds little. Move up only when alarms come too late or too often.' },
        { title: 'Yearly costs come on top', text: 'Software, hosting, replacement batteries and retraining. Ask for each as its own line in the quote.' },
      ],
    },
    {
      type: 'calc', id: 'payback', chapter: 'Payback calculator', eyebrow: 'Predictive maintenance ROI', title: 'Will it pay back? Work it out for one machine in your plant', currency: 'INR',
      lead: 'Use the log of one machine and your own numbers. The ones shown are an example of a machine that stops for ten hours in a normal month and holds up the line behind it.',
      fields: [
        { id: 'hours', label: 'Unplanned stops, hours a month', help: 'From the log of this one machine.', value: 10 },
        { id: 'rate', label: 'Cost of one stopped hour, {cur}', help: 'Lost margin, idle wages and scrap. Use margin, not sales.', value: 50000 },
        { id: 'share', label: 'Hours you expect to avoid, %', help: 'Only stops that gave a warning first.', value: 35, max: 100 },
        { id: 'build', label: 'Project cost, {cur}', help: 'With sensors, fitting and your own team’s time.', value: 2000000 },
        { id: 'run', label: 'Yearly cost, {cur}', help: 'Software, hosting and upkeep.', value: 400000 },
      ],
      example: { big: '14 months', saved: '₹21 lakh', net: '₹17 lakh', need: '24% of the stopped hours' },
      result: { ...calcWords,
        neverText: 'At these numbers the yearly cost is as high as the saving. Try a machine that stops more often, or start with condition monitoring.',
        need: 'To pay back in two years, it must avoid', needValue: '{n}% of the stopped hours', needOver: 'more hours than you lose today',
        sentence: 'From the payback calculator: {hours} stopped hours a month, {cur}{rate} an hour, {share}% avoided, project {cur}{build}, yearly {cur}{run}. Result: {result}.',
        caveat: 'Counted from the day the warnings are in use, and for avoided stops only. Nothing is sent unless you send it to us.',
      },
    },
    {
      type: 'flow', id: 'plan', chapter: 'First six months', eyebrow: 'How to start', title: 'The first six months, from a list of stops to a first warning',
      lead: 'This is our own plan for one critical machine that has some history. Each stage ends with something you keep, so you can stop after any of them without losing the work.',
      items: [
        { time: 'Weeks 1 to 2', name: 'Read the log', text: 'Rank machines by hours lost and choose one failure.' },
        { time: 'Weeks 3 to 6', name: 'Fit and connect', text: 'Add missing sensors in a planned stop. Store every reading.' },
        { time: 'Weeks 7 to 12', name: 'Set limits', text: 'Alarms at fixed limits. This already catches the plain cases.' },
        { time: 'Months 4 to 5', name: 'Test a model', text: 'Replay past failures. Count early, late and false warnings.' },
        { time: 'Month 6', name: 'Use it', text: 'A warning opens a job for a named person, who reports what they found.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'From your machine’s data to a budget: three pages to go on',
      lead: 'Find out first whether your machine data is ready, because that decides how many sensors you need. Then set the budget, and look at how we build a model for a machine or a line.',
      items: [
        { name: 'Digital twin using existing PLC and machine data', text: 'Which signals help, and a readiness check.', to: 'guide-digital-twin-existing-plc-data' },
        { name: 'How much does a digital twin cost?', text: 'What each line of a quote pays for.', to: 'guide-digital-twin-cost' },
        { name: 'Digital twins for physical assets', text: 'What we build for machines and lines, and how the work runs.', to: 'digital-twin-physical-assets' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common maintenance questions',
    items: [
      { q: 'What is the difference between preventive and predictive maintenance?', a: 'Preventive maintenance follows the calendar or a counter: change the bearing every 8,000 hours. Predictive maintenance follows the machine: change it when its vibration shows that it will not last until the next planned stop. The first is simpler, and it replaces some parts that were still good.' },
      { q: 'How much data do we need?', a: 'For alarms at fixed limits, a few weeks of normal running is a start. For a model that predicts one kind of failure, that failure should be in your records several times, with the readings before it. Without that, start with monitoring and let the history build up.' },
      { q: 'What if it gives false alarms?', a: 'It will give some. Agree before the project how many a month your team accepts, and count them. If people stop believing the warnings, the system is worth nothing, so we would rather miss a doubtful case at first than send one warning too many.' },
      { q: 'Does it work on a 20-year-old machine?', a: 'Usually, yes. Clamp-on vibration, temperature and current sensors do not need the controller. Older machines are often the better candidates, because they fail more often and leave more to learn from.' },
      { q: 'Can the data stay in the plant?', a: 'Yes. The readings and the model can run on one computer on site. The cloud helps when several plants share a model or when your team wants to look at the machine from elsewhere.' },
      { q: 'Does it replace our maintenance team?', a: 'No. A model says that something is changing and how fast. Your team knows what to open, what to order, and whether last week’s repair explains the reading. Bring them in when you choose the machine.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures on maintenance and prices here come from', lead: 'The savings come from public research in the United States, where wages and machines differ from India. Prices are from public lists in India and can change without notice.',
    items: [
      { by: 'Pacific Northwest National Laboratory, USA', what: 'O&M Best Practices: maintenance approaches, adapted from the federal guide of 2010. The savings are estimates.' },
      { by: 'National Institute of Standards and Technology, USA', what: 'Maintenance Costs and Advanced Maintenance Techniques in Manufacturing Machinery: Survey and Analysis, 2021. The survey had 71 usable answers.' },
      { by: 'IEEE and EPRI motor surveys', what: 'IEEE, 1985: bearings 44% of 360 failures in motors above 200 hp. EPRI, 1982: 41% of failures in motors of 100 hp and more in power plants. Read in a later summary of both.' },
      { by: 'An online marketplace in India', what: 'List prices of industrial vibration sensors, October 2026, as collected by an Indian software company.' },
      { by: 'A software company in India', what: 'Prices of machine sensors for manufacturers, November 2026.' },
      { by: 'Suppliers in India', what: 'The price lists behind our guide “How much does a digital twin cost?”, 2026. Ranges are our summary.' },
    ],
  },
  enquiry: {
    title: 'Ask about your machine',
    text: 'Tell us which machine stops and how often. We will say whether prediction, simple monitoring or a spare part is the better buy.',
    question: 'Which machine is it, and how does it fail?',
    example: 'For example: the gearbox on our mixer has failed three times in two years, and each time the line stood for two days.',
  },
};
