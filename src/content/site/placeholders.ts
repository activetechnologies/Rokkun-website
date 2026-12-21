/**
 * Pages that are linked from the menu and footer but not designed yet.
 * Each one is a short, honest holding page so no link is broken. Replace a page here when its design is approved,
 * then set its route to status 'live' in src/config/routes.ts.
 * Every anchor that the menu links to (for example /industries#healthcare) must have a block here, or the link check fails.
 */
export interface PlaceholderBlock { id: string; title: string; text: string }
export interface PlaceholderPage {
  kicker: string;
  title: string;
  lead: string;
  blocks: PlaceholderBlock[];
  cta: { label: string; href: string };
}

/** The contact block at the end of every holding page (the footer's Contact link lands here). */
export const placeholderContact = { kicker: 'Contact', title: 'Talk to an engineer' };

const contactCta = { label: 'Get in touch', href: '#contact' };

export const placeholders: Record<string, PlaceholderPage> = {
  'case-studies': {
    kicker: 'Insights',
    title: 'Case studies',
    lead: 'How projects went for other clients. We are writing these up now.',
    blocks: [
      { id: 'by-industry', title: 'By industry', text: 'Case studies grouped by the industry of the client. Coming soon.' },
      { id: 'by-service', title: 'By service', text: 'Case studies grouped by what we built. Coming soon.' },
    ],
    cta: { label: 'Ask for a case study', href: '#contact' },
  },
  'white-papers': {
    kicker: 'Insights',
    title: 'White papers',
    lead: 'What to know before you start. Our first papers are in review.',
    blocks: [
      { id: 'ai-strategy', title: 'AI strategy', text: 'Where AI pays back in your business, and how to choose. Coming soon.' },
      { id: 'data-and-systems', title: 'Data and systems', text: 'Getting your data and systems ready for AI. Coming soon.' },
      { id: 'running-ai', title: 'Running AI', text: 'Keeping AI accurate, safe and affordable in daily use. Coming soon.' },
    ],
    cta: contactCta,
  },
  industries: {
    kicker: 'Industries',
    title: 'Industries we know',
    lead: 'We have built AI and software for these industries. A page for each is on its way.',
    blocks: [
      { id: 'manufacturing', title: 'Manufacturing', text: 'Coming soon.' },
      { id: 'healthcare', title: 'Healthcare', text: 'Coming soon.' },
      { id: 'fintech', title: 'Fintech', text: 'Coming soon.' },
      { id: 'real-estate', title: 'Real estate', text: 'Coming soon.' },
      { id: 'legal', title: 'Legal', text: 'Coming soon.' },
      { id: 'recruitment', title: 'Recruitment', text: 'Coming soon.' },
    ],
    cta: contactCta,
  },
  privacy: {
    kicker: 'Legal',
    title: 'Privacy policy',
    lead: 'Placeholder: the approved privacy policy text goes here before launch.',
    blocks: [],
    cta: contactCta,
  },
  terms: {
    kicker: 'Legal',
    title: 'Terms and conditions',
    lead: 'Placeholder: the approved terms text goes here before launch.',
    blocks: [],
    cta: contactCta,
  },
  'not-found': {
    kicker: '404',
    title: 'This page does not exist',
    lead: 'The link may be old, or the page may have moved.',
    blocks: [],
    cta: { label: 'Go to the home page', href: '/' },
  },
};
