/* Recruitment: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const recruitment: IndustryContent = {
  meta: {
    title: 'AI for recruitment agencies and hiring teams · Rokkun',
    description: 'AI agents for recruitment agencies, staffing firms and hiring teams: sourcing, CVs, interviews, compliance and pay. See what each one does, with a sample.',
  },
  name: 'Recruitment',
  hero: {
    line1: 'Meet more people.',
    line2: 'Read fewer CVs.',
    lead: 'We build AI and software for agencies and hiring teams, so candidates hear back and recruiters can talk.',
  },
  problem: {
    heading: 'Good people apply for your jobs, and many never hear back.',
    cards: [
      {
        title: 'Recruiters',
        text: 'They spend the day on calendars and CVs, and call people in the evening.',
        help: 'AI prepares applications and books interviews. The recruiter talks to people.',
      },
      {
        title: 'Hiring managers',
        text: 'They wait for good candidates and then compare them from memory.',
        help: 'AI collects the evidence for each point. The manager decides.',
      },
      {
        title: 'Staff coordinators',
        text: 'They phone down a list to fill tomorrow’s shift.',
        help: 'AI asks the people who fit, checks their papers and confirms.',
      },
      {
        title: 'Payroll and finance',
        text: 'They type in timesheets and correct them after payday.',
        help: 'AI reads the hours and points out differences before anyone is paid.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your hiring teams work.',
    price: 'Recruitment agencies pay from £300 a month for one agent, and we look after it.',
    groups: [
      {
        name: 'Clients and jobs',
        text: 'New clients, briefs, adverts and tenders',
        items: [
          {
            name: 'Winning new clients',
            headline: 'Call the company that is about to hire',
            today: 'Your sales team calls from an old list. A company two streets away has just opened a second site and has put up eleven adverts in a week. A rival calls it first.',
            build: 'AI that watches the market and suggests who to call, and why.',
            steps: [
              'Notices new sites, funding, new managers and jobs that stay open',
              'Matches them with roles you fill well and people you know there',
              'Prepares a short note for the call. Your account manager decides whom to contact',
            ],
            sample: {
              kind: 'rows',
              title: 'Worth a call this week',
              rows: [
                { label: 'Northside Foods', value: '11 new adverts', state: 'ok' },
                { label: 'You placed', value: '3 people there in 2024', state: 'ok' },
                { label: 'Contact', value: 'Left, find the new one', state: 'check' },
              ],
            },
            more: { label: 'Read the guide to AI for recruitment agencies', route: 'guide-ai-for-recruitment-agencies' },
          },
          {
            name: 'Job orders by email',
            headline: 'Turn a client’s email into a job in your CRM',
            today: 'A client writes “same as last time, but two of them, and by the 14th”. The consultant is out at meetings, and types it into the CRM in the evening. The search starts a day late.',
            build: 'an AI agent that reads client emails and prepares the job.',
            steps: [
              'Finds the last job, the rate, the site and the contact',
              'Creates the job in your CRM, and asks the client about what is missing',
              'Starts a first search in your database, so names are waiting when your consultant opens it',
            ],
            sample: {
              kind: 'rows',
              title: 'New job, from an email',
              rows: [
                { label: 'Two forklift drivers', value: 'Created', state: 'ok' },
                { label: 'Rate', value: 'From last job', state: 'ok' },
                { label: 'Start time', value: 'Ask the client', state: 'check' },
              ],
            },
          },
          {
            name: 'The job brief',
            headline: 'Find out what the job really needs, before you search',
            today: 'The hiring manager sends last year’s job description. After three weeks and twelve candidates, it turns out that they need someone who can work with suppliers, and that the degree never mattered.',
            build: 'AI that helps your recruiter ask the right questions and writes the brief.',
            steps: [
              'Prepares questions from similar jobs you have filled',
              'Turns the call into a clear list: must have, good to have, can learn',
              'Warns when the wishes and the pay don’t fit the market',
            ],
            sample: {
              kind: 'rows',
              title: 'Brief, plant planner',
              rows: [
                { label: 'Must have', value: 'Supplier planning', state: 'ok' },
                { label: 'Can learn', value: 'Your software', state: 'ok' },
                { label: 'Pay', value: '12% below similar jobs', state: 'check' },
              ],
            },
          },
          {
            name: 'Job adverts',
            headline: 'Write an advert that the right person understands',
            today: 'The advert lists nineteen requirements and says “fast-paced environment”. Good people think they don’t qualify, and 300 others apply anyway.',
            build: 'AI that writes and tests adverts with your recruiters.',
            steps: [
              'Writes in plain words from the agreed brief, for each website and language',
              'Points out words that put some groups off, and rules that don’t matter for the job',
              'Compares which version brings people who get invited. Your recruiter decides what is published',
            ],
            sample: {
              kind: 'rows',
              title: 'Advert, night nurse',
              rows: [
                { label: 'Shift and pay', value: 'In the first line', state: 'ok' },
                { label: '“Young team”', value: 'Leaves people out', state: 'check' },
                { label: 'Requirements', value: '19 down to 6', state: 'ok' },
              ],
            },
          },
          {
            name: 'Speculative CVs',
            headline: 'Introduce a strong candidate before the job is posted',
            today: 'A great candidate registers on Monday. Your consultant knows two clients who would want to meet them, sends one email on Thursday, and forgets the third client.',
            build: 'an AI agent that finds the right clients for each strong candidate.',
            steps: [
              'Looks for clients who hired similar people, or lost one recently',
              'Drafts a short introduction for each client, without the name if you prefer',
              'Reminds your consultant to call after two days. Your consultant approves what is sent',
            ],
            sample: {
              kind: 'rows',
              title: 'Clients for this candidate',
              rows: [
                { label: 'Payroll manager, Leeds', value: '3 clients fit', state: 'ok' },
                { label: 'Last hired here', value: '8 months ago' },
                { label: 'Introduction', value: 'Ready to approve', state: 'check' },
              ],
            },
          },
          {
            name: 'Tenders and supplier lists',
            headline: 'Answer a long tender without losing a week',
            today: 'A council sends 80 questions to every agency that wants to be on its supplier list. Half of the answers exist already, in old bids on three laptops.',
            build: 'AI that writes the first draft from your own bids and policies.',
            steps: [
              'Sorts the questions, and finds your best earlier answer for each',
              'Marks old figures, expired certificates and questions nobody has answered yet',
              'Keeps a list of what each colleague still has to send. Your bid lead signs off',
            ],
            sample: {
              kind: 'rows',
              title: 'Supplier list, 80 questions',
              rows: [
                { label: 'Drafted from old bids', value: '61', state: 'ok' },
                { label: 'Insurance certificate', value: 'Expires in May', state: 'check' },
                { label: 'Needs a person', value: '19', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Candidates',
        text: 'Search, CVs, outreach and answers',
        items: [
          {
            name: 'Your talent pool',
            headline: 'Look in your own database before you pay for an advert',
            today: 'You have 60,000 people in your ATS after ten years. The search finds only those who wrote the same word in their CV. So you post an advert, and someone you met in 2023 applies again.',
            build: 'AI search that understands experience as well as keywords.',
            steps: [
              'Finds people by what they have done, also when they call it something else',
              'Shows why each person fits',
              'Checks if old details are still right, with a short, polite message',
            ],
            sample: {
              kind: 'rows',
              title: 'Warehouse lead, night shift',
              rows: [
                { label: 'Maria S.', value: 'Led 14 people, 3 years', state: 'ok' },
                { label: 'Tom K.', value: 'Ask about nights', state: 'check' },
                { label: 'Last contact', value: '2023, message drafted' },
              ],
            },
            more: { label: 'Read the guide to AI for recruitment agencies', route: 'guide-ai-for-recruitment-agencies' },
          },
          {
            name: 'CV screening',
            headline: 'Give every application a fair look on the first day',
            today: 'You get 400 applications by Monday. A recruiter reads the first eighty with care, then gets faster. The best person sent theirs at number 312.',
            build: 'AI that prepares every application in the same way.',
            steps: [
              'Lists what each person shows for each point in the brief, with the line from the CV',
              'Asks the applicant when something is missing',
              'Hides names, photos and ages if you want. A recruiter reads and decides, and AI rejects nobody',
            ],
            sample: {
              kind: 'rows',
              title: '400 applications',
              rows: [
                { label: 'Shown in the CV', value: '61 meet all points', state: 'ok' },
                { label: 'One question open', value: '38, message sent', state: 'check' },
                { label: 'Not clear', value: '22, recruiter to read' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a university test, AI models preferred CVs with names common among white people 85% of the time. So we test for bias before launch ([University of Washington, 2024](https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/)).',
            },
            more: { label: 'Read the guide to AI for recruitment agencies', route: 'guide-ai-for-recruitment-agencies' },
          },
          {
            name: 'Candidate outreach',
            headline: 'Write to thirty people as if each one were the only one',
            today: 'A recruiter sends the same message to 200 people. Five answer. A careful message takes ten minutes to write, so only the first few people get one.',
            build: 'AI that drafts a personal message from facts, not flattery.',
            steps: [
              'Explains why this job may interest this person',
              'Suggests the right moment and channel, and stops when someone says no',
              'Answers first questions about pay, place and hours from the brief. Your recruiter approves the messages',
            ],
            sample: {
              kind: 'chat',
              title: 'Message to a candidate',
              messages: [
                'You led the move to a new depot in 2024. We’re looking for someone to open one. Interested?',
                'Maybe. Is it full-time?',
                'Four or five days, you can choose. Shall Lena call you on Thursday?',
              ],
            },
          },
          {
            name: 'CV formatting',
            headline: 'Send the CV in your own layout in a minute',
            today: 'A consultant copies a CV into the agency’s template, removes the phone number, fixes the dates and exports it. It takes twenty minutes, several times a day.',
            build: 'AI that puts each CV into your template and checks it.',
            steps: [
              'Moves the facts into your layout without rewriting the person’s experience',
              'Removes contact details, and name or photo if the client wants that',
              'Points out gaps in the dates. Your consultant reads it before it goes out',
            ],
            sample: {
              kind: 'rows',
              title: 'CV for Northside Foods',
              rows: [
                { label: 'Your template', value: 'Done', state: 'ok' },
                { label: 'Contact details', value: 'Removed', state: 'ok' },
                { label: '2023, five months missing', value: 'Ask the candidate', state: 'check' },
              ],
            },
          },
          {
            name: 'Old candidate records',
            headline: 'Make ten years of candidate records useful again',
            today: 'Your database holds 90,000 people. Half have changed job, phone or town. Consultants stop trusting it, and pay a job board to find people you already know.',
            build: 'an AI agent that asks people for an update and tidies the record.',
            steps: [
              'Merges double records, and marks those that must be deleted by law',
              'Asks a few hundred people a week, by text or email, if they are open to a move',
              'Updates job, skills and place from the reply. Someone who says no is left alone',
            ],
            sample: {
              kind: 'chat',
              title: 'Text message, Tuesday',
              messages: ['Hi Sam, you registered with us in 2022 as a site manager in Perth. Are you open to a new job?', 'Maybe from March. I am a project manager now', 'Thank you, I have changed that. Lucy will call you in February.'],
            },
          },
          {
            name: 'Answers for every candidate',
            headline: 'Tell everyone where they stand',
            today: 'Someone takes a morning off for an interview and hears nothing for three weeks. They tell their friends. You had chosen someone else, and nobody had time to write.',
            build: 'an AI assistant that keeps each candidate informed.',
            steps: [
              'Answers questions about the job, the steps and the date, day or night',
              'Reminds your recruiter when someone has waited too long',
              'Drafts a kind, clear message after a no. Your recruiter approves it',
            ],
            sample: {
              kind: 'chat',
              title: 'Chat with a candidate, 22:10',
              messages: [
                'Hi Amir, how can I help?',
                'Is there news about my interview?',
                'Not yet. The team decides on Friday, and Lena will call you that afternoon.',
              ],
            },
          },
        ],
      },
      {
        name: 'Interviews',
        text: 'First interviews, dates, notes and checks',
        items: [
          {
            name: 'Screening interviews',
            headline: 'Give 3,000 applicants a first interview this week',
            today: 'You hire 200 people for a new site. Your team can call forty a day, in office hours. Those who work a shift don’t pick up, and by the time you reach them they have a job.',
            build: 'an AI interviewer by phone or chat, for people who choose it.',
            steps: [
              'Says that it is AI, and lets the person choose a recruiter instead',
              'Asks everyone the same job questions, at a time that suits them',
              'Writes a summary with quotes. A recruiter listens, reads and decides',
            ],
            sample: {
              kind: 'wave',
              title: 'First interview, 21:15',
              rows: [
                { label: 'Asked', value: '8 job questions', state: 'ok' },
                { label: 'Can start', value: '1 March', state: 'ok' },
                { label: 'Night shifts', value: 'Unsure, please ask', state: 'check' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'In a study of 70,000 applicants for customer service jobs, AI interviews led to 12% more job offers, and people made each decision ([Chicago Booth](https://www.chicagobooth.edu/review/does-ai-beat-humans-recruiting)).',
            },
          },
          {
            name: 'Interview scheduling',
            headline: 'Find a time for five people without twenty emails',
            today: 'Two managers, a panel and a candidate in another time zone. A coordinator sends six suggestions. One manager moves the meeting, and it starts again.',
            build: 'an AI agent that finds the time, books it and repairs it.',
            steps: [
              'Reads the calendars and offers the candidate a choice',
              'Books the room or the call, and sends each person what they need',
              'Finds a new time when someone cancels, and tells everyone',
            ],
            sample: {
              kind: 'rows',
              title: 'Interview, sales manager',
              rows: [
                { label: 'Thursday 10:00', value: 'All 4 confirmed', state: 'ok' },
                { label: 'Panel member ill', value: 'New person suggested', state: 'check' },
                { label: 'Candidate', value: 'Reminder sent', state: 'ok' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Recruiters spend 38% of their time on booking interviews, in a survey of more than 500 US hiring leaders ([GoodTime, via HR Dive](https://www.hrdive.com/news/companies-miss-hiring-goals-ai-goodtime/810590)).',
            },
          },
          {
            name: 'Interview preparation',
            headline: 'Help every candidate walk in well prepared',
            today: 'Your consultant means to call each candidate the evening before. With nine interviews on one day, three get a call and six get a calendar invite.',
            build: 'an AI assistant that prepares each candidate for this client and this job.',
            steps: [
              'Sends the address, the names, the format and what this client usually asks',
              'Offers a practice round by phone, for those who want one',
              'Tells your consultant who has not confirmed, or sounds unsure',
            ],
            sample: {
              kind: 'rows',
              title: 'Interviews tomorrow',
              rows: [
                { label: 'Dana, 09:30', value: 'Practised twice', state: 'ok' },
                { label: 'Tom, 11:00', value: 'Confirmed', state: 'ok' },
                { label: 'Ravi, 14:00', value: 'No reply, call today', state: 'check' },
              ],
            },
          },
          {
            name: 'Interview notes',
            headline: 'Decide on what was said in the interview',
            today: 'Four people interview the same candidate. Two write notes, one writes “good feeling” and one forgets. A week later the loudest opinion wins.',
            build: 'AI that prepares the interview and writes the notes.',
            steps: [
              'Suggests questions for each point in the brief, so that everyone asks something different',
              'Writes the notes, with the candidate’s consent, sorted by point',
              'Shows where there is no evidence yet. It gives no score for voice, face or accent',
            ],
            sample: {
              kind: 'rows',
              title: 'After 3 interviews',
              rows: [
                { label: 'Leading a team', value: '2 good examples', state: 'ok' },
                { label: 'Planning', value: '1 example', state: 'ok' },
                { label: 'Working with suppliers', value: 'Nobody asked', state: 'check' },
              ],
            },
          },
          {
            name: 'Fake candidates',
            headline: 'Notice when the person in the interview isn’t the applicant',
            today: 'The video interview went well. On the first day, someone else turns up, or the new remote colleague asks for the laptop to be sent to another country.',
            build: 'AI that points out what doesn’t add up, so that a person can check.',
            steps: [
              'Compares details across the CV, the documents and the calls',
              'Suggests an extra step for sensitive roles, such as a live ID check',
              'Explains each warning. It never accuses or rejects someone by itself',
            ],
            sample: {
              kind: 'rows',
              title: 'Remote developer',
              rows: [
                { label: 'Same CV text', value: '4 other applicants', state: 'check' },
                { label: 'Phone number', value: 'Matches the ID', state: 'ok' },
                { label: 'Suggested', value: 'Live ID check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a survey of 3,000 job candidates, 6% admitted to interview fraud, such as posing as someone else ([Gartner, via HR Dive, 2025](https://www.hrdive.com/news/fake-job-candidates-ai/757126/)).',
            },
          },
        ],
      },
      {
        name: 'Placement and pay',
        text: 'Shifts, checks, timesheets and fees',
        items: [
          {
            name: 'Temp, shift staffing',
            headline: 'Fill the 6 a.m. shift before bedtime',
            today: 'A warehouse calls at eight in the evening and needs six people tomorrow. A coordinator phones down the list. The twentieth person says yes, and lives an hour and a half away.',
            build: 'an AI agent that matches the shift with people who can and want to do it.',
            steps: [
              'Checks skills, papers, distance, rest hours and what each person prefers',
              'Asks the best matches by message, all at once or in turn',
              'Confirms with both sides, and warns early if someone may not come. Your coordinator sets the rules',
            ],
            sample: {
              kind: 'route',
              title: 'Tomorrow, 6:00, six people',
              step: 3,
              rows: [{ label: 'Confirmed', value: '5 of 6', state: 'ok' }, { label: 'Waiting for a reply', value: '2 people', state: 'check' }],
            },
          },
          {
            name: 'Compliance files',
            headline: 'Have every worker’s file ready for the audit',
            today: 'A client asks for proof that all 60 workers on site are cleared. Permits, background checks and training cards sit in emails, folders and one drawer.',
            build: 'an AI agent that keeps the file of each worker complete.',
            steps: [
              'Reads each document, and records what it proves and when it expires',
              'Asks the worker for a new one weeks before the old one runs out',
              'Stops an offer of a shift when something is missing. A person confirms every check',
            ],
            sample: {
              kind: 'rows',
              title: 'Site audit, 60 workers',
              rows: [
                { label: 'Complete', value: '57', state: 'ok' },
                { label: 'Training card expires', value: '2 in March', state: 'check' },
                { label: 'Permit missing', value: '1, asked today', state: 'check' },
              ],
            },
          },
          {
            name: 'References',
            headline: 'Collect both references while the offer is still fresh',
            today: 'The candidate said yes on Monday. One referee is on holiday, the other gets a form with thirty questions. The start date moves by a week.',
            build: 'an AI agent that asks for references and follows up.',
            steps: [
              'Sends a short form, or offers a call at a time that suits the referee',
              'Follows up politely, and asks the candidate for another name when nobody replies',
              'Compares dates and job titles with the CV. Your consultant reads every reference',
            ],
            sample: {
              kind: 'route',
              title: 'References for Dana',
              step: 2,
              rows: [
                { label: 'First referee', value: 'Received', state: 'ok' },
                { label: 'Second referee', value: 'Call on Wednesday' },
                { label: 'Dates', value: 'Match the CV', state: 'ok' },
              ],
            },
          },
          {
            name: 'Onboarding, permits',
            headline: 'Have papers ready before day one',
            today: 'A nurse can start on Monday. The registration is a photo taken sideways, the permit runs out in two months and one certificate is missing. On Friday someone notices.',
            build: 'AI that collects, reads and watches every document.',
            steps: [
              'Tells the person what to send, and checks it while they are still on the page',
              'Reads permits, licences and certificates, and compares names and dates',
              'Reminds everyone before something runs out. A person confirms the right to work',
            ],
            sample: {
              kind: 'rows',
              title: 'Starting Monday',
              rows: [
                { label: 'Registration', value: 'Valid', state: 'ok' },
                { label: 'Work permit', value: 'Ends in 8 weeks', state: 'check' },
                { label: 'First aid', value: 'Missing, asked today', state: 'check' },
              ],
            },
          },
          {
            name: 'Timesheets',
            headline: 'Pay people right, the first time',
            today: 'Timesheets arrive as photos, spreadsheets and signed paper. On Monday your team types in 900 of them. Forty are wrong, and each one is a person who can’t pay the rent.',
            build: 'AI that reads each timesheet and checks it before payroll.',
            steps: [
              'Reads photos, PDFs and spreadsheets',
              'Compares hours with the shift plan, the contract and the pay rules',
              'Asks the worker or the client about a difference. Payroll approves the result',
            ],
            sample: {
              kind: 'rows',
              title: 'Week 14, 912 timesheets',
              rows: [
                { label: 'Match the plan', value: '871', state: 'ok' },
                { label: 'Night rate missing', value: '26', state: 'check' },
                { label: 'Client to confirm', value: '15', state: 'check' },
              ],
            },
          },
          {
            name: 'Fees and invoices',
            headline: 'Send the right invoice in the week of the work',
            today: 'Each client has its own rates, order numbers and invoice form. One missing number, and the invoice comes back after thirty days. You have already paid the workers.',
            build: 'AI that prepares invoices and checks them against each contract.',
            steps: [
              'Builds the invoice from approved hours, rates or the placement fee',
              'Finds a missing order number, an old rate or a guarantee period before it goes out',
              'Predicts who will pay late, and drafts the reminder. Finance approves',
            ],
            sample: {
              kind: 'rows',
              title: 'Invoices, week 14',
              rows: [
                { label: 'Ready', value: '118 of 126', state: 'ok' },
                { label: 'Order number missing', value: '5', state: 'check' },
                { label: 'Old rate used', value: '3, fixed for approval', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Growth and margin',
        text: 'Rates, terms, referrals and control',
        items: [
          {
            name: 'Margins by client',
            headline: 'See which client earns you too little',
            today: 'Pay rates went up in April. Two clients still pay last year’s rate, and nobody compares them until the accountant asks in autumn.',
            build: 'AI that compares pay, charges and hours for each client every week.',
            steps: [
              'Adds up pay, taxes, insurance and holiday for each booking',
              'Shows where the margin fell under your target, and since when',
              'Drafts the message about a new rate. Your account manager decides whether to send it',
            ],
            sample: {
              kind: 'rows',
              title: 'Margins this week',
              rows: [
                { label: 'Harbour Logistics', value: 'On target', state: 'ok' },
                { label: 'Northside Foods, nights', value: 'Under target since April', state: 'check' },
                { label: 'New rate', value: 'Draft ready' },
              ],
            },
          },
          {
            name: 'Terms of business',
            headline: 'Have the terms signed before the first CV goes out',
            today: 'A client asks for CVs today and will “sign the terms later”. They hire your candidate in week three, and then argue about the fee.',
            build: 'an AI agent that prepares the terms and reminds both sides.',
            steps: [
              'Fills your standard terms with the agreed fee and guarantee period',
              'Points out changes the client made, in plain words',
              'Tells your consultant which clients have CVs but no signature. A person agrees every change',
            ],
            sample: {
              kind: 'route',
              title: 'Terms for Harbour Logistics',
              step: 2,
              rows: [
                { label: 'Sent', value: 'Monday', state: 'ok' },
                { label: 'Changed by the client', value: 'Guarantee, 12 weeks', state: 'check' },
                { label: 'Signature', value: 'Open' },
              ],
            },
          },
          {
            name: 'Temps between bookings',
            headline: 'Find the next booking before this one ends',
            today: 'On Friday, 18 bookings end. By Monday, some of those people work for another agency, and you search for new ones with the same skills.',
            build: 'an AI agent that looks two weeks ahead for each worker.',
            steps: [
              'Lists who becomes free, with skills, papers and how the last booking went',
              'Matches them with open shifts and with clients who booked them before',
              'Asks each person what they want next. Your coordinator confirms the booking',
            ],
            sample: {
              kind: 'rows',
              title: 'Free from Friday',
              rows: [
                { label: 'Next booking found', value: '11 of 18', state: 'ok' },
                { label: 'Asked, no reply yet', value: '5' },
                { label: 'Call today', value: '2', state: 'check' },
              ],
            },
          },
          {
            name: 'Referrals and reviews',
            headline: 'Ask for a review when people are happy with you',
            today: 'Someone starts a job they love and would tell their friends. Nobody asks. Your last review is nine months old.',
            build: 'an AI agent that asks at a good moment and follows up once.',
            steps: [
              'Notices a good moment, such as the end of the first month',
              'Asks for a review, or for a friend who is looking. It never offers money for a good review',
              'Passes an unhappy answer to your consultant the same day',
            ],
            sample: {
              kind: 'chat',
              title: 'Message after four weeks',
              messages: ['Hi Priya, you have been at the clinic for a month. How is it going?', 'Really good, thank you!', 'Glad to hear it. Would you write two lines about us, or do you know a nurse who is looking?'],
            },
          },
          {
            name: 'Salary reports',
            headline: 'Give clients pay figures they can’t look up',
            today: 'A client offers too little and loses three candidates. You know what others pay, but the figures sit in 600 old placements.',
            build: 'AI that turns your own placements into a clear pay report.',
            steps: [
              'Groups pay by job, town and experience, without naming a client or a person',
              'Leaves out groups that are too small to stay private',
              'Writes a page for one client, or a report for your website. Your team checks it first',
            ],
            sample: {
              kind: 'bars',
              title: 'Site managers, £ thousand a year',
              values: [['Leeds', 52], ['Sheffield', 49], ['Manchester', 55]],
              alt: 'Pay of site managers by city, highest in Manchester with 55 thousand pounds',
              rows: [{ label: 'York', value: 'Too few to show', state: 'check' }],
            },
          },
          {
            name: 'All agents on one screen',
            headline: 'See what every agent is doing, and what waits for you',
            today: 'You use one tool for adverts, another for notes and a third for shifts. Nobody can say what AI sent to a client last Tuesday.',
            build: 'one screen for all your agents, with an approval list and a record.',
            steps: [
              'Shows what is running, what is done and what waits for your approval',
              'Keeps a record of each message, the source and who approved it',
              'Lets you pause an agent, or change what it may do alone',
            ],
            sample: {
              kind: 'rows',
              title: 'Your agents today',
              rows: [
                { label: 'Compliance', value: '22 checks done', state: 'ok' },
                { label: 'Job adverts', value: '2 wait for approval', state: 'check' },
                { label: 'Timesheets', value: '148 of 159 read', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Call notes, skills, fairness and quick answers',
        items: [
          {
            name: 'Call notes in the CRM',
            headline: 'Finish the day without an hour of typing',
            today: 'Consultants make thirty calls a day and write up five. What a client said about next quarter stays in one person’s head, and leaves when they do.',
            build: 'AI that turns each call into a note in the right record.',
            steps: [
              'Writes a short note, with the consent that the law asks for',
              'Fills in salary, notice period, place and the next step',
              'Creates the follow-up task. Your consultant corrects or deletes the note',
            ],
            sample: {
              kind: 'wave',
              title: 'Call with a client, 6 min',
              rows: [
                { label: 'Next hire', value: 'Two in April', state: 'ok' },
                { label: 'Task', value: 'Call back on 3 March' },
                { label: 'Budget', value: 'Not said, ask', state: 'check' },
              ],
            },
          },
          {
            name: 'Skills you will need',
            headline: 'Start looking before the job is open',
            today: 'A project is won, and suddenly you need six cloud engineers in four weeks. The signs were there for months, in the sales pipeline and in the notice periods.',
            build: 'AI that compares the skills you have with the work that is coming.',
            steps: [
              'Reads the sales pipeline, project plans, contract ends and notice periods',
              'Shows which skills will be short, in which month',
              'Suggests who could be trained, and starts a list of candidates for the rest',
            ],
            sample: {
              kind: 'bars',
              title: 'Cloud engineers short, by month',
              values: [['Jan', 0], ['Feb', 2], ['Mar', 6], ['Apr', 4]],
              alt: 'Cloud engineers short by month, highest in March at 6',
              rows: [{ label: 'March', value: 'Start searching now', state: 'check' }],
            },
          },
          {
            name: 'Early leavers',
            headline: 'Hear about problems before they quit',
            today: 'The new person says that everything is fine. In week five they leave, because the shift was not what was promised. You start again, and the client asks what went wrong.',
            build: 'AI that asks how it is going, and tells you when to call.',
            steps: [
              'Sends a few short questions in week one, two and four',
              'Notices worries, such as pay, travel or the shift',
              'Tells your recruiter whom to call today and about what. Private answers stay private',
            ],
            sample: {
              kind: 'chat',
              title: 'Message, day 5',
              messages: [
                'Hi Rosa, how was the first week?',
                'Good, but the bus comes after my shift starts',
                'Thanks for telling me. May I ask Lena to talk to the site about 7:00?',
              ],
            },
          },
          {
            name: 'Your own team',
            headline: 'Help a new recruiter fill a first job sooner',
            today: 'New recruiters listen to a colleague for a week and then get a phone. They don’t know what a CNC operator does, or what to say when the candidate has a second offer.',
            build: 'an AI coach built from your best calls and your knowledge.',
            steps: [
              'Explains a job, a tool or a certificate in two sentences',
              'Lets them practise a call with a client or a candidate',
              'Suggests one thing to improve after a real call. Only they and their coach see it',
            ],
            sample: {
              kind: 'chat',
              title: 'Practice call',
              messages: [
                'I have another offer, for $200 more a month.',
                'Can I ask what matters to you besides the pay?',
                'Good question. Now mention the shorter way to work, which they told you about earlier.',
              ],
            },
          },
          {
            name: 'Fair hiring reports',
            headline: 'Know whether your hiring is fair before someone asks',
            today: 'A client or an authority asks how you chose, and whether some groups drop out earlier. The answers are in emails, spreadsheets and people’s heads.',
            build: 'a record of each step, and AI that looks for unfair patterns.',
            steps: [
              'Records what AI suggested, and what a person decided and why',
              'Compares groups at each step, where the law lets you collect the data',
              'Prepares the report an audit asks for. Your legal team reviews it',
            ],
            sample: {
              kind: 'bars',
              title: 'Invited, per 100 applicants',
              values: [['A', 24], ['B', 23], ['C', 14], ['D', 22]],
              alt: 'Four groups. Group C is invited less often than the others.',
              rows: [{ label: 'Group C', value: 'Look at step 2', state: 'check' }],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why jobs stay open, get a reason',
            today: 'Each team counts in its own way. “Filled” means signed in one report and started in another. The meeting is spent on the numbers.',
            build: 'a data platform and an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Brings jobs, candidates, hours and invoices together, with one meaning for each number',
              'Merges the same person or company saved twice',
              'Answers questions, shows where each figure comes from and predicts how many jobs you will fill',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a director',
              messages: [
                'What would you like to know?',
                'Why do driver jobs take longer this year?',
                'Clients take 9 days to reply, up from 4. Three of them cause most of it.',
              ],
            },
          },
        ],
      },
    ],
  },
  software: {
    intro: 'If you don’t have a system yet, or yours is too old to build on, we design and build one for you. If you already have a good one, keep it and we’ll add the AI to it.',
    items: [
      {
        key: 'career',
        name: 'Career site and job board',
        short: 'People find the job and apply',
        outcome: 'Long forms lose good people, often on a phone. A short one lets them apply on the way home.',
        builds: ['Search by place, shift and pay', 'Apply from a phone, also without a CV', 'Job alerts', 'Your name, in many languages'],
        ai: 'Suggests other jobs that fit the same person.',
        tools: 'Next.js · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Jobs near you',
            s: '3 new',
            r: [
              ['act', 'Warehouse lead, nights', '$24/h', ''],
              ['act', 'Forklift driver', '$21/h', ''],
              ['tick', 'Your application', 'Seen today', 'ok'],
            ],
            n: 'Which job fits my shifts?',
          },
        },
      },
      {
        key: 'ats',
        name: 'Hiring system (ATS)',
        short: 'Every job, candidate and step',
        outcome: 'Candidates sit in inboxes and spreadsheets, and two people call the same one. One system shows who is where.',
        builds: [
          'Jobs, candidates, notes and steps',
          'Shared with managers or clients',
          'Messages and calls in one history',
          'Data deleted when the law says so',
        ],
        ai: 'Summarises each candidate for the hiring manager.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Plant planner',
            s: 'Day 9',
            r: [['Applied', '48', 0.9], ['Interview', '6', 0.3], ['Offer', '1', 0.1]],
            f: ['2 waiting', 'Reply', 'wn'],
          },
        },
      },
      {
        key: 'staff',
        name: 'Staffing platform',
        short: 'Shifts, people and hours',
        outcome: 'Coordinators fill shifts by phone, from a list. Here, clients book online and workers choose what suits them.',
        builds: ['Shift booking for clients', 'Offers to workers who fit', 'Working-time rules checked', 'Hours sent to payroll'],
        ai: 'Suggests who is likely to say yes.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'bars',
          data: { t: 'Shifts filled', s: 'This week', v: [['M', 6], ['T', 7], ['W', 7], ['T', 5], ['F', 3]], f: ['Friday', '4 open', 'wn'] },
        },
      },
      {
        key: 'client',
        name: 'Client portal',
        short: 'One place for your clients',
        outcome: 'Clients email to ask who is coming and what it costs. A portal shows candidates, shifts and invoices at any time.',
        builds: ['New job requests', 'Candidates to compare and comment on', 'Approved hours and invoices', 'Reports by site and role'],
        ai: 'Drafts the job brief from a short request.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'plan',
          data: {
            w: 240,
            t: 'Northside Foods, next week',
            r: [['Packing', '111111'], ['Driving', '111100'], ['Cleaning', '111011'], ['Night lead', '110111']],
            f: ['Driving, end of week', '2 open', 'wn'],
          },
        },
      },
      {
        key: 'crm',
        name: 'Agency CRM',
        short: 'Clients, contacts and next calls',
        outcome: 'Knowledge about a client leaves with the account manager. A CRM keeps contacts, jobs and promises together.',
        builds: ['Clients, contacts and contracts', 'Next step for each opportunity', 'Rates and terms', 'Link to jobs and candidates'],
        ai: 'Writes the note after each call.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Northside', s: 'Client', r: [['', 'Open jobs', '4', ''], ['', 'Rates', 'Agreed', 'ok'], ['', 'Call back', 'Today', 'wn']] },
        },
      },
      {
        key: 'onb',
        name: 'Onboarding and papers',
        short: 'From yes to first day',
        outcome: 'New people fill in the same form three times and send photos of papers. Here they do it once, on their phone.',
        builds: ['Documents and e-signature', 'Reminders before a permit runs out', 'Training before day one', 'Handover to payroll'],
        ai: 'Reads documents and spots what is missing.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Starting Monday', s: '3 of 4', r: [['', 'Contract', 'Signed', 'ok'], ['', 'ID', 'Checked', 'ok'], ['', 'Permit', 'Missing', 'wn']] },
        },
      },
      {
        key: 'worker',
        name: 'Worker app',
        short: 'Shifts, hours and pay',
        outcome: 'Temporary staff call to ask where to go and when they get paid. An app shows both.',
        builds: ['Shifts to accept or swap', 'Hours recorded on site', 'Payslips and holidays', 'Chat with the office'],
        ai: 'Answers questions about pay and rules in many languages.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Tomorrow, 6:00',
            t: 'Packing, Northside',
            r: [['users', 'With', '5 others', ''], ['card', 'Pay', 'Friday', 'ok'], ['swap', 'Saturday', 'Open', '']],
            b: 'Accept the shift',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff copy the same person from the job board to the hiring system and then to payroll. We link them.',
        builds: [
          'Links between job boards, hiring and payroll',
          'Calendar, phone and email',
          'Checks that stop a wrong or double record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Job ads', 'win'], ['Hiring', 'users'], ['Calendar', 'act'], ['Payroll', 'card']],
            t: 'New starter',
            r: [['Contract', 'Sent', 'ok'], ['Payroll', 'Added', 'ok'], ['Address', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'A job can change someone’s life. AI can ask, collect and suggest, and it never rejects anyone. A recruiter makes each decision, and can explain it to the person who applied.',
    rows: [
      { work: 'Who is invited', ai: 'Lists what each person shows for each point', team: 'A recruiter decides. AI rejects nobody' },
      { work: 'Who gets the job', ai: 'Collects the interview notes', team: 'The hiring manager decides and says why' },
      { work: 'Signs of fraud', ai: 'Points out details that don’t match', team: 'A person checks and talks to the candidate' },
      { work: 'Pay and invoices', ai: 'Reads hours and finds differences', team: 'Payroll or finance approves' },
      {
        work: 'Interview dates and updates',
        ai: 'Books, reminds and answers questions',
        team: 'No approval needed. Your team can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your recruiters see the results inside the hiring system they already use every working day.',
    items: [
      { name: 'ATS', text: 'Reads jobs, candidates and notes from your applicant tracking system' },
      { name: 'Job boards', text: 'Sends approved adverts out and brings applications in' },
      { name: 'Calendars and email', text: 'Finds free times, books interviews and drafts messages' },
      { name: 'Payroll and accounts', text: 'Reads rates and contracts' },
      { name: 'ID and permit checks', text: 'Asks the services you already use, and keeps the proof' },
      { name: 'Candidate messages', text: 'Answers by chat, text, phone or email, in the candidate’s language' },
    ],
  },
  data: {
    heading: 'How we keep hiring fair and private where you work',
    intro: 'If candidate data has to stay in one country, the AI can run in your own cloud account or on your own servers.',
    laws: [
      {
        region: 'Europe',
        law: 'EU AI Act and GDPR',
        text: 'AI for hiring counts as high risk from December 2027. We build the tests, records and human control it asks for.',
      },
      {
        region: 'United Kingdom',
        law: 'UK GDPR',
        text: 'A person who can change the result has to look at each decision, or the candidate must be told and can ask for a review. We build that step in.',
      },
      {
        region: 'Australia',
        law: 'Privacy Act',
        text: 'Since 10 December 2026, your privacy policy must say when software makes or helps to make decisions about people. We list what each agent does.',
      },
      {
        region: 'United States',
        law: 'New York City and Illinois',
        text: 'New York City asks for a yearly bias audit of some hiring tools. Illinois employers must tell people when AI is used in hiring.',
      },
    ],
  },
  start: {
    intro: 'You see the result with one team and one kind of job before you pay for more. Then we take it to the rest of your business.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'Agency', example: 'Example: finding candidates in your own database' },
      { name: 'Hiring team', example: 'Example: first calls and interview dates for one role' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We take 20 jobs you have filled and check how many of those people were in your database already.',
          'We follow one role and record how long each step takes and where people drop out.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We merge double records and agree with recruiters what makes a good match for each kind of job.',
          'We agree the job questions, the calendar rules and what candidates are told about AI.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI suggests people for those 20 jobs. Recruiters judge the list, and we test it for bias.',
          'AI makes first calls for people who choose it. A recruiter reviews every one, and we compare groups.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, recruiters use it on live jobs, and we add the next kind of job.',
          'Once the results hold and are fair, we add interview booking and the next role.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your hiring product from an idea to real daily use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Our recruitment work includes applicant tracking systems and AI-based hiring tools.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually whether the AI finds the right people and treats them fairly, and prove it on real data. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves your users real time and add it to the product you already sell, whether it is for candidates, recruiters, employers or temporary staff. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'trust',
        need: 'Buyers ask us to prove our AI is fair.',
        answer: 'We build bias tests, reasons for every suggestion, human review and records into the product. Your customers get what their own legal team and an auditor will ask for.',
        link: { label: 'Make your AI explainable', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand hiring.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a large employer. Its systems are a maze.',
        answer: 'We act as your forward-deployed engineers. We connect your product to the customer’s hiring, calendar and payroll systems and support the launch, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who makes sure people still decide who gets hired.',
    points: [
      {
        title: 'We know hiring software',
        text: 'Our team has built applicant tracking systems and AI-based hiring tools, so we know how recruiters really work.',
      },
      {
        title: 'We build the AI and the software',
        text: 'One company for the career site, the worker app, the data behind them and the AI inside them.',
      },
      {
        title: 'Fair by design',
        text: 'Bias tests, a human decision and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One step in hiring costs your team hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a hiring product',
    ],
    notFit: 'You want AI to reject people without a recruiter',
    questions: [
      {
        q: 'Is it legal to use AI in hiring?',
        a: 'Yes, with duties that differ by place. New York City asks for a yearly bias audit of some tools, Illinois asks employers to tell people, and the EU treats hiring AI as high risk from December 2027. We build in the tests, notices and records, and your legal adviser confirms which rules apply to you.',
        link: { label: 'See how we protect candidates', hash: 'data' },
      },
      {
        q: 'How do you know the AI isn’t biased?',
        a: 'We don’t assume it. We test with your own past data and with pairs of CVs that differ only in the name or age, and we compare groups at each step. AI lists evidence and never rejects anyone. We repeat the tests after each change, and you see the results.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'Will good candidates refuse to talk to an AI?',
        a: 'Some will. In a 2026 survey, 38% of US candidates had left a hiring process because of an AI interview. So we tell people that it is AI, offer a recruiter instead, and use it only for first questions. For senior roles, we suggest that people do the talking from the start.',
        link: { label: 'Read the survey', href: 'https://www.greenhouse.com/blog/2026-candidate-ai-interview-report' },
      },
      {
        q: 'Candidates use AI to write CVs. Does reading them help?',
        a: 'Less than before. A perfect CV says little, so we use it only to find questions. The system looks for concrete examples, asks the person about them and brings a short work sample or a call forward. That is fairer to people who write badly and work well.',
      },
      {
        q: 'Our hiring system has AI already. Why build something?',
        a: 'If it does the job, use it, and we’ll tell you. Building makes sense when your process is special, when the work crosses several systems, such as hiring, shifts and payroll, or when you want to keep the matching knowledge for yourselves.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'Our database is old and full of doubles. Is it any use?',
        a: 'Usually, yes. We start by merging double records and marking what is out of date. Then AI can ask people to confirm their details. We measure first how many of your last hires were already in there, so you know what it is worth.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'Will this replace our recruiters?',
        a: 'We build it to take over the calendar, the typing and the searching. Whether you use that time to fill more jobs or to run a smaller team is your decision, and it’s better to tell your team early. What stays with people is trust, judgement and the difficult call.',
      },
      {
        q: 'How long may we keep candidate data?',
        a: 'Only as long as you need it and have told the candidate. The period depends on the country. The system records consent, asks again when it runs out, and deletes the data on time, also in the AI’s search index.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how many countries and languages you hire in, and how tidy the data is. You pay a fixed fee for an agreed scope, or time and materials. Recruitment agencies can also pay a fixed monthly fee, from £300 for one agent.',
        link: { label: 'See the monthly fee for agencies', route: 'guide-ai-for-recruitment-agencies' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are an HR tech startup. Do you build it, or join us?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as employers or staffing groups, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'Which hiring systems should our product connect to first?',
        a: 'The ones your first ten customers use. Each system has its own rules and approval process, and some take months. We often start with a simple export or a service that covers many systems at once, and build direct connections where customers need them.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us which jobs stay open too long.',
    text: 'Pick one job that takes too long, such as reading applications, booking interviews or checking timesheets. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Agencies, staffing and hiring teams',
    top: ['CV screening', 'Interview scheduling', 'Temp, shift staffing'],
    same: {
      calls: 'Answers for every candidate',
      docs: 'Onboarding, permits',
      early: 'Early leavers',
      plan: 'Temp, shift staffing',
      data: 'Answers from data',
    },
  },
};
