/** Contact us: all words, including the ones the page's script shows (the `form` block is passed to it as JSON). */
import { company } from '@/content/site/company';
import type { PageContent } from '../types';

export const content = {
  meta: {
    title: 'Contact us | Rokkun',
    description: 'Discuss an AI, software or data project with a Rokkun specialist. Offices in Bengaluru, London and the United States.',
  },
  sections: {
    hero: {
      eyebrow: 'Contact us',
      title: 'Discuss your project',
      titleEnd: 'with a specialist.',
      lead: 'Describe what you want to build or improve. A specialist in that area will review it and reply to you.',
      phone: 'Phone',
      careers: 'Careers',
      careersLink: 'See open roles',
      card: 'Project enquiry',
      label: 'What do you need help with?',
      start: 'Common enquiries',
      attach: 'Attach a file',
      removeFile: 'Remove the file',
      next: 'Continue',
      toCareers: 'Continue to Careers',
      summary: 'Summary of your enquiry',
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
    },
    after: {
      eyebrow: 'What happens next',
      title: 'From your enquiry to the first day of work.',
      lead: 'Four steps. After each one, you decide whether to continue.',
      link: 'See how we work',
      note: 'You get a proposal only when you ask for one.',
    },
    offices: {
      eyebrow: 'Our offices',
      title: 'Bengaluru, London and the United States.',
      lead: 'Our headquarters are in Bengaluru, India. We work with clients in more than eight countries.',
      hq: 'Headquarters',
      time: 'Local time',
      map: 'View on map',
    },
    call: {
      eyebrow: 'By phone',
      title: 'Prefer to talk it through?',
      text: 'Call us and tell us about your project. We will connect you with the right specialist.',
      button: 'Call',
    },
  },
} as const satisfies PageContent;

/** The four steps in "what happens next". */
export const steps = [
  { figure: 'Review', title: 'A specialist reads your enquiry', text: 'It goes to someone who works in that area, along with everything you wrote and attached.' },
  { figure: '30 minutes', title: 'First conversation', text: 'We go through the problem and tell you whether AI or new software is the right answer. No proposal, no commitment.' },
  { figure: 'Fixed scope', title: 'Discovery or assessment', text: 'We sign an NDA, study how the work runs today and agree how success will be measured.' },
  { figure: '2 weeks', title: 'Work starts', text: 'A project can start within two weeks of sign-off, and a dedicated team within five business days.' },
];

/** Offices. `lines` stays empty until the address is confirmed (open fact). `at` is latitude and longitude for the map; with no city it marks the country. */
export const offices = [
  { id: 'in', country: 'India', city: 'Bengaluru', lines: ['23 Siva Arcade, 2nd floor', 'Above Bank of Baroda, 29th Main', 'BTM 1st Stage, Bengaluru 560068', 'Karnataka'], tz: 'Asia/Kolkata', zone: '', hq: true, at: [12.9, 77.6] },
  { id: 'uk', country: 'United Kingdom', city: 'London', lines: ['160 City Road', 'London EC1V 2NX'], tz: 'Europe/London', zone: '', hq: false, at: [51.5, -0.1] },
  { id: 'us', country: 'United States', city: '', lines: [] as string[], tz: 'America/New_York', zone: 'Eastern time', hq: false, at: [39, -97] },
];

/** Words and rules the page's script uses. */
export const form = {
  careers: '/careers',
  phone: company.contactPhoneDisplay,
  example: 'For example: our team enters 400 supplier invoices a week by hand. We want to automate this by March.',
  starters: [
    { label: 'Use AI', text: 'We want to use AI to ' },
    { label: 'Build a product', text: 'We want to build a new product that ' },
    { label: 'Modernise a system', text: 'We want to modernise a system that ' },
    { label: 'Add engineers', text: 'We need engineers with experience in ' },
  ],
  labels: { need: 'Area', industry: 'Industry', timing: 'Timing', file: 'File', remove: 'Remove', none: 'Not mentioned', one: 'Step 1 of 2', two: 'Step 2 of 2', done: 'Complete' },
  tooShort: 'Add a little more detail so we can pass this to the right specialist.',
  reading: 'Reviewing',
  nothing: 'We will review your message as you wrote it.',
  optional: 'Optional',
  sending: 'Sending',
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
  /** Topics: `m` is a pattern that finds the topic in the message; `q` is the one question we ask about it. The first match wins. */
  topics: [
    { id: 'team', label: 'Engineers for your team', m: '\\b(hire|hiring|need|looking for|add|find)\\b[^.?!]{0,40}\\b(engineers?|developers?|testers?|designers?)\\b|staff augmentation|remote team|dedicated team|extend (our|my) team', q: 'Which skills matter most?' },
    { id: 'twin', label: 'Digital twin', m: 'digital twins?|predictive maintenance|machine downtime|wear on', q: 'Which machine or line would you start with?' },
    { id: 'private', label: 'Private AI', m: 'private (ai|llm|model)|sovereign|on[- ]prem(ise|ises)?|own (cloud|servers)|data residency', q: 'Where does your data have to stay?' },
    { id: 'security', label: 'Security', m: 'cyber ?security|security (review|audit)|pen(etration)? ?test\\w*|soc ?2|iso ?27001|vulnerabilit\\w+', q: 'Is there a customer or an audit date behind this?' },
    { id: 'modernise', label: 'Modernise a system', m: 'moderni[sz]e|legacy|old (system|software|app\\w*)|outdated|migrat\\w+|rewrite|years old|re-?platform', q: 'What does the system do today?' },
    { id: 'data', label: 'Data', m: 'data (engineering|pipeline|warehouse|lake|platform|quality)\\w*|dashboards?|reporting|analytics|spreadsheets?', q: 'Where does the data live today?' },
    { id: 'devops', label: 'DevOps and cloud', m: 'devops|kubernetes|ci/cd|cloud (costs?|bill|migration)|\\baws\\b|\\bazure\\b|\\bgcp\\b', q: 'Which cloud are you on?' },
    { id: 'qa', label: 'Testing and QA', m: '\\bqa\\b|test automation|regression|bugs in production', q: 'How do you test releases today?' },
    { id: 'ai', label: 'AI', m: '\\bai\\b|artificial intelligence|machine learning|\\bllms?\\b|chat ?bots?|\\bagents?\\b|copilot|calls? (answered|handled)|(answer|handle|take)\\w* (\\w+ ){0,3}calls|voice (agent|bot|assistant)|automat\\w+|by hand|manual(ly)?', q: 'Which team would use it first?' },
    { id: 'product', label: 'New software', m: 'mobile app|web app|\\bmvp\\b|new (product|platform|app)|build (an?|our|the) \\w+|\\bapp\\b|\\bsaas\\b|website|software', q: 'Who will use it?' },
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
