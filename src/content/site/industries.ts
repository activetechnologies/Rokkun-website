/**
 * The one list of industries. Everything that names the industries reads it: the menu, the footer, the homepage,
 * the Industries overview page, the industry pages and their addresses, the contact form, the sitemap and llms.txt.
 *
 * `question` is the line under the name in the menu, `summary` goes to search engines and llms.txt, and `match` holds the
 * words (a regular expression) by which the contact form recognises the industry in a message.
 *
 * To add an industry, add a line here. The type check then asks for the two files it needs:
 *   src/content/industries/<id>.ts               its words, use cases and overview card
 *   src/components/graphics/industries/<id>.tsx   its icons and card picture
 * and the build asks for assets/js/pages/industries/pattern-<id>.js (the closing band). See docs/INDUSTRIES.md.
 */
export const industries = [
  { id: 'manufacturing', name: 'Manufacturing', question: 'Where are we losing output?', match: 'manufactur\\w+|factory|factories|production line|plant', summary: 'AI and software for manufacturers: quality checks, machine downtime, planning, quotes and a digital twin of a line.' },
  { id: 'healthcare', name: 'Healthcare', question: 'Can staff do less paperwork?', match: 'health ?care|hospitals?|clinics?|patients?|medical', summary: 'AI and software for hospitals and clinics: insurance checks, visit notes, patient calls, early warnings and planning.' },
  { id: 'fintech', name: 'Fintech', question: 'How do we catch fraud sooner?', match: 'fintech|fraud|kyc|aml|banks?|banking|insurance|lending|payments?', summary: 'AI and software for lenders, banks and payment companies: fraud, AML, KYC, lending and customer support.' },
  { id: 'real-estate', name: 'Real estate', question: 'Can we answer every enquiry?', match: 'real estate|property|properties|tenants?', summary: 'AI and software for brokers, developers, owners and property managers: enquiries, leases, maintenance and new projects.' },
  { id: 'legal', name: 'Legal', question: 'Can contract review go faster?', match: 'law firm|legal|contracts?', summary: 'Private AI and software for law firms and in-house legal teams: contract review, research, intake and billing.' },
  { id: 'recruitment', name: 'Recruitment', question: 'How do we shortlist faster?', match: 'recruitment|staffing|recruiters?', summary: 'AI and software for recruitment agencies, staffing firms and hiring teams: sourcing, screening, scheduling and compliance.' },
  { id: 'education', name: 'Education', question: 'Can teachers get time back?', match: 'schools?|universit\\w+|students?|edtech', summary: 'AI and software for schools and universities: marking, admissions, student support and reports.' },
  { id: 'hospitality', name: 'Hospitality', question: 'Can we serve guests faster?', match: 'hospitality|hotels?|resorts?|restaurants?', summary: 'AI and software for hotels, resorts and restaurants: bookings, guest messages, pricing, housekeeping and events.' },
] as const;

export type IndustryId = (typeof industries)[number]['id'];

/** Route id of an industry page: `industry-healthcare`. */
export const industryRoute = (id: IndustryId) => `industry-${id}` as const;
