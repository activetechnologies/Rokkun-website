/** Contact us: all words, including the ones the page's script shows (the `form` block is passed to it as JSON). */
import { company } from '@/content/site/company';
import type { PageContent } from '../types';

export const content = {
  meta: {
    title: 'Contact us · Rokkun',
    description: 'Discuss an AI, software or data project with a Rokkun specialist. Offices in Bengaluru, London and Austin.',
  },
  sections: {
    hero: {
      eyebrow: 'Contact us',
      title: 'Discuss your project',
      titleEnd: 'with a specialist.',
      lead: 'Describe what you want to build or improve. We start with a 30-minute conversation, with no commitment.',
      start: 'What can we help you with?',
      card: 'Project enquiry',
      back: 'Back',
      hint: 'Helpful to include',
      details: 'Where should we reply?',
      attach: 'Attach a file',
      removeFile: 'Remove the file',
      next: 'Continue',
      toCareers: 'Continue to Careers',
      edit: 'Edit message',
      send: 'Send enquiry',
      privacyNote: 'We use your details only to reply to this enquiry.',
      privacyLink: 'Privacy policy',
      jobTitle: 'Are you applying for a job?',
      jobText: 'Our Careers page matches your experience to our open roles. What you wrote here goes with you.',
      jobNo: 'No, this is a business enquiry',
      name: 'Name',
      company: 'Company',
      email: 'Work email',
      tel: 'Phone',
      telTag: 'Preferred',
      country: 'Country',
    },
    offices: {
      eyebrow: 'Our offices',
      title: 'Bengaluru, London and Austin.',
      lead: 'Our headquarters are in Bengaluru, India. We work with clients in more than eight countries.',
      hq: 'Headquarters',
      day: 'Day',
      night: 'Night',
      map: 'View on map',
      choose: 'Choose an office',
      same: 'Same time as you',
      ahead: '{t} ahead of you',
      behind: '{t} behind you',
    },
    others: {
      eyebrow: 'Other enquiries',
      title: 'Careers, partnerships and media.',
    },
  },
} as const satisfies PageContent;

/** Offices. `at` is latitude and longitude for the map. */
export const offices = [
  { id: 'in', short: 'India', country: 'India', city: 'Bengaluru', lines: ['23 Siva Arcade, 2nd floor', 'Above Bank of Baroda, 29th Main', 'BTM 1st Stage, Bengaluru 560068', 'Karnataka'], tz: 'Asia/Kolkata', hq: true, at: [12.9, 77.6] },
  { id: 'uk', short: 'UK', country: 'United Kingdom', city: 'London', lines: ['160 City Road', 'London EC1V 2NX'], tz: 'Europe/London', hq: false, at: [51.5, -0.1] },
  { id: 'us', short: 'US', country: 'United States', city: 'Austin', lines: ['701 Tillery Street', 'Unit 12 1334', 'Austin, Texas 78702'], tz: 'America/Chicago', hq: false, at: [30.27, -97.74] },
];

/** Careers, partnerships and media. `need` opens the form on that choice, so no email address is shown; without it the card opens the open roles.
 * When the partner programme page exists, link Partnerships to it in single/Others.tsx. */
export const others: { id: string; label: string; title: string; text: string; action: string; need?: string }[] = [
  { id: 'careers', label: 'Careers', title: 'Find a role on our team.', text: 'See the open roles, or add your CV and we show which ones match your experience.', action: 'See open roles' },
  { id: 'partners', label: 'Partnerships', title: 'Deliver projects together.', text: 'For agencies, consultancies and technology companies whose clients need AI or software engineering.', action: 'Discuss a partnership', need: 'Partnership' },
  { id: 'media', label: 'Media', title: 'Request a comment or a speaker.', text: 'For journalists, analysts and event organisers who are writing about our work or planning a session.', action: 'Send a media request', need: 'Media request' },
];

/** Words and rules the page's script uses. */
export const form = {
  careers: '/careers',
  phone: company.contactPhoneDisplay,
  /** Choosing one opens the message box below with its own question. `need` is what the enquiry email calls it; `job` goes to Careers. */
  needs: [
    { label: 'Use AI in our business', text: 'Agents, automation, AI strategy', need: 'AI', q: 'What would you like AI to do?', eg: 'For example: our team enters 400 supplier invoices a week by hand. We want to automate this by March.' },
    { label: 'Build a product', text: 'New software or an AI product', need: 'New product', q: 'What do you want to build?', eg: 'For example: a mobile app that lets patients book and pay for clinic visits. We need a first version this year.' },
    { label: 'Modernise a system', text: 'Rebuild or connect older software', need: 'Modernise a system', q: 'Which system, and what should change?', eg: 'For example: our order system is 15 years old. We want it on the cloud and connected to our warehouse.' },
    { label: 'Add engineers', text: 'Remote teams for your roadmap', need: 'Engineers for your team', q: 'Which engineers do you need?', eg: 'For example: two data engineers with Python and AWS experience, for six months from February.' },
    { label: 'Something else', text: 'Data, cloud, testing, security', need: '', q: 'How can we help?', eg: 'For example: we need a security review before a customer audit in April.' },
    { label: 'Apply for a job', text: 'See open roles in Careers', need: '', q: '', eg: '', job: true },
    /* `other`: not in the list of choices; opened by the links in the "others" section. */
    { label: 'Partnership', text: '', need: 'Partnership', q: 'What would you like to deliver together?', eg: 'For example: we are a design agency, and a client needs a mobile app built by June. We are looking for an engineering partner.', other: true },
    { label: 'Media request', text: '', need: 'Media request', q: 'What do you need, and by when?', eg: 'For example: a comment on AI in manufacturing for an article. Our deadline is 14 March.', other: true },
  ],
  labels: { need: 'Area', industry: 'Industry', timing: 'Timing', file: 'File', remove: 'Remove' },
  tooShort: 'Add a little more detail so we can pass this to the right specialist.',
  reading: 'Reviewing',
  nothing: 'We will review your message as you wrote it.',
  summary: 'Summary of your enquiry',
  summaryAi: 'Summary by our AI',
  orType: 'Or type your answer',
  optional: 'Optional',
  sending: 'Sending',
  /** Words and lists for the email, country and phone fields. `personal` and `temporary` are patterns for the part after @. */
  details: {
    didYouMean: 'Did you mean',
    own: 'This looks like a personal address. Please use your work email if you have one.',
    temp: 'Please use an address you keep, so that our reply reaches you.',
    dead: 'We could not find a mailbox service at {domain}. Please check the spelling.',
    code: 'Code',
    country: 'Country',
    codeTitle: 'Country code',
    pick: 'Select a country',
    noCode: 'Choose the country code.',
    badPhone: 'Check the phone number.',
    length: 'A +{code} number has {n} digits. Please check yours.',
    common: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'rediffmail.com'],
    personal: '^((yahoo|hotmail|outlook|live|gmx|yandex)\\.[a-z]{2,3}(\\.[a-z]{2})?|(gmail|googlemail|ymail|rocketmail|icloud|me|mac|msn|aol|mail|rediffmail|protonmail|hey|fastmail|zohomail|qq|163|126)\\.com|(proton|pm)\\.me|web\\.de|btinternet\\.com|naver\\.com)$',
    temporary: '(^|\\.)(mailinator|guerrillamail|10minutemail|yopmail|trashmail|sharklasers|temp-?mail|tempmailo|getnada|maildrop|throwawaymail|dispostable|fakeinbox)\\.[a-z]{2,4}$',
  },
  /** The searchable country list. `also` holds other names people type. */
  picker: {
    search: 'Search by country or code',
    searchLabel: 'Search',
    close: 'Close',
    first: 'Suggested',
    all: 'All countries',
    none: 'No country matches. Check the spelling, or try its calling code.',
    also: { GB: 'uk|england|scotland|wales|britain|great britain', US: 'usa|america', AE: 'uae|dubai|emirates', IN: 'bharat', SA: 'ksa', NL: 'holland', CZ: 'czech republic', CI: 'ivory coast', KR: 'korea', TR: 'turkey', MM: 'burma', SZ: 'swaziland', CV: 'cape verde', TL: 'east timor', VA: 'holy see' } as Record<string, string>,
  },
  missing: { name: 'Enter your name.', email: 'Enter a valid email address.' },
  fileType: 'Attach a PDF, Word or text file.',
  fileSize: 'This file is larger than 4 MB. Attach a smaller one.',
  sent: 'Thank you, {name}. We have your enquiry.',
  sentText: 'A specialist will review it and reply to {email}.',
  preview: 'Thank you, {name}.',
  previewText: 'This is a test version of the site, so your enquiry was not sent.',
  failed: 'We could not send your enquiry. Your details are still here. Please try again, or call {phone}.',
  slow: 'Too many attempts in a short time. Please wait a minute and try again.',
  another: 'Send another enquiry',
  /** Topics: `m` is a pattern that finds the topic in the message. The first match wins. */
  topics: [
    { id: 'team', label: 'Engineers for your team', m: '\\b(hire|hiring|need|looking for|add|find)\\b[^.?!]{0,40}\\b(engineers?|developers?|testers?|designers?)\\b|staff augmentation|remote team|dedicated team|extend (our|my) team' },
    { id: 'twin', label: 'Digital twin', m: 'digital twins?|predictive maintenance|machine downtime|wear on' },
    { id: 'private', label: 'Private AI', m: 'private (ai|llm|model)|sovereign|on[- ]prem(ise|ises)?|own (cloud|servers)|data residency' },
    { id: 'security', label: 'Security', m: 'cyber ?security|security (review|audit)|pen(etration)? ?test\\w*|soc ?2|iso ?27001|vulnerabilit\\w+' },
    { id: 'modernise', label: 'Modernise a system', m: 'moderni[sz]e|legacy|old (system|software|app\\w*)|outdated|migrat\\w+|rewrite|years old|re-?platform' },
    { id: 'data', label: 'Data', m: 'data (engineering|pipeline|warehouse|lake|platform|quality)\\w*|dashboards?|reporting|analytics|spreadsheets?' },
    { id: 'devops', label: 'DevOps and cloud', m: 'devops|kubernetes|ci/cd|cloud (costs?|bill|migration)|\\baws\\b|\\bazure\\b|\\bgcp\\b' },
    { id: 'qa', label: 'Testing and QA', m: '\\bqa\\b|test automation|regression|bugs in production' },
    { id: 'ai', label: 'AI', m: '\\bai\\b|artificial intelligence|machine learning|\\bllms?\\b|chat ?bots?|\\bagents?\\b|copilot|calls? (answered|handled)|(answer|handle|take)\\w* (\\w+ ){0,3}calls|voice (agent|bot|assistant)|automat\\w+|by hand|manual(ly)?' },
    { id: 'product', label: 'New software', m: 'mobile app|web app|\\bmvp\\b|new (product|platform|app)|build (an?|our|the) \\w+|\\bapp\\b|\\bsaas\\b|website|software' },
  ],
  industries: [
    { label: 'Manufacturing', m: 'manufactur\\w+|factory|factories|production line|plant' },
    { label: 'Healthcare', m: 'health ?care|hospitals?|clinics?|patients?|medical' },
    { label: 'Fintech', m: 'fintech|banks?|banking|insurance|lending|payments?' },
    { label: 'Real estate', m: 'real estate|property|properties|tenants?' },
    { label: 'Legal', m: 'law firm|legal|contracts?' },
    { label: 'Recruitment', m: 'recruitment|staffing|recruiters?' },
    { label: 'Retail', m: 'retail|e-?commerce|stores?|shops?' },
    { label: 'Logistics', m: 'logistics|warehouses?|fleet|shipping|supply chain' },
    { label: 'Education', m: 'schools?|universit\\w+|students?|edtech' },
  ],
  timing: '\\b(asap|urgent(ly)?|right away|immediately|this (week|month|quarter|year)|next (week|month|quarter|year)|in (the next )?(\\d+|two|three|four|six) (days|weeks|months)|by (january|february|march|april|may|june|july|august|september|october|november|december|q[1-4]|the end of (the )?(month|quarter|year)))\\b',
  /** Job seekers: a message is a job application when it has one of `yes` and none of `no`. */
  job: {
    yes: '\\b(my (cv|r[eé]sum[eé]|portfolio)|(cv|r[eé]sum[eé]) attached|curriculum vitae|(attached|sending|sharing|here is) (is )?(my|the) (cv|r[eé]sum[eé])|(looking|searching) for (an? )?(\\w+ ){0,3}(job|role|position|internship|opening|vacancy|opportunity)|job at rokkun|(any|current|open) (job )?(openings?|vacanc(y|ies))|appl(y|ying|ication) for (the |an? )?[^.?!]{0,40}(job|role|position|internship|opening|post)|join (rokkun|your team)|work (at|for) rokkun|i am an? (fresher|recent graduate|final[- ]year)|notice period|current ctc|internships?|hire me)\\b',
    no: '\\b(we (are|need|have|want|run|use)|our (company|team|product|platform|business|clients?|customers?|hr|recruiters?|candidates))\\b',
    file: '(^|[^a-z])(cv|r[eé]sum[eé]|curriculum)([^a-z]|$)',
    fileText: '\\b(work experience|professional experience|employment history|education|career objective|technical skills)\\b',
  },
};
