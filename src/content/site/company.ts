/**
 * Company facts used across the site (footer, structured data, llms.txt).
 * A fact with `open: true` is not confirmed yet: the go-live check fails until it is confirmed.
 */
export interface Fact<T> { value: T; open?: boolean; note?: string }

export const facts = {
  foundedYear: { value: 2008, open: true, note: 'Pages say "since 2008" and "19 years"; confirm the founding year before go-live.' } as Fact<number>,
  teamSize: { value: '100+', open: false } as Fact<string>,
  officeAddresses: { value: 'India, United Kingdom, United States', open: false } as Fact<string>,
  jobOpenings: { value: 'Sample roles', open: true, note: 'Careers lists sample roles from careers-data; replace with real openings before go-live.' } as Fact<string>,
  legalText: { value: 'Draft', open: true, note: 'The privacy policy and terms are drafts. A lawyer must approve the text in src/content/legal/ before go-live.' } as Fact<string>,
};

export const company = {
  name: 'Rokkun',
  legalName: 'Rokkun Systems Private Limited',
  url: 'https://www.rokkun.io',
  phone: '+919886873001',
  phoneDisplay: '+91 98868 73001',
  /** The site's phone number everywhere (Akshay, 23 Dec 2026). WhatsApp uses the same number. */
  contactPhone: '+919886873001',
  contactPhoneDisplay: '+91 98868 73001',
  whatsapp: 'https://wa.me/919886873001',
  linkedin: 'https://www.linkedin.com/company/rokkun',
  /** Rokkun's Instagram page. Its footer icon shows once the address is filled in. */
  instagram: '' as string,
  city: 'Bengaluru',
  country: 'IN',
  copyrightYear: 2027,
  description: 'Applied AI engineering for growing enterprises and tech startups: AI strategy, data, AI in production, digital twins and AI-first software.',
} as const;
