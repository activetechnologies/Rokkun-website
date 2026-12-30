/** The site footer: one footer for every page. Links are route ids so they never break. */
import { company } from './company';
import { navigation, navLinks } from './navigation';

export interface FooterLink { label: string; route?: string; hash?: string; href?: string }
export interface FooterGroup { heading: string; wide?: boolean; lists: { label: string; links: FooterLink[] }[] }

/** One list of the menu as footer links. */
const menu = (key: 'stages' | 'sov' | 'twins' | 'soft' | 'eng' | 'ways' | 'ins' | 'ind' | 'co' | 'ppl'): FooterLink[] => {
  const items = key === 'sov' ? [navigation.sov] : navigation[key];
  return items.map(([label], i) => ({ label, ...navLinks[key]![i]! }));
};

export const footer = {
  tagline: 'Applied AI engineering for growing enterprises and startups.',
  social: {
    whatsapp: { href: company.whatsapp, label: 'WhatsApp Rokkun' },
    linkedin: { href: company.linkedin, label: 'Rokkun on LinkedIn' },
    instagram: { href: company.instagram, label: 'Rokkun on Instagram' },
  },
  /** Every page of the site, in the same groups and order as the menu. Pages come from navigation.ts, so the two cannot drift; the two pages for India stand only here. */
  groups: [
    {
      heading: 'For enterprises',
      wide: true,
      lists: [
        { label: 'AI transformation', links: [...menu('stages'), ...menu('sov'), { label: 'AI transformation company in India', route: 'ai-transformation-india' }] },
        { label: 'Digital twins', links: [...menu('twins'), { label: 'Digital twin company in India', route: 'digital-twin-india' }] },
        { label: 'AI-first software', links: menu('soft') },
      ],
    },
    {
      heading: 'For tech startups',
      lists: [
        { label: 'Engineering', links: menu('eng') },
        { label: 'Teams and deployment', links: menu('ways') },
      ],
    },
    {
      heading: 'Insights',
      lists: [
        { label: 'Our work', links: menu('ins') },
        { label: 'Industries', links: [...menu('ind'), { label: 'All industries', route: 'industries' }] },
      ],
    },
    {
      heading: 'About',
      lists: [
        { label: 'Company', links: menu('co') },
        { label: 'People', links: menu('ppl') },
        { label: 'Get in touch', links: [{ label: 'Contact us', route: 'contact' }, { label: company.phoneDisplay, href: `tel:${company.phone}` }] },
      ],
    },
  ] as FooterGroup[],
  copyright: `${company.copyrightYear} © ${company.legalName}.`,
  rights: 'All rights reserved.',
  legal: { label: 'Legal', links: [{ label: 'Privacy Policy', route: 'privacy' }, { label: 'Terms & Conditions', route: 'terms' }] },
  office: { label: 'Offices', value: 'Bengaluru, London and Fremont' },
};
