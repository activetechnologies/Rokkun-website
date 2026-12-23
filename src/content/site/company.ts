/**
 * Company facts used across the site (footer, structured data, llms.txt).
 * A fact with `open: true` is not confirmed yet: staging marks it and the go-live check fails until it is confirmed.
 */
/**
 * `marks`: text as it appears on pages, highlighted in review mode while the fact is open.
 * `selectors`: page parts to outline in review mode while the fact is open.
 */
export interface Fact<T> { value: T; open?: boolean; note?: string; marks?: string[]; selectors?: string[] }

export const facts = {
  foundedYear: { value: 2008, open: true, note: 'Pages say "since 2008" and "19 years"; confirm the founding year before go-live.', marks: ['19 years', 'Since 2008', 'founded in 2008', 'over 19 years'] } as Fact<number>,
  teamSize: { value: '100+', open: false } as Fact<string>,
  officeAddresses: { value: 'India, United Kingdom, United States', open: true, note: 'The contact page has no US address yet. Add it in src/content/pages/contact.ts.', selectors: ['#offices .ct-ad:empty'] } as Fact<string>,
  jobOpenings: { value: 'Sample roles', open: true, note: 'Careers lists sample roles from careers-data; replace with real openings before go-live.', selectors: ['#roles'] } as Fact<string>,
  legalText: { value: 'Draft', open: true, note: 'The privacy policy and terms are drafts. A lawyer must approve the text in src/content/legal/ before go-live.', selectors: ['.lg-body'] } as Fact<string>,
};

export const company = {
  name: 'Rokkun',
  legalName: 'Rokkun Systems Private Limited',
  url: 'https://www.rokkun.io',
  email: 'hello@rokkun.io',
  phone: '+919845833443',
  phoneDisplay: '+91 98458 33443',
  /** Number shown on the contact page (Akshay, 22 Dec 2026). The rest of the site still shows `phone`. */
  contactPhone: '+919886873001',
  contactPhoneDisplay: '+91 98868 73001',
  whatsapp: 'https://wa.me/919845833443',
  linkedin: 'https://www.linkedin.com/company/rokkun',
  city: 'Bengaluru',
  country: 'IN',
  copyrightYear: 2027,
  description: 'Applied AI engineering for growing enterprises and tech startups: AI strategy, data, AI in production, digital twins and AI-first software.',
} as const;
