/** Guide "Digital twin using existing PLC and machine data". To check the figures again: doi.org/10.3390/s24051434, doi.org/10.3390/s20123493, NCSC "Secure connectivity principles for operational technology" (January 2026), and the OPC UA manual of a compact controller (firmware 4.4, licence). */
import type { GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Digital twin using existing PLC and machine data | Rokkun',
    description: 'How to build a digital twin from the PLC and machine data you already have: which signals help, how to connect them safely, and what is still missing.',
  },
  need: 'Digital twin',
  hero: {
    eyebrow: 'Guide',
    title: 'Digital twin using existing PLC and machine data',
    lead: 'Most machines with a PLC already record enough to start a digital twin. Stops, power and slow drift can all be read from the controller, without changing its program. Early bearing damage is the common exception, and needs a sensor of its own.',
    button: 'Ask about your machine',
    facts: ['For maintenance, automation and plant heads', 'Checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'have', chapter: 'What you already have', eyebrow: 'Existing machine data', title: 'Six sources of machine data that you probably already have',
      lead: 'Walk through this list with your maintenance and electrical teams. Each row is a source that many plants own and few use fully, and each tells a digital twin something different.',
      head: ['Source', 'What it records', 'What a twin can learn from it'], strong: 0,
      rows: [
        { cells: ['PLC', 'Run, idle and fault states, counts, cycle times, temperatures, pressures, set points', 'How the machine behaves for each product and setting, and what changed before a stop'] },
        { cells: ['Motor drives', 'Current, torque, speed and drive faults', 'Rising load at the same speed, an early sign of friction, wear or blockage'] },
        { cells: ['Energy meter', 'Power every few seconds or minutes', 'Power per part, idle running and compressed air leaks'] },
        { cells: ['SCADA or historian', 'The same signals, stored for months or years', 'Past failures to test the model on. This is often the most valuable source you have'] },
        { cells: ['Maintenance log', 'Date of each breakdown, part and repair', 'Which readings came before which failure. Without it, nobody can check a prediction'] },
        { cells: ['Quality records', 'Scrap and rejects by batch', 'Which settings lead to scrap'] },
      ],
      note: 'The two sources to look for first are stored history and the maintenance log. Live signals can be connected in weeks. History that was never saved cannot be bought.',
    },
    {
      type: 'table', id: 'speed', chapter: 'Is PLC data enough?', eyebrow: 'Signals and speed', title: 'When PLC data is enough, and when you still need a sensor',
      lead: 'It depends on how fast the thing you want to see happens. Most questions about output, power and slow drift can be answered from the PLC, but early bearing damage cannot.',
      head: ['Your question', 'How often you need a reading', 'Is the PLC enough?'], strong: 2,
      rows: [
        { cells: ['How long did it stop, and why?', 'At every change of state', 'Yes'] },
        { cells: ['Where does the power go?', 'Every 1 to 60 seconds', 'Yes, with a power meter or the drive’s own reading'] },
        { cells: ['Is a temperature or pressure drifting?', 'Every few seconds', 'Yes'] },
        { cells: ['Is each cycle getting slower or harder?', 'Once or a few times per cycle', 'Usually. A short event may have to be recorded inside the PLC first'] },
        { cells: ['Is a bearing starting to fail?', 'Thousands of times a second', 'Rarely. Add a vibration sensor that does the fast part itself'], sources: [2] },
      ],
      note: 'Why bearings are different: a motor at 1,500 revolutions a minute turns 25 times a second. One reading a second misses all of it. One published test system for bearings recorded 45,000 readings a second. Our guide to [predictive maintenance](guide-predictive-maintenance-in-manufacturing) lists which sensor sees which fault.',
    },
    {
      type: 'table', id: 'connect', chapter: 'How to connect', eyebrow: 'PLC connection', title: 'How to get the data out of a new, an old or a locked PLC',
      lead: 'Find the make, model and firmware version of the controller first. They decide which row you are in, what you need to buy and whether you have to ask the machine builder.',
      head: ['Your controller', 'How it is read', 'What to watch for'], strong: 1,
      rows: [
        { cells: ['Recent, with a network port', 'OPC UA, a standard that also passes on names and units', 'It may need a firmware update or a paid licence to switch on. One widely used compact controller needs both'], sources: [3] },
        { cells: ['Older, with a network port', 'Modbus TCP or the maker’s own protocol, through a gateway', 'You get numbers without names. Somebody has to match each one to a signal'] },
        { cells: ['Old, with a serial port only', 'A serial gateway, read slowly', 'Check that the port is free. The operator panel may be using it'] },
        { cells: ['Locked by the machine builder', 'Ask the builder for a list of readable signals', 'Do not break the lock. It can end the warranty and the safety approval'] },
        { cells: ['None, or not worth connecting', 'Clamp-on current sensor, vibration sensor, door or count sensor', 'You learn less, but running, stopped and overloaded are visible from day one'] },
      ],
    },
    {
      type: 'flow', id: 'path', chapter: 'From PLC to twin', eyebrow: 'Data path', title: 'From the PLC to a decision: the path your machine data takes',
      lead: 'Collect each signal once, near the machine, and let every use share that copy. Researchers who worked on digital twins for existing factories recommend the same approach.', leadSource: 1,
      items: [
        { name: 'Machine', text: 'The PLC runs as before. Its program is not changed.' },
        { name: 'Gateway', text: 'Reads chosen signals and adds time, name and unit.' },
        { name: 'History', text: 'Stores them, and keeps them if the network drops.' },
        { name: 'Model', text: 'Learns normal behaviour for each product and setting.' },
        { name: 'Check', text: 'Runs on past months and is compared with real failures.' },
        { name: 'Person', text: 'Gets one clear message and decides what to do.' },
      ],
      note: 'It is less data than people fear. 50 signals read once a second make 4.3 million readings a day, which one small industrial computer can store.',
    },
    {
      type: 'check', id: 'ready', chapter: 'Check your data', eyebrow: 'Readiness check', title: 'Is your machine data ready for a digital twin? Tick and see',
      lead: 'Think of one machine and tick what is true today. You see at once how close you are and what to do next. An engineer from the plant can answer all eight points in minutes.',
      items: [
        { text: 'The machine has a PLC, and we know its make and model', help: 'It is on the label inside the electrical panel.', gap: 'Note the make, model and firmware version from the panel label.' },
        { text: 'The PLC has a network port we may use', help: 'Ask your automation engineer or the machine builder.', gap: 'Ask whether the PLC can be networked. If not, plan for a gateway or clamp-on sensors.' },
        { text: 'We have the PLC program or a list of its signals', help: 'With names or comments, so that a number has a meaning.', gap: 'Ask the machine builder for the signal list. It saves the most time later.' },
        { text: 'Signals are already stored somewhere', help: 'In SCADA, a historian or files, for three months or more.', gap: 'Start storing now, even without a twin. Every month saved makes the model better.' },
        { text: 'Breakdowns are logged with date, part and cause', help: 'On paper is fine.', gap: 'From today, write down date, part and cause for every stop.' },
        { text: 'It has failed the same way several times', help: 'For example, the same seal or bearing.', gap: 'A prediction needs examples. Start with drift alarms, or choose a machine that repeats a failure.' },
        { text: 'We know what one stopped hour costs', help: 'A rough figure is enough.', gap: 'Work out the cost of a stopped hour with your finance team.' },
        { text: 'Somebody will act on a warning', help: 'A named person who can plan the repair.', gap: 'Name the person who will act on a warning before you build anything.' },
      ],
      levels: [
        { upTo: 2, title: 'Start by collecting', text: 'Connect the machine and store its signals. Monitoring already pays for that, and a twin can use the data later.' },
        { upTo: 5, title: 'Ready for monitoring', text: 'You can see stops, power and drift now. Close the gaps below while the history builds up.' },
        { upTo: 7, title: 'Close to ready', text: 'A first twin is realistic. Sort out the gaps below in the first weeks of the project.' },
        { upTo: 8, title: 'Ready for a first twin', text: 'You have what a first twin needs. Test the model on your past failures before anyone relies on it.' },
      ],
      count: '{n} of {total}', missing: 'What to do next', none: 'Nothing is missing from this list.',
      send: 'Send us these answers', chip: 'Your answers', sentence: 'From the readiness check: {n} of {total}. Not in place yet: {gaps}.', caveat: 'Nothing is sent unless you send it to us.',
    },
    {
      type: 'ask', id: 'safe', chapter: 'Connect safely', eyebrow: 'Safety and security', title: 'Six rules that protect production when you connect a PLC',
      lead: 'Put these in the contract with whoever connects your machine. The first four follow guidance from national cyber security agencies, and the last two come from our own work.', leadSource: 4,
      items: [
        { q: 'Connections start from the plant', why: 'The gateway sends data out. No port is opened for someone outside to come in.' },
        { q: 'Office systems never talk to the PLC', why: 'They read a copy of the history in a separate network zone.' },
        { q: 'You can cut the link at any time', why: 'Production must carry on when the link is off. Test it once before going live.' },
        { q: 'Every connection is logged', why: 'You can see who read what, and notice when something new appears.' },
        { q: 'Access is read-only', why: 'A user that cannot write to the PLC cannot change a setting by mistake.' },
        { q: 'The PLC scan time is measured', why: 'Compare it before and after connecting. If it rises, read fewer signals or read them less often.' },
      ],
    },
    {
      type: 'flow', id: 'plan', chapter: 'The first ten weeks', eyebrow: 'A realistic plan', title: 'The first ten weeks, from one failure to a clear decision',
      lead: 'Our own view, for one machine that can be connected. It ends with a decision to go on or stop. A full first twin usually takes four to six months and [costs ₹15 lakh to ₹35 lakh in India](guide-digital-twin-cost).',
      items: [
        { time: 'Week 1', name: 'Pick one failure', text: 'One machine, one failure, one cost.' },
        { time: 'Weeks 2 to 3', name: 'List the signals', text: '20 to 50 are usually enough. Match names and units.' },
        { time: 'Weeks 3 to 4', name: 'Connect and store', text: 'Read-only, and tested with the link cut.' },
        { time: 'Weeks 5 to 7', name: 'Compare with the log', text: 'Line up past failures and readings.' },
        { time: 'Weeks 8 to 10', name: 'Decide', text: 'See if the signals warned in time. Build the twin, add one sensor, or stay with monitoring.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'What a digital twin costs, and how we build one for a machine', lead: 'If your data is ready, set a budget next and test a quote against it. If you would rather see how a project runs first, look at what we build for machines and lines.',
      items: [
        { name: 'How much does a digital twin cost?', text: 'Price ranges in India and a payback calculator.', to: 'guide-digital-twin-cost' },
        { name: 'Digital twins for physical assets', text: 'What we build for machines and lines, and how the work runs.', to: 'digital-twin-physical-assets' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common data questions',
    items: [
      { q: 'Will reading the PLC slow down or stop the machine?', a: 'It should not, if few signals are read at a sensible pace. Read only what you need, start with one reading a second or slower, and compare the controller’s scan time before and after. Do the first connection in a planned stop.' },
      { q: 'Can a 20-year-old machine have a digital twin?', a: 'Often, yes. If the controller cannot be read, clamp-on current and vibration sensors show when the machine runs, how hard it works and how it shakes. The twin then knows less about settings and products, so it answers fewer questions.' },
      { q: 'How much history do we need?', a: 'For drift alarms, a few weeks of normal running is a start. To predict a certain failure, you need that failure in the records several times, with the readings that came before it. A plant with several identical machines gets there sooner, because their failures can be combined.' },
      { q: 'We already have SCADA. Do we still need a gateway?', a: 'Maybe not. If SCADA stores the signals you need often enough, the twin can read a copy of that history. Check two things: how often it stores a value, and whether it deletes or averages old data.' },
      { q: 'Does the data have to go to the cloud?', a: 'No. The history and the model can run on a computer in the plant. The cloud helps when several sites share one twin or your team needs it away from the plant.' },
      { q: 'Who owns the machine data?', a: 'Agree it in writing. With Rokkun, your data is always yours and the twin is licensed to you. Check your contract with the machine builder too, because some limit what you may read from the controller.', link: { label: 'See how it connects', to: 'digital-twin-physical-assets' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures and the advice in this guide come from', lead: 'Numbers in the text lead to this list. Rows without a number are our own engineering view, so ask your automation engineer whether they hold for your machine and your plant.',
    items: [
      { by: 'Sensors, journal, February 2024', what: 'From Sensors to Digital Twins toward an Iterative Approach for Existing Manufacturing Systems, by Renard and others, University of Reims.' },
      { by: 'Sensors, journal, June 2020', what: 'Low-Cost, High-Frequency, Data Acquisition System for Condition Monitoring of Rotating Machinery. The test data was recorded at 45,000 readings a second and analysed at 40,000.' },
      { by: 'A controller maker’s manual', what: 'OPC UA server of a widely used compact controller: firmware 4.4 or higher and a runtime licence.' },
      { by: 'UK National Cyber Security Centre and partner agencies', what: 'Secure connectivity principles for operational technology, January 2026.' },
    ],
  },
  enquiry: {
    title: 'Find out what your data can do',
    text: 'Tell us the machine and its controller. We will tell you which signals to start with and what is missing.',
    question: 'Which machine and controller is it, and what do you want to know?',
    example: 'For example: an extruder from 2015 with a PLC and SCADA. We want to know when the gearbox needs service.',
  },
};
