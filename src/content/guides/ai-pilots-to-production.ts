/** Guide "Why AI pilots fail to reach production". To check the figures again: S&P Global Market Intelligence, "Generative AI shows rapid growth but yields mixed results" (October 2025), MIT NANDA "The GenAI Divide: State of AI in Business 2025" (July 2025), RAND report RRA2680-1 (August 2024). */
import type { GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'Why AI projects fail after the pilot, and what to do | Rokkun',
    description: 'Why AI projects fail between pilot and production: what MIT, RAND and S&P measured, five causes and how to spot them, and a go-live check.',
  },
  need: 'AI',
  hero: {
    eyebrow: 'Guide',
    title: 'Why AI pilots fail to reach production',
    lead: 'The usual causes are an unclear problem, weak data and nothing to run the AI on. Few of them are about the model. Companies drop almost half of their AI trials before anyone uses them in daily work.',
    leadSource: 1,
    button: 'Ask about your pilot',
    facts: ['For business owners of a pilot, CTOs and product heads', 'Checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'bars', id: 'numbers', chapter: 'What the studies say', eyebrow: 'AI pilot failure rate', title: 'What the studies on failed AI pilots measured, and what not',
      lead: 'Three figures are quoted everywhere, and often wrongly. This is what each of them measured and when. They count different things, so do not compare them.',
      unit: '% of companies or projects', max: 100, ticks: [0, 25, 50, 75, 100],
      rows: [
        { name: 'Trials dropped before production', text: 'The average company’s share of proofs of concept that it scrapped. About 1,000 companies in North America and Europe.', price: '46%', time: 'Survey, late 2024', from: 0, to: 46, source: 1 },
        { name: 'Companies that dropped most of their AI projects', text: 'Same survey. A year earlier it was 17%.', price: '42%', time: 'Survey, late 2024', from: 0, to: 42, source: 1 },
        { name: 'Companies that got a custom AI tool into production', text: '60% had looked at such tools and 20% had run a pilot.', price: '5%', time: 'Study, July 2025', from: 0, to: 5, source: 2 },
      ],
      notes: [
        { title: 'Do 95% of AI pilots fail?', text: 'The last figure is the source of that headline. The authors counted a tool as successful only when it had a marked and lasting effect on productivity or profit, asked 52 organisations, and call their figures directionally accurate. Of the 20% that ran a pilot, one in four got to production.', source: 2 },
        { title: 'Dropping a trial can be right', text: 'A trial is there to find out. Stopping after four weeks because the idea does not pay is a good result. The expensive failures are the ones that run for a year and never get a decision.' },
      ],
    },
    {
      type: 'table', id: 'causes', chapter: 'Five causes', eyebrow: 'Root causes', title: 'Five causes of failed AI projects, and how to spot yours',
      lead: 'The research institute RAND interviewed 65 data scientists and engineers about AI projects that failed. These are the causes they named. The signs and first steps are ours.', leadSource: 3,
      head: ['Cause', 'You see it when', 'What to do first'], strong: 0,
      rows: [
        { cells: ['The problem was never clear', 'People describe the pilot by its technology. Nobody can say which number should change', 'Write one sentence: which number, what it is today, what it should be, by when'] },
        { cells: ['The data is not good enough', 'The demo used 50 chosen examples. Real cases are messier, and results drop', 'Test on 20 to 50 cases picked at random from last month'] },
        { cells: ['The newest technology came first', 'The model has been changed three times and the process never', 'Freeze the model. Improve the steps around it for a month'] },
        { cells: ['Nothing to run it on', 'It works on one laptop, or an engineer uploads files by hand', 'List what is missing: logins, connections, monitoring, someone on call'] },
        { cells: ['The task is too hard for today’s AI', 'Accuracy has stopped improving well below what you need', 'Give AI the easy cases and people the rest, or stop'] },
      ],
      note: 'Most of the people RAND asked were not managers, so the study may put more weight on mistakes by leadership.',
    },
    {
      type: 'table', id: 'gap', chapter: 'Prototype to production', eyebrow: 'AI prototype to production', title: 'From AI prototype to production: what a pilot leaves out',
      lead: 'A pilot answers one question: can it work? Production has to answer everything else in this table, and that is where most of the effort goes. This is our own list from building AI.',
      head: ['Topic', 'In the pilot', 'In production'], strong: 2,
      rows: [
        { cells: ['Input', 'Clean examples', 'Scans, typing mistakes, missing fields, questions nobody expected'] },
        { cells: ['Errors', 'Somebody notices', 'Doubtful cases go to a named person, and each one is recorded'] },
        { cells: ['Access', 'Everyone in the project sees everything', 'Each user sees only what they are allowed to see'] },
        { cells: ['Cost', 'Small enough to ignore', 'A budget per case, and an alarm when it is passed'] },
        { cells: ['Changes', 'An engineer edits the instructions', 'Every change is tested on the same cases before it goes live'] },
        { cells: ['People', 'Volunteers who like it', 'A whole team, trained, with time set aside to learn'] },
        { cells: ['Failure', 'Try again tomorrow', 'The team can work without it for a day'] },
      ],
      note: 'One of our own projects: [cameras on moulding presses](case-press-monitoring) went live as a screen that staff read, and people kept the decision to stop a press. Defective parts, counted before and after, fell from 15% to 11% within six months.',
    },
    {
      type: 'check', id: 'ready', chapter: 'Go-live check', eyebrow: 'Go-live check', title: 'Is your AI pilot ready to go live? Tick what is true today',
      lead: 'Ten points show what is missing and what to do next. Be strict with yourself: “we are working on it” counts as a no. It works best if the owner and an engineer do it together.',
      items: [
        { text: 'One number should change, and we know its value today', help: 'Such as minutes per case, or cost per order.', gap: 'Measure the number today, before the AI changes it.' },
        { text: 'One person in the business owns the result', help: 'Not in IT, and not the supplier.', gap: 'Name an owner in the team that does the work.' },
        { text: 'It was tested on real cases picked at random', help: 'At least 20 to 50, checked by someone who knows the work.', gap: 'Test on 20 to 50 random cases from last month.' },
        { text: 'We agreed how often it may be wrong', help: 'Compare with how often people are wrong today.', gap: 'Agree the error rate you accept, and compare it with today’s.' },
        { text: 'Doubtful cases go to a person', help: 'With enough time to look at them.', gap: 'Decide which cases go to a person, and who that is.' },
        { text: 'It reads from and writes to our real systems', help: 'Nobody copies and pastes.', gap: 'Connect the one system that the work starts or ends in.' },
        { text: 'Access and personal data were checked', help: 'By the people responsible for security and privacy.', gap: 'Ask security and privacy to review it now.' },
        { text: 'We know the cost per case at full volume', help: 'With model use, hosting and people’s time.', gap: 'Work out the cost per case at full volume.' },
        { text: 'We would notice if it got worse', help: 'A weekly sample or an automatic test.', gap: 'Set up a weekly check on a fixed set of cases.' },
        { text: 'The team that will use it helped to shape it', help: 'And has time to learn it.', gap: 'Sit with the users for a day, and change what slows them down.' },
      ],
      levels: [
        { upTo: 3, title: 'Still an experiment', text: 'That is fine for a few weeks. Set a date to decide, and start with the first two gaps.' },
        { upTo: 6, title: 'Not ready yet', text: 'Close the gaps below before you add users or features.' },
        { upTo: 9, title: 'Nearly there', text: 'Start with one team or one type of case while you close the last gaps.' },
        { upTo: 10, title: 'Ready to go live', text: 'Start with one team, watch the number for a month, then add the next.' },
      ],
      count: '{n} of {total}', missing: 'What to do next', none: 'Nothing is missing from this list.',
      send: 'Send us these answers', chip: 'Your answers', sentence: 'From the go-live check: {n} of {total}. Not in place yet: {gaps}.', caveat: 'Nothing is sent unless you send it to us.',
    },
    {
      type: 'table', id: 'decide', chapter: 'Fix, stop or scale', eyebrow: 'The decision', title: 'Fix it, stop it or scale it: what to do in five situations',
      lead: 'Put a date in the calendar, find your situation in the first column and choose one. A pilot that never gets a decision costs money every month and blocks the next idea.',
      head: ['What you see', 'Decision', 'Next step'], strong: 1,
      rows: [
        { cells: ['The number moved, and people use it without being asked', 'Scale', 'Close the gaps from the check, then add one team at a time'] },
        { cells: ['The AI is accurate but nobody uses it', 'Fix the process', 'Bring it into the tool people already work in'] },
        { cells: ['People like it, but no number moved', 'Fix the goal', 'Choose a number, measure for four weeks, decide again'] },
        { cells: ['It is accurate only on easy cases', 'Narrow it', 'Give it only those, and count whether that is still worth it'] },
        { cells: ['It costs more per case than a person', 'Stop, or wait', 'Write down what you learned and look at prices again in six months'] },
      ],
      note: 'Before you scale, compare your budget with [what AI development costs in India](guide-ai-implementation-cost-india), and count the monthly costs too.',
    },
    {
      type: 'ask', id: 'next-pilot', chapter: 'Your next pilot', eyebrow: 'The next one', title: 'Six rules that give your next AI pilot a better chance',
      lead: 'The first one is a rule at Rokkun: no metric, no build. The others come from what goes wrong most often. None of them needs a new tool, and you can start with all six today.',
      items: [
        { q: 'Start with a number', why: 'Agree what should change, its value today and the target before any work starts.' },
        { q: 'Set the end date first', why: 'A few weeks to a few months, then a decision.' },
        { q: 'Use real cases from day one', why: 'Include the ugly ones.' },
        { q: 'Connect to one real system early', why: 'That is where hidden work shows up.' },
        { q: 'Price production before the pilot', why: 'If nobody would pay for the full version, do not start the small one.' },
        { q: 'One pilot that matters beats five that do not', why: 'It gets the attention, the data and the people.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'How we help you to get a pilot into daily use and keep it', lead: 'If the pilot works and is not connected yet, begin with the first page. If it is live and nobody looks after it, take the second. If nobody has priced the full version, do that now.',
      items: [
        { name: 'Put AI to work', text: 'We build AI, prove it on your cases and connect it.', to: 'put-ai-to-work' },
        { name: 'Run and scale', text: 'Checks, cost control and support after launch.', to: 'run-and-scale' },
        { name: 'AI development cost in India', text: 'Price ranges, running costs and a payback calculator.', to: 'guide-ai-implementation-cost-india' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common pilot questions',
    items: [
      { q: 'How long should an AI pilot take?', a: 'A few weeks to a few months, depending on scope. If you have no result after three months, the scope is usually too wide. Cut it to one type of case and one team.' },
      { q: 'How accurate does it have to be?', a: 'As good as the way you do it today, or a little less if a person checks every result. Measure how often people make mistakes in the same task first. Many teams ask 99% of AI and have never measured themselves.' },
      { q: 'Is it better to build it ourselves or with a partner?', a: 'In the MIT study, tools from outside partners reached use about twice as often as those built inside, roughly 67% against 33%. The authors warn that this may reflect which companies choose which way. We are a partner ourselves, so weigh our view accordingly.' },
      { q: 'Can a stuck pilot be saved?', a: 'Often, if the task is worth it and the AI is good at the easy cases. What is missing is usually the connection, an owner or a way to handle doubtful cases. If the number it should move was never agreed, begin there.' },
      { q: 'Do we need a newer model?', a: 'Rarely as the first step. A newer model helps when errors come from understanding. It does not help when the input is wrong, the data is missing or nobody uses the result.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures on failed AI pilots in this guide come from', lead: 'This guide cites the studies and not the headlines about them, which often leave out what was counted. Each measures something different, so do not add them up.',
    items: [
      { by: 'S&P Global Market Intelligence', what: 'Voice of the Enterprise: AI & Machine Learning, Use Cases 2025. 1,006 respondents, October to November 2024.' },
      { by: 'MIT NANDA', what: 'The GenAI Divide: State of AI in Business 2025, July 2025. 52 interviews, 153 survey answers and a review of over 300 public AI projects.' },
      { by: 'RAND', what: 'The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed, August 2024. 65 interviews.' },
    ],
  },
  enquiry: {
    title: 'Ask about your pilot',
    text: 'Tell us what it does and where it is stuck. We will say whether we would fix, stop or scale it.',
    question: 'What does the pilot do, and what holds it up?',
    example: 'For example: our support assistant answers well in tests, but it cannot see orders, so the team stopped using it.',
  },
};
