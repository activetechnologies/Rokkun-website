/**
 * Navigation content: labels, buyer questions and where each item goes.
 * The look and behaviour are the approved navigation component (tools/nav/prototype.html, v2, 21 Dec 2026).
 * `npm run prebuild` turns this file plus the prototype into public/_assets/ds/rk-nav.*.js.
 * Links are route ids from src/config/routes.ts, so a moved page never leaves a broken menu link.
 */
export type NavItem = [label: string, question: string, icon?: string, chips?: string[]];
export interface NavLink { route: string; hash?: string }

export const navigation = {
  stages: [
    ['AI strategy', 'Where will AI pay back first?', 'strategy'],
    ['Prepare your data and systems', 'Is our business ready for AI?', 'data'],
    ['Put AI to work', 'How do we get AI into real work?', 'work'],
    ['Run and scale', 'How do we keep the return growing?', 'scale'],
  ] as NavItem[],
  sov: ['Private and sovereign AI', 'Can our data never leave?', 'shield', ['Guarded cloud AI', 'Private cloud', 'Fully sovereign']] as NavItem,
  twins: [
    ['For physical assets', 'Can we see a breakdown coming?', 'twin'],
    ['For operations', 'Can we test a decision first?', 'flow'],
  ] as NavItem[],
  soft: [
    ['Build AI-first software', 'Need a new AI-first product?', 'build'],
    ['Modernise existing systems', 'Is an older system holding AI back?', 'renew'],
  ] as NavItem[],
  ind: ['Manufacturing', 'Healthcare', 'Fintech', 'Real estate', 'Legal', 'Recruitment'],
  eng: [
    ['AI engineering', 'Building AI into your product?', 'ai'],
    ['Product and software engineering', 'Need the product built end to end?', 'layers'],
    ['Data engineering', 'Need data your product can run on?', 'pipe'],
    ['DevOps and cloud engineering', 'Need to ship reliably at scale?', 'cloud'],
    ['QA engineering', 'Need confidence in every release?', 'check'],
    ['Cybersecurity and AI security', 'Need to pass a customer security review?', 'lock'],
  ] as NavItem[],
  ways: [
    ['Forward deployment engineering', 'Need us to deploy at your customers?', 'deploy', ['Custom deployment', 'Systems integration', 'Managed rollout']],
    ['Build remote teams', 'Need senior engineers, fast?', 'team', ['Top 5% vetted', 'Two weeks’ notice', 'Full IP ownership']],
  ] as NavItem[],
  ins: [
    ['Case studies', 'How did it work for others?', 'cases', ['By industry', 'By service']],
    ['White papers', 'What should we know before we start?', 'book', ['AI strategy', 'Data and systems', 'Running AI']],
  ] as NavItem[],
  cs: [
    ['By industry', 'How did it work in our sector?'],
    ['By service', 'How did a project like ours go?'],
  ] as NavItem[],
  wp: [
    ['AI strategy', 'Where should we start?'],
    ['Data and systems', 'Is our data ready for AI?'],
    ['Running AI', 'How do we keep it working?'],
  ] as NavItem[],
  co: [
    ['Our story', 'Who is Rokkun?', 'flag'],
    ['How we work', 'What is it like to work with us?', 'route'],
    ['Trust and security', 'Is our data safe with you?', 'shield'],
  ] as NavItem[],
  ppl: [
    ['Life at Rokkun', 'What is the team like?', 'smile'],
    ['Careers', 'Want to build with us?', 'case'],
  ] as NavItem[],
};

/** Where each menu item goes, in the same order as the lists above. */
export const navLinks: Record<string, NavLink[]> = {
  stages: [{ route: 'ai-strategy' }, { route: 'data-and-systems' }, { route: 'put-ai-to-work' }, { route: 'run-and-scale' }],
  sov: [{ route: 'private-and-sovereign-ai' }],
  twins: [{ route: 'digital-twin-physical-assets' }, { route: 'digital-twin-operations' }],
  soft: [{ route: 'build-ai-first-software' }, { route: 'modernise-existing-systems' }],
  ind: [
    { route: 'industries', hash: 'manufacturing' }, { route: 'industries', hash: 'healthcare' }, { route: 'industries', hash: 'fintech' },
    { route: 'industries', hash: 'real-estate' }, { route: 'industries', hash: 'legal' }, { route: 'industries', hash: 'recruitment' },
  ],
  eng: [{ route: 'ai-engineering' }, { route: 'product-engineering' }, { route: 'data-engineering' }, { route: 'devops-cloud-engineering' }, { route: 'qa-engineering' }, { route: 'cybersecurity-ai-security' }],
  ways: [{ route: 'forward-deployment-engineering' }, { route: 'remote-teams' }],
  ins: [{ route: 'case-studies' }, { route: 'white-papers' }],
  cs: [{ route: 'case-studies', hash: 'by-industry' }, { route: 'case-studies', hash: 'by-service' }],
  wp: [{ route: 'white-papers', hash: 'ai-strategy' }, { route: 'white-papers', hash: 'data-and-systems' }, { route: 'white-papers', hash: 'running-ai' }],
  co: [{ route: 'our-story' }, { route: 'how-we-work' }, { route: 'trust-and-security' }],
  ppl: [{ route: 'life-at-rokkun' }, { route: 'careers' }],
};

/** Section labels that have a page of their own (none yet: AI transformation has no overview page). */
export const navHeadLinks: Record<string, NavLink> = {
  Industries: { route: 'industries' },
  'Case studies': { route: 'case-studies' },
  'White papers': { route: 'white-papers' },
};
export const navAllInsights: NavLink = { route: 'case-studies' };
export const navHome: NavLink = { route: 'home' };
