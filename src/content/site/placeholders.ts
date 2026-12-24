/**
 * Pages that are linked from the menu and footer but not designed yet.
 * Each one is a short, honest holding page so no link is broken. Replace a page here when its design is approved,
 * then set its route to status 'live' in src/config/routes.ts.
 * Every anchor that the menu links to must have a block here, or the link check fails.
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

export const placeholders: Record<string, PlaceholderPage> = {
  'not-found': {
    kicker: '404',
    title: 'This page does not exist',
    lead: 'The link may be old, or the page may have moved.',
    blocks: [],
    cta: { label: 'Go to the home page', href: '/' },
  },
};
