/**
 * Case studies: every word of the overview page, and the one list of projects that the overview, its filters and the stories read.
 * Clients are never named here or anywhere else in the page: not in words, file names, addresses or code. A visitor asks for a name with the
 * "Ask who" button on a project's own page, which emails Rokkun (docs/CASE-STUDIES.md). Keep out details that would give a client away, such as a country with a product.
 */
import type { PageContent } from '@/content/types';

export type Kind = 'ai' | 'software';
export type Client = 'enterprise' | 'startup';
export type ArtId = 'press' | 'dental' | 'ats' | 'market' | 'payers' | 'clinical' | 'fit' | 'orders' | 'donors' | 'portal'
  | 'email' | 'ride' | 'parking' | 'billboard' | 'checks' | 'rent' | 'property' | 'cloud' | 'medical' | 'care' | 'invoice' | 'nurse' | 'cv' | 'debt' | 'uni' | 'hotel' | 'music' | 'wash' | 'cash' | 'leads' | 'demand' | 'audit' | 'astro'
  | 'desk' | 'pay' | 'coal' | 'coach' | 'supply' | 'deals' | 'super';

/** The industries of the filter. Where the site has an Industries page, the name is the same. */
export const sectors = [
  { id: 'education', name: 'Education' },
  { id: 'energy', name: 'Energy and mining' },
  { id: 'fintech', name: 'Fintech' },
  { id: 'healthcare', name: 'Healthcare' },
  { id: 'hospitality', name: 'Hospitality' },
  { id: 'manufacturing', name: 'Manufacturing' },
  { id: 'media', name: 'Media' },
  { id: 'real-estate', name: 'Real estate' },
  { id: 'recruitment', name: 'Recruitment' },
  { id: 'retail', name: 'Retail' },
  { id: 'sport', name: 'Sport and fitness' },
  { id: 'transport', name: 'Transport' },
  { id: 'other', name: 'Other industries' },
] as const;
export type Sector = (typeof sectors)[number]['id'];

export interface CaseItem {
  id: ArtId;
  /** Where the industry filter finds it. One or two. */
  sectors: Sector[];
  kind: Kind;
  client: Client;
  industry: string;
  title: string;
  text: string;
  result: string;
  resultText: string;
  /** Route of the full story. Without it the card has no link. */
  route?: string;
}

/** In the order of the page, which shows them page by page (content/site/paging.ts). */
export const cases: CaseItem[] = [
  { id: 'press', sectors: ['manufacturing'], kind: 'ai', client: 'enterprise', industry: 'Manufacturing', title: 'Presses that show staff when to clean them.', text: 'Cameras spot debris on the moulding presses before it spoils parts.', result: '15% to 11%', resultText: 'defective parts, within six months', route: 'case-press-monitoring' },
  { id: 'dental', sectors: ['healthcare'], kind: 'ai', client: 'startup', industry: 'Healthcare', title: 'A phone photo that becomes a dental check.', text: 'We labelled the images, trained the model and built the platform clinics run on.', result: '125,000', resultText: 'dental images labelled by practising dentists', route: 'case-dental-screening' },
  { id: 'cloud', sectors: ['other'], kind: 'ai', client: 'startup', industry: 'Cloud software', title: 'Cloud servers, built from a chat.', text: 'AI writes the setup and shows the plan. Nothing runs until a person approves.', result: '3 clouds', resultText: 'managed from one conversation', route: 'case-cloud' },
  { id: 'desk', sectors: ['recruitment'], kind: 'ai', client: 'enterprise', industry: 'Recruitment', title: 'One workspace, with AI agents that do the chores.', text: 'A large recruitment firm runs its tools behind one sign-in, on our own platform, Deskmate.', result: '3 groups', resultText: 'helped by AI agents: staff, candidates and clients', route: 'case-desk' },
  { id: 'pay', sectors: ['fintech'], kind: 'ai', client: 'startup', industry: 'Fintech', title: 'Business payments that match themselves to invoices.', text: 'AI reads invoices, matches payments and watches for fraud, on one platform.', result: 'About 1 day', resultText: 'for the money to reach the seller’s bank', route: 'case-pay' },
  { id: 'rent', sectors: ['real-estate', 'fintech'], kind: 'software', client: 'startup', industry: 'Property', title: 'Rent by card, in place of post-dated cheques.', text: 'An app for tenants and landlords, and a payment platform for property companies.', result: '1 to 12', resultText: 'card payments, chosen by the tenant', route: 'case-rent' },
  { id: 'astro', sectors: ['media'], kind: 'ai', client: 'startup', industry: 'Consumer app', title: 'An AI astrologer that starts from your birth chart.', text: 'People ask about love, work or life. The answer is written for their chart and for today’s sky.', result: '2 systems', resultText: 'of astrology, Vedic and KP, in each reading', route: 'case-astro' },
  { id: 'email', sectors: ['media'], kind: 'ai', client: 'startup', industry: 'Media', title: 'Email campaigns that find the right inbox.', text: 'One platform for advertisers and publishers, from contact data to invoices.', result: '3 million', resultText: 'emails delivered every day', route: 'case-email' },
  { id: 'clinical', sectors: ['healthcare'], kind: 'ai', client: 'enterprise', industry: 'Healthcare', title: 'Drug conflicts, flagged before a prescription is final.', text: 'Three systems for a hospital group: safer prescribing, faster routing and earlier outreach.', result: '3', resultText: 'clinical AI systems, now in a pilot', route: 'case-clinical' },
  { id: 'property', sectors: ['real-estate'], kind: 'ai', client: 'startup', industry: 'Property', title: 'A leaking tap that books its own plumber.', text: 'AI agents talk to tenants and vendors on WhatsApp. A manager approves the cost.', result: '3 AI agents', resultText: 'for repairs, new tenants and questions', route: 'case-property' },
  { id: 'supply', sectors: ['manufacturing'], kind: 'ai', client: 'startup', industry: 'Manufacturing', title: 'An AI planner that sees the shortage first.', text: 'Our remote team works on an AI assistant for supply chain planners in the car industry.', result: '50 to 60%', resultText: 'of planners’ time went on urgent problems, by the startup’s estimate', route: 'case-supply' },
  { id: 'leads', sectors: ['real-estate'], kind: 'ai', client: 'enterprise', industry: 'Real estate', title: 'Property enquiries, answered after the office closes.', text: 'AI agents chat, call and follow up. The sales team starts with warm leads.', result: '6 channels', resultText: 'answered by AI agents, day and night', route: 'case-leads' },
  { id: 'super', sectors: ['healthcare'], kind: 'software', client: 'enterprise', industry: 'Healthcare', title: 'A doctor, a pharmacy and test results in one app.', text: 'We built what sits behind a hospital group’s patient app: the backend, the pharmacy orders and the delivery app.', result: '50,000+', resultText: 'pharmacy products, delivered to the door', route: 'case-super' },
  { id: 'ride', sectors: ['transport'], kind: 'ai', client: 'startup', industry: 'Transport', title: 'Drivers who knew where the next ride was.', text: 'Passenger and driver apps, with a model that saw demand coming.', result: '85%', resultText: 'accuracy when forecasting demand', route: 'case-ride' },
  { id: 'payers', sectors: ['healthcare'], kind: 'ai', client: 'startup', industry: 'Healthcare', title: 'A full day of insurance checks, done in seconds.', text: 'AI agents admit the patient. Rules check the cover with more than 300 insurers.', result: '60%+', resultText: 'less time spent on insurance checks', route: 'case-payers' },
  { id: 'medical', sectors: ['healthcare'], kind: 'software', client: 'startup', industry: 'Healthcare', title: 'Medical facts a paramedic can scan.', text: 'A QR code on the lock screen shows allergies and medicines. No name, no app.', result: '35+', resultText: 'languages, from sign-up to scan', route: 'case-medical' },
  { id: 'checks', sectors: ['recruitment'], kind: 'software', client: 'enterprise', industry: 'Screening services', title: 'Background checks that take half as long.', text: 'Employers, partners and results share one platform that flags concerns.', result: '50%', resultText: 'less time to complete a check', route: 'case-checks' },
  { id: 'coal', sectors: ['energy'], kind: 'ai', client: 'startup', industry: 'Energy and mining', title: 'A coal market that opens on your phone.', text: 'AI matches buyers with sellers, live auctions set the price, and the contract is signed online.', result: '500+', resultText: 'verified traders, on one of the largest private platforms of its kind', route: 'case-coal' },
  { id: 'deals', sectors: ['fintech'], kind: 'ai', client: 'startup', industry: 'Financial services', title: 'The colleague who already knows the client.', text: 'Our remote team worked on an AI product that finds deals, and the person who can make the introduction.', result: '3', resultText: 'kinds of shared history behind each introduction', route: 'case-deals' },
  { id: 'coach', sectors: ['sport'], kind: 'ai', client: 'startup', industry: 'Sport and fitness', title: 'A strength coach that knows your equipment.', text: 'Our remote team works on an iPhone app where AI plans every training session.', result: '4.8 of 5', resultText: 'App Store rating, from 60 ratings', route: 'case-coach' },
  { id: 'parking', sectors: ['transport'], kind: 'ai', client: 'startup', industry: 'Transport', title: 'An app that knows which space is free.', text: 'Sensors watch the spaces, and the app guides the driver to one.', result: '40%', resultText: 'less time spent looking for a space', route: 'case-parking' },
  { id: 'ats', sectors: ['recruitment'], kind: 'ai', client: 'enterprise', industry: 'Recruitment', title: 'Clients who book their own interviews.', text: 'A hiring system for recruiters, and a portal where their clients post jobs and pick people.', result: '40%', resultText: 'more efficient recruitment, with clients serving themselves', route: 'case-ats' },
  { id: 'billboard', sectors: ['media'], kind: 'ai', client: 'enterprise', industry: 'Media', title: 'Billboards that measured who saw them.', text: 'Cameras counted the audience. Advertisers booked the screens that fitted.', result: '30%', resultText: 'better ad engagement', route: 'case-billboard' },
  { id: 'portal', sectors: ['recruitment', 'education'], kind: 'ai', client: 'enterprise', industry: 'Recruitment', title: 'A job portal that explains every match.', text: 'AI reads each profile and shows recruiters who fits a role, and why.', result: '25%', resultText: 'shorter time to hire', route: 'case-portal' },
  { id: 'cash', sectors: ['real-estate'], kind: 'software', client: 'enterprise', industry: 'Real estate', title: 'Every building’s cash flow, in one report.', text: 'Files and finance data used to be joined by hand. Now one report covers every project.', result: '21 sources', resultText: 'joined into one report, without copying by hand', route: 'case-cash' },
  { id: 'uni', sectors: ['education'], kind: 'ai', client: 'enterprise', industry: 'Education', title: 'One set of numbers for a whole university.', text: 'Data from every department in one warehouse, with dashboards and forecasts.', result: '50%', resultText: 'less manual work with data', route: 'case-uni' },
  { id: 'care', sectors: ['healthcare', 'education'], kind: 'software', client: 'startup', industry: 'Healthcare', title: 'An AI-built product, made ready for real users.', text: 'We restructured the code and moved the cloud. The founder still runs it.', result: '50%', resultText: 'lower cloud cost', route: 'case-care' },
  { id: 'hotel', sectors: ['hospitality'], kind: 'ai', client: 'startup', industry: 'Hospitality', title: 'Hotel rooms fixed before a guest complains.', text: 'The platform predicts faults, plans the staff and answers guests by voice.', result: '15%', resultText: 'higher guest ratings', route: 'case-hotel' },
  { id: 'audit', sectors: ['other'], kind: 'software', client: 'enterprise', industry: 'Audit', title: 'More than ten engineers for an audit platform.', text: 'A technology company needed Azure engineers, testers and DevOps for a global audit firm’s platform.', result: '10+', resultText: 'engineers, for about a year and a half', route: 'case-audit' },
  { id: 'demand', sectors: ['manufacturing'], kind: 'ai', client: 'startup', industry: 'Supply chain', title: 'Five engineers for a startup that predicts demand.', text: 'Our remote team worked on an AI product for supply chain planning.', result: '5', resultText: 'engineers, most of them in AI', route: 'case-demand' },
  { id: 'fit', sectors: ['retail'], kind: 'software', client: 'startup', industry: 'Fashion', title: 'Clothes made to each customer’s measurements.', text: 'A custom-fit tool that brands added to their own online shop.', result: '7 months', resultText: 'to two brands live and positive cash flow', route: 'case-fit' },
  { id: 'invoice', sectors: ['other'], kind: 'ai', client: 'enterprise', industry: 'Business operations', title: 'A move to a new ERP, with no retyping.', text: 'AI read the old invoices, handwriting included, and every result was reviewed.', result: 'About 2,000', resultText: 'invoices read and delivered as data', route: 'case-invoice' },
  { id: 'donors', sectors: ['other'], kind: 'software', client: 'enterprise', industry: 'Non-profit', title: 'One record for every donor and every conversation.', text: 'A CRM built for fundraising, with profiles, history and messages in one place.', result: '15%', resultText: 'more donor engagement', route: 'case-donors' },
  { id: 'cv', sectors: ['recruitment'], kind: 'ai', client: 'enterprise', industry: 'Recruitment', title: 'Every CV read, however many arrive.', text: 'AI turns each CV into a clear profile and compares it with the job.', result: '60%+', resultText: 'less time to process a CV', route: 'case-cv' },
  { id: 'orders', sectors: ['manufacturing'], kind: 'software', client: 'enterprise', industry: 'Manufacturing', title: 'Repeat orders that create themselves.', text: 'Customers order in an app, and recurring sales orders no longer need checking by staff.', result: '8 months', resultText: 'to a system its subsidiaries now share', route: 'case-orders' },
  { id: 'music', sectors: ['media'], kind: 'software', client: 'startup', industry: 'Music', title: 'A marketplace where musicians sold their rights safely.', text: 'Tracks were marked, licences were recorded, and payouts went to the bank.', result: '1,000+', resultText: 'musicians verified in the first year', route: 'case-music' },
  { id: 'debt', sectors: ['fintech'], kind: 'software', client: 'enterprise', industry: 'Financial services', title: 'Papers sent on WhatsApp that file themselves.', text: 'The firm swapped a rented CRM for its own, built around the way it works.', result: '40%', resultText: 'lower running cost than the rented CRM', route: 'case-debt' },
  { id: 'nurse', sectors: ['healthcare', 'recruitment'], kind: 'software', client: 'enterprise', industry: 'Healthcare staffing', title: 'Open hospital shifts, matched and booked.', text: 'The tool compared each shift with the nurses’ wards and hours, then booked it.', result: '3 checks', resultText: 'before a shift was booked: ward, time and nurse', route: 'case-nurse' },
  { id: 'market', sectors: ['retail'], kind: 'software', client: 'startup', industry: 'Online marketplace', title: 'One marketplace, on the web and in two apps.', text: 'Buyers sent enquiries and suppliers answered them. We built it, hosted it and kept it running.', result: '1 team', resultText: 'for the web, both apps and the hosting', route: 'case-market' },
  { id: 'wash', sectors: ['transport'], kind: 'software', client: 'startup', industry: 'Car care', title: 'A car workshop that never books a bay twice.', text: 'A customer app, a job board and a CRM that share one calendar.', result: '35%', resultText: 'more efficient booking', route: 'case-wash' },
];

export const caseById = (id: ArtId): CaseItem => cases.find((c) => c.id === id)!;

/** Words inside the pictures: the screen of each product, with made-up sample data. */
export const shots = {
  desk: { title: 'Good morning', apps: ['Documents', 'Signatures', 'Meetings', 'Clients', 'Email', 'Team'], ask: 'Send Priya the contract and book 30 minutes on Friday.', rows: [['Contract sent', 'To Priya'], ['Meeting booked', 'Friday, 11:00']], act: 'Undo', left: '24 seconds left' },
  pay: { title: 'Invoice 3051', tag: 'Paid', sum: '18,400.00', ways: ['Card', 'Wallet', 'Bank'], rows: [['Payment received', '10:42'], ['Matched to invoice', '3051'], ['Accounts updated', 'Done']] },
  coal: { title: 'Live auction', tag: '04:12 left', lot: 'Thermal coal, 5,000 tonnes', rows: [['Highest bid', '5,240 a tonne'], ['Bidders', '9'], ['Delivery', 'By rail']] },
  coach: { title: 'Lower body', tag: '42 min', kit: ['Barbell', 'Bench', 'Bands'], rows: [['Back squat', '4 x 6'], ['Split squat', '3 x 10'], ['Band walk', '3 x 15']], say: 'Knee feels tight today.', reply: 'Then we swap the split squat for a hip thrust.' },
  supply: { title: 'Wiring harness', tag: 'Week 32', now: 'Short by week 34', rows: [['Orders changed', '+18%'], ['Supplier can cover', '60%']], note: 'Message drafted', sub: 'Ask the second supplier for 400' },
  deals: { title: 'Way in', you: 'You', mate: 'Colleague', goal: 'New finance chief', rows: [['Why now', 'Loan due in March'], ['Worked together', '6 years'], ['Next step', 'Ask for the intro']] },
  super: { title: 'Your health', rows: [['Dr. Rahman, video', 'Today, 17:30'], ['Blood test', 'Results ready'], ['Medicine', 'Arrives by 8 pm']], tabs: ['Doctors', 'Pharmacy', 'Tests', 'Family'] },
  press: { title: 'Press line', live: 'Live', cam: 'Press 07', hit: 'Debris, zone 4', rows: [['Press 05', 'Clean'], ['Press 06', 'Clean'], ['Press 07', 'Needs cleaning'], ['Press 08', 'Not checked']] },
  dental: { hint: 'Photo checked', title: 'Oral health rating', score: 'Fair', rows: [['Tooth decay', 'Look closer'], ['Gum disease', 'Low'], ['Plaque', 'Low']] },
  ats: { title: 'Site engineer', tag: '24 CVs', cols: [['New', 'Maya R.', 'CV read'], ['Shortlist', 'Owen T.', 'Client likes it'], ['Interview', 'Lena K.', 'Friday, 10:00']], more: [['Dev P.', 'Sara M.'], ['Nils B.', 'Aisha F.'], ['Tom W.', 'Ines C.']] },
  market: { title: 'Search suppliers', ask: 'Can you supply 200 by June?', answer: 'Yes. Quote sent.' },
  payers: { title: 'Insurance check', time: '4 seconds', rows: [['Patient admitted', 'Done'], ['Insurer found', '1 of 300+'], ['Policy active', 'Yes'], ['Treatment covered', 'Yes'], ['Patient pays', '$40']] },
  clinical: { title: 'New prescription', a: 'Already taking', an: 'Warfarin', b: 'Doctor adds', bn: 'Ibuprofen', alert: 'These two do not go together', why: 'Higher risk of bleeding', act: 'Choose another medicine' },
  fit: { title: 'Your measurements', rows: [['Chest', '96 cm'], ['Waist', '82 cm'], ['Shoulder', '44 cm'], ['Length', '71 cm']], act: 'Make mine' },
  orders: { title: 'June', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], note: 'Repeat order created', sub: 'Every Wednesday, no checks needed' },
  portal: { title: 'Why this match', score: '92', of: 'match', rows: [['Has the licence', 'Yes'], ['Years in the role', '6 of 5'], ['Can start', 'In 2 weeks'], ['Salary', 'Discuss']] },
  email: { title: 'Summer campaign', tag: 'Sending', rows: [['Delivered', '1,240,500'], ['Opened', '31%'], ['Clicked', '6%']], note: 'Best hour found', sub: 'Most people open at 7 pm' },
  ride: { title: 'Next 30 minutes', tag: 'Friday', hot: 'Busy from 6 pm', rows: [['Drivers nearby', '14'], ['Rides expected', '38']] },
  cloud: { title: 'Cloud assistant', ask: 'I need a test server that switches off at night.', plan: 'The plan', rows: [['Server, small', 'Add'], ['Private network', 'Add'], ['Night switch-off', 'Add']], act: 'Approve and build' },
  rent: { title: 'Your rent', tag: '12 payments', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], paid: 'Paid', due: 'Today', rows: [['Paid so far', '4 of 12'], ['Next payment', 'Today, by card']] },
  property: { title: 'Repairs', tag: 'Flat 1204', say: 'The kitchen tap is leaking.', reply: 'A plumber can come at 4 pm. Is that all right?', rows: [['Vendor found', 'Done'], ['Visit agreed', '4 pm']], act: 'Approve the quote' },
  medical: { title: 'Medical profile', red: 'Severe allergy', what: 'Penicillin', rows: [['Condition', 'Asthma'], ['Medicine', 'Blood thinner'], ['Blood group', 'O negative']] },
  checks: { title: 'Background check', tag: 'Day 2', rows: [['Identity', 'Confirmed'], ['Education', 'Confirmed'], ['Criminal record', 'Clear'], ['Last employer', 'Dates differ']] },
  parking: { title: 'Level 2', tag: '3 free', free: 'Space 14 is free', act: 'Hold it for me' },
  leads: { title: 'New enquiry', tag: '9:40 pm', kit: ['Instagram', 'WhatsApp', 'Phone'], say: 'What are the rates? Can you call me?', call: 'On a call', time: '1:24', rows: [['Questions answered', '4'], ['Details sent', 'WhatsApp'], ['Salesforce updated', 'Done']] },
  audit: { title: 'Ledger check', tag: 'Year end', rows: [['Entries read', '48,210'], ['To look at', '3'], ['With the auditor', 'Today']] },
  demand: { title: 'Demand', tag: 'Next 8 weeks', now: 'Most likely: 940', rows: [['Low', '810'], ['High', '1,120'], ['Stock on hand', '700']] },
  astro: { title: 'Your chart', tag: 'Today', ask: 'Should I change jobs?', reply: 'Wait until May, when Saturn moves on.' },
  cash: { title: 'Cash flow', tag: 'Project to date', inn: 'Money in', out: 'Money out', bars: [[34, 22], [46, 38], [58, 64], [72, 56], [84, 60], [96, 68]], rows: [['Plan for the year', '82% reached'], ['Sales receipts', 'Updated today'], ['Construction', 'Within plan']] },
  uni: { title: 'Enrolment', tag: 'All departments', now: 'Forecast', rows: [['Engineering', '+12%'], ['Medicine', '+4%'], ['Arts', '-3%']] },
  care: { title: 'Sam’s team', rows: [['Therapist', 'Today', 'Sam asked for the red cup in a full sentence.'], ['Parent', 'Yesterday', 'He slept well and was calm at breakfast.'], ['Teacher', 'Monday', 'Joined the group for story time.']] },
  billboard: { title: 'Screen 42', tag: 'Live', ad: 'Your ad here', rows: [['Vehicles in this hour', '3,120'], ['Best hour', '6 to 7 pm']] },
  invoice: { doc: 'Invoice', title: 'Data', rows: [['Number', '20418'], ['Date', '12 March'], ['Supplier', 'Found'], ['Total', '1,860.00']] },
  hotel: { title: 'Floor 3', tag: '08:10', hot: 'Room 307: check the cooling today', rows: [['Ready', '9 rooms'], ['Being cleaned', '2 rooms'], ['Needs a visit', '1 room']] },
  debt: { title: 'Case 2207', say: 'Here is my payslip.', note: 'Payslip filed', sub: 'Added to the case', rows: [['Address', 'Confirmed'], ['Bank account', 'Matched'], ['Next step', 'Call on Friday']] },
  cv: { title: 'Site engineer', tag: 'Match', cv: 'CV', rows: [['Bridge projects', '8 years'], ['Site safety licence', 'Yes'], ['Leads a team', 'Of 12']] },
  music: { title: 'Night bus', tag: '2:48', rows: [['Online video', '$20'], ['Podcast', '$35'], ['TV advert', '$240']], act: 'License this track' },
  nurse: { title: 'Open shifts', tag: 'Tonight', rows: [['Ward 4, 20:00 to 08:00', 'Booked'], ['Children’s ward, 21:00', 'Checking'], ['Ward 7, 22:00', 'No match']], note: 'Shift booked', sub: 'Confirmation sent' },
  wash: { title: 'Today', hours: ['9', '10', '11', '12', '1', '2'], bays: ['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4'], job: 'Polish', next: 'Free at 12' },
  donors: { title: 'Donor record', since: 'Giving since 2019', rows: [['Gift received', 'Today'], ['Thank-you message sent', 'Today'], ['Called about the school fund', 'May'], ['Joined the monthly plan', 'March']] },
} as const;

export const content = {
  meta: {
    title: 'Case studies: AI and software projects | Rokkun',
    description: 'What changed after we shipped: AI and software projects for enterprises and startups, each with its result. Filter by client, industry and offering.',
  },
  sections: {
    top: {
      eyebrow: 'Case studies',
      line1: 'The results are here.',
      line2: 'The names are private.',
      lead: 'AI and software we built for enterprises and startups. Choose a project to see what changed.',
      button: 'Discuss your project',
    },
    list: {
      eyebrow: 'Our work',
      title: 'Find a project like yours.',
      filter: 'Filter the projects',
      client: 'Client',
      allClients: 'All clients',
      enterprises: 'Enterprises',
      startupsOnly: 'Startups',
      industry: 'Industry',
      allIndustries: 'All industries',
      offering: 'Offering',
      allOfferings: 'All offerings',
      engineering: 'Engineering',
      enterprise: 'For enterprises',
      startups: 'For tech startups',
      shown: '{n} projects',
      one: '1 project',
      clear: 'Clear filters',
      pages: 'Pages of projects',
      range: 'Projects {a} to {b} of {n}',
      rangeOne: 'Project {a} of {n}',
      forEnterprise: 'Enterprise',
      forStartup: 'Startup',
      read: 'Read the story',
      engineered: 'What we engineered',
      ask: 'Ask who',
      askLabel: 'Ask who the client is:',
    },
    offers: {
      eyebrow: 'Engineering',
      title: 'What we engineered.',
      lead: 'Choose a line to see that offering.',
      row: 'Offerings',
    },
    ask: {
      eyebrow: 'Name request',
      title: 'Who is the client?',
      text: 'We email you what we can share.',
      about: 'You are asking about',
      name: 'Your name',
      email: 'Work email',
      company: 'Company',
      why: 'What would you like to know? (optional)',
      whyHint: 'For example: can we speak to them about the rollout?',
      send: 'Send request',
      note: 'We use your details only to answer this request.',
      privacy: 'Privacy policy',
      close: 'Close',
      need: 'Case study name request',
      message: 'Name request for the case study “{title}” ({industry}).',
      bad: 'Please check your email address.',
      missing: 'Please add your name.',
      noMail: 'That address can’t receive email. Please check it.',
      sending: 'Sending your request…',
      done: 'Thank you. We will email you at {email}.',
      preview: 'This is a preview, so nothing was sent. On the live site your request goes to Rokkun.',
      failed: 'Your request could not be sent. Please try again, or use the contact page.',
    },
    contact: {
      eyebrow: 'Your next step',
      title: 'Tell us the result you want.',
      text: 'Bring us the problem and the number that should change. We will tell you what it takes to get there.',
      button: 'Discuss your project',
    },
  },
} satisfies PageContent;
