/** Contact us: all words, including the ones the page's script shows (the `form` block is passed to it as JSON). */
import { company } from '@/content/site/company';
import type { PageContent } from '../types';

export const content = {
  meta: {
    title: 'Contact us | Rokkun',
    description: 'Tell us what you need in your own words. We work out the rest and send it to the right specialist. Offices in India, the UK and the US.',
  },
  sections: {
    hero: {
      eyebrow: 'Contact us',
      title: 'Tell us what you need',
      lead: 'Write it the way you would say it. We work out the rest and pass it to the right specialist.',
      label: 'Your message',
      start: 'Start with',
      attach: 'Add a file',
      next: 'Continue',
      toCareers: 'Continue in Careers',
      understood: 'What we understood',
      wrote: 'You wrote',
      edit: 'Edit',
      send: 'Send to Rokkun',
      privacyNote: 'We use your details only to reply to you.',
      privacyLink: 'Privacy policy',
      jobTitle: 'This sounds like a job application',
      jobText: 'Careers reads your experience and shows the roles that fit. We will take what you wrote with you.',
      jobNo: 'This is not a job application',
      im: 'I’m',
      from: 'from',
      reach: 'Reply to',
      call: 'or call',
      name: 'Your name',
      company: 'Company',
      email: 'Work email',
      phone: 'Phone, if you like',
    },
    after: {
      eyebrow: 'After you send',
      title: 'A person reads every message',
      one: 'We read it',
      oneText: 'Your message goes to the specialist who knows the subject, with your own words at the top.',
      two: 'We talk',
      twoText: 'A 30-minute conversation with a specialist. No proposal, no commitment.',
      three: 'You decide',
      threeText: 'You leave with a clear next step, whether or not you take it with us.',
    },
    offices: {
      eyebrow: 'Offices',
      title: 'Built in Bengaluru, close to you',
      hq: 'Headquarters',
      map: 'Open in Maps',
      jobs: 'Looking for a job at Rokkun?',
      jobsLink: 'See open roles',
    },
    call: {
      eyebrow: 'Prefer to talk?',
      title: 'Call us',
      copy: 'Copy number',
      copied: 'Copied',
    },
  },
} as const satisfies PageContent;

/** Offices. `zone` is shown beside the time when a country has several. `lines` stays empty until the address is confirmed (open fact). */
export const offices = [
  { id: 'in', country: 'India', city: 'Bengaluru', lines: ['23 Siva Arcade, 2nd floor, above Bank of Baroda', '29th Main, BTM 1st Stage, Bengaluru 560068, Karnataka'], tz: 'Asia/Kolkata', zone: '', hq: true },
  { id: 'uk', country: 'United Kingdom', city: 'London', lines: ['160 City Road', 'London EC1V 2NX'], tz: 'Europe/London', zone: '', hq: false },
  { id: 'us', country: 'United States', city: '', lines: [] as string[], tz: 'America/New_York', zone: 'Eastern time', hq: false },
];

/** Words and rules the page's script uses. */
export const form = {
  careers: '/careers',
  phone: company.contactPhoneDisplay,
  examples: [
    'We type 400 supplier invoices a week by hand. Can AI do it?',
    'Our order system is 15 years old and nobody wants to touch it.',
    'We need two data engineers for our startup from next month.',
  ],
  starters: [
    { label: 'An AI idea', text: 'We want to use AI to ' },
    { label: 'Software to build or modernise', text: 'We have a system that ' },
    { label: 'Engineers for my team', text: 'We need engineers who can ' },
    { label: 'A job at Rokkun', text: 'I am looking for a job as ' },
  ],
  labels: { need: 'Need', industry: 'Industry', timing: 'Timing', file: 'File', remove: 'Remove' },
  tooShort: 'Add a few more words so we know who should read it.',
  reading: 'Reading your message',
  nothing: 'We will read your message as you wrote it.',
  optional: 'Optional',
  sending: 'Sending',
  missing: { name: 'Add your name.', email: 'Add an email address we can reply to.' },
  fileType: 'Add a PDF, Word or text file.',
  fileSize: 'That file is over 4 MB. Add a smaller one.',
  sent: 'Thank you, {name}. It is on its way.',
  sentText: 'The right specialist will read it and reply to {email}.',
  preview: 'Thank you, {name}. This is the last screen.',
  previewText: 'Test site: nothing was sent, because the inbox is not connected yet.',
  failed: 'We could not send it just now. Your message is still here. Try again, or call {phone}.',
  slow: 'That was a lot of messages in a short time. Wait a minute and try again.',
  another: 'Write another message',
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
