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
      tel: 'Phone, if you prefer a call',
    },
    offices: {
      eyebrow: 'Our offices',
      title: 'Bengaluru, London and the United States.',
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
  },
} as const satisfies PageContent;

/** Offices. `lines` stays empty until the address is confirmed (open fact). `at` is latitude and longitude for the map; with no city it marks the country. */
export const offices = [
  { id: 'in', short: 'India', country: 'India', city: 'Bengaluru', lines: ['23 Siva Arcade, 2nd floor', 'Above Bank of Baroda, 29th Main', 'BTM 1st Stage, Bengaluru 560068', 'Karnataka'], tz: 'Asia/Kolkata', zone: '', hq: true, at: [12.9, 77.6] },
  { id: 'uk', short: 'UK', country: 'United Kingdom', city: 'London', lines: ['160 City Road', 'London EC1V 2NX'], tz: 'Europe/London', zone: '', hq: false, at: [51.5, -0.1] },
  { id: 'us', short: 'US', country: 'United States', city: '', lines: [] as string[], tz: 'America/New_York', zone: 'Eastern time', hq: false, at: [39, -97] },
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
