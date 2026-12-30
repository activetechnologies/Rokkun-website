/**
 * Company facts used across the site (footer, structured data, llms.txt).
 * A fact with `open: true` is not confirmed yet: the go-live check fails until it is confirmed.
 */
export interface Fact<T> { value: T; open?: boolean; note?: string }

export const facts = {
  foundedYear: { value: 2008, open: false, note: '"Since 2008" everywhere, and "19+ years" or "19 years" where a number is given (Akshay, 25 Dec 2026).' } as Fact<number>,
  teamSize: { value: '100+', open: false } as Fact<string>,
  agentsBuilt: { value: '3,500+', open: false, note: 'Always "AI agents built", the wording Akshay chose over "live" and "in production" (29 Dec 2026).' } as Fact<string>,
  officeAddresses: { value: 'India, United Kingdom, United States', open: false, note: 'Never call Bengaluru the headquarters, or Rokkun a Bengaluru company. Do not repeat "three offices" either: name the cities, Bay Area first, only where the place matters to the reader, for example "operating out of the San Francisco Bay Area, London and Bengaluru" (Akshay, 30 Dec 2026).' } as Fact<string>,
  jobOpenings: { value: 'Kept in Deskmate', open: false, note: 'The roles on Careers are written and closed in Deskmate, Jobs (docs/CAREERS.md).' } as Fact<string>,
  legalText: { value: 'Published', open: false, note: 'Akshay approved publishing the privacy policy and terms without a lawyer\'s review (25 Dec 2026). A review is still advised.' } as Fact<string>,
};

export const company = {
  name: 'Rokkun',
  legalName: 'Rokkun Systems Private Limited',
  /** The name before Rokkun. Older listings still carry it, so search engines and AI assistants need to know that it is the same company. */
  formerName: 'Tech Active',
  url: 'https://rokkun.io',
  phone: '+919886873001',
  phoneDisplay: '+91 98868 73001',
  /** The site's phone number everywhere (Akshay, 23 Dec 2026). WhatsApp uses the same number. */
  contactPhone: '+919886873001',
  contactPhoneDisplay: '+91 98868 73001',
  whatsapp: 'https://wa.me/919886873001',
  linkedin: 'https://www.linkedin.com/company/rokkun',
  /** Rokkun's Instagram page. Its footer icon shows once the address is filled in. */
  instagram: '' as string,
  copyrightYear: 2027,
  description: 'Applied AI engineering for growing enterprises and tech startups: AI strategy, data, AI in production, digital twins and AI-first software.',
} as const;
