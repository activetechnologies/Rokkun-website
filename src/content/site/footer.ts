/** The site footer: one footer for every page. Links are route ids so they never break. */
import { company } from './company';

export const footer = {
  tagline: 'Global AI engineering, built in Bengaluru.',
  subscribe: { label: 'Email for insights', placeholder: 'Subscribe to insights', button: 'Subscribe' },
  social: {
    linkedin: { href: company.linkedin, label: 'Rokkun on LinkedIn' },
    email: { href: `mailto:${company.email}`, label: 'Email Rokkun' },
    whatsapp: { href: company.whatsapp, label: 'WhatsApp Rokkun' },
  },
  columns: [
    {
      heading: 'Explore',
      nav: true,
      links: [
        { label: 'Offerings', route: 'home', hash: 'capabilities' },
        { label: 'Why Rokkun', route: 'home', hash: 'edge' },
        { label: 'Digital twins', route: 'digital-twin-physical-assets' },
        { label: 'Industries', route: 'home', hash: 'industries-we-know' },
        { label: 'Insights', route: 'home', hash: 'insights' },
      ],
    },
    {
      heading: 'Company',
      nav: true,
      links: [
        { label: 'For tech startups', route: 'home', hash: 'startups' },
        { label: 'About', route: 'our-story' },
        { label: 'Careers', route: 'careers' },
        { label: 'Contact', route: 'contact' },
      ],
    },
    {
      heading: 'Get in touch',
      nav: false,
      links: [
        { label: company.email, href: `mailto:${company.email}` },
        { label: company.phoneDisplay, href: `tel:${company.phone}` },
        { label: 'LinkedIn', href: company.linkedin, external: true },
      ],
    },
  ],
  copyright: `${company.copyrightYear} © ${company.legalName}. All rights reserved.`,
  legal: { label: 'Legal', links: [{ label: 'Privacy Policy', route: 'privacy' }, { label: 'Terms & Conditions', route: 'terms' }] },
  office: { label: 'Office', value: 'Bengaluru, India' },
} as const;
