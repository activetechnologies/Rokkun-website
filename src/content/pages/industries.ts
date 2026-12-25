/** Words of the Industries overview page. The cards and the answers per industry come from src/content/industries. */
import { industries as list } from '../site/industries';
import type { SharedProblem } from '../industries/types';

const names = list.map((i) => i.name.toLowerCase());

export const content = {
  meta: {
    title: 'Industries: AI and software for your business · Rokkun',
    description: `AI and software for ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}. See what we can build for you.`,
  },
  name: 'Industries',
  hero: { line1: 'Find your industry.', line2: 'See what AI can do.', lead: 'See the problems your teams face every day, and the AI and software we would build for them.' },
  cards: {
    eyebrow: 'Where we can help',
    heading: 'Industries whose work we understand, down to each team.',
    intro: 'Each page explains the everyday problems of one industry, team by team. You will see what we would build to solve them, and which decisions your own people still make.',
    more: 'See the use cases',
    other: { title: 'Don’t see your industry?', text: 'Calls, papers, planning and reports slow down every business. Tell us what takes too long in yours.', link: 'Tell us about your work' },
  },
  problems: {
    eyebrow: 'Start from the problem',
    heading: 'The industries are different. The problem is often the same.',
    intro: 'Many problems look the same from one industry to the next, and so does the way to solve them. Choose a problem below and see what solving it means in each of the industries.',
    tabs: 'Problem',
    items: [
      { key: 'calls', tab: 'Calls and messages', title: 'People ask, and nobody is free to answer.', text: 'An AI agent that answers at any hour, finishes simple requests and passes the rest to your team.' },
      { key: 'docs', tab: 'Papers and forms', title: 'Someone reads every page and types it in again.', text: 'AI that reads documents and scans, checks them against your rules and shows what is missing.' },
      { key: 'early', tab: 'Early warnings', title: 'The problem shows only when it is already expensive.', text: 'AI that watches the signs as they come in and tells the right person while there is time to act.' },
      { key: 'plan', tab: 'Planning ahead', title: 'Next month is planned from last year and a guess.', text: 'AI that predicts what is coming, says how sure it is and suggests a plan.' },
      { key: 'data', tab: 'Reports and answers', title: 'The report says that a number moved. It doesn’t say why.', text: 'An AI analyst that any manager can ask, in plain words, with the source of every figure.' },
    ] satisfies { key: SharedProblem; tab: string; title: string; text: string }[],
    founders: { text: 'Building a product for one of these industries? We help founders from first version to scale.', ai: 'AI for your product', product: 'Build your product' },
  },
  why: {
    heading: 'A partner who takes the time to learn how your work is done.',
    points: [
      { title: 'We start with staff', text: 'We sit with the people who do the job today, so the system fits how your days really run.' },
      { title: 'We build the AI and the software', text: 'One company for the data, the screens your teams use and the AI inside them.' },
      { title: 'Your people decide', text: 'Approvals, access rules and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.' },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  closing: { heading: 'Tell us what slows your industry down.', text: 'Pick one job that takes too long, in any team. We’ll tell you whether AI can help, what we would build and where to start.' },
};
