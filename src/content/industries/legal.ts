/* Legal: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const legal: IndustryContent = {
  meta: {
    title: 'AI and software for legal teams · Rokkun',
    description: 'Private AI and software for law firms and in-house legal teams. Everyday problems explained by department: what happens today and what we can build for you.',
  },
  name: 'Legal',
  hero: {
    line1: 'More time to advise.',
    line2: 'Less time to search.',
    lead: 'We build private AI and software for law firms and legal teams, with a source for every answer.',
  },
  problem: {
    heading: 'Clients pay for your judgement, but searching takes the day.',
    cards: [
      {
        title: 'Lawyers',
        text: 'They read long documents to find the few lines that matter.',
        help: 'AI marks the unusual points and links each one to its page. The lawyer decides.',
      },
      {
        title: 'Legal assistants',
        text: 'They file letters, count deadlines and fill in the same names again.',
        help: 'AI files the letter and suggests the date. A person confirms it.',
      },
      {
        title: 'In-house legal',
        text: 'They answer the same questions from sales and purchasing every week.',
        help: 'AI answers from your approved rules and passes on the unusual ones.',
      },
      {
        title: 'Finance, partners',
        text: 'They send bills late because hours are written down late.',
        help: 'AI drafts the time sheet and checks each bill against the client’s rules.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that legal teams get work done.',
    groups: [
      {
        name: 'Clients',
        text: 'Intake, updates and quick answers',
        items: [
          {
            name: 'Client intake',
            headline: 'Answer people who need help today',
            today: 'Someone has been dismissed and calls three law firms at lunch. Two go to voicemail. The third one picks up, and that is the firm they hire.',
            build: 'an AI agent that answers, listens and books the first meeting.',
            steps: [
              'Answers by phone, chat and email, says that it is AI and doesn’t give legal advice',
              'Asks what happened, when, and who else is involved',
              'Books the right lawyer, with a short summary. Urgent deadlines go to a person at once',
            ],
            sample: {
              kind: 'chat',
              title: 'Phone call, 12:40',
              messages: [
                'I’m the firm’s AI assistant. What happened?',
                'I was dismissed yesterday',
                'I’m sorry. Deadlines can be short, so I’ve found a time today. Is 15:30 possible?',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'When testers contacted 500 US law firms in 2024, 40% answered the phone and 33% replied to an email ([Clio Legal Trends Report](https://www.clio.com/blog/highlights-from-2024-legal-trends-report/)).',
            },
          },
          {
            name: 'Client updates',
            headline: 'Answer “any news on my case?” before the client asks',
            today: 'A client hears nothing for five weeks and calls. The assistant looks through emails, asks the lawyer and calls back the next day. The work was going well, but the client felt forgotten.',
            build: 'AI that drafts a short update from what happened on the matter.',
            steps: [
              'Collects new filings, letters and dates from the file',
              'Drafts the update in plain words, with the next step and the costs so far',
              'Reminds the lawyer when a client has heard nothing for a while. The lawyer edits and sends it',
            ],
            sample: {
              kind: 'rows',
              title: 'Updates, this week',
              rows: [
                { label: 'Hearing date set', value: 'Draft ready', state: 'ok' },
                { label: 'Garden Foods', value: 'No news for 5 weeks', state: 'check' },
                { label: 'Costs against estimate', value: '62% used' },
              ],
            },
          },
          {
            name: 'NDAs, quick questions',
            headline: 'Let sales get a safe answer without waiting for legal',
            today: '“Can I send this NDA?” “What do we say about liability?” The legal team answers the same twenty questions each week, and the hard one waits behind them.',
            build: 'an AI assistant that answers from rules your legal team has approved.',
            steps: [
              'Answers in chat, with a link to the rule or template',
              'Prepares standard documents, such as an NDA, within your limits',
              'Passes anything unusual to a lawyer, with the facts already collected',
            ],
            sample: {
              kind: 'chat',
              title: 'Chat with a salesperson',
              messages: [
                'How can I help?',
                'The customer wants 90 days to pay. Is that OK?',
                'Up to 60 days is fine. For 90 you need finance and legal. Shall I ask them?',
              ],
            },
          },
          {
            name: 'Proposals and pitches',
            headline: 'Write each pitch around the client',
            today: 'A company asks three firms for a proposal by Friday. Someone copies the last one, looks for similar cases and asks six partners for their CVs. It is finished at midnight and sounds like every other one.',
            build: 'AI that drafts the proposal from your own past work.',
            steps: [
              'Finds similar matters, the right people and approved descriptions',
              'Drafts the answer to each question in the request',
              'Leaves out anything a client hasn’t agreed to share. The partner edits and signs',
            ],
            sample: {
              kind: 'rows',
              title: 'Request from a shipping company',
              rows: [
                { label: 'Similar matters', value: '7 found', state: 'ok' },
                { label: 'Naming the client', value: '2 not allowed', state: 'check' },
                { label: 'Fee estimate', value: 'From 12 past cases' },
              ],
            },
          },
        ],
      },
      {
        name: 'Contracts',
        text: 'Review, drafts, duties and data rooms',
        items: [
          {
            name: 'Contract review',
            headline: 'Find the risky clause in a minute',
            today: 'A 40-page supplier contract arrives in the evening, on the other side’s paper. A lawyer reads it line by line and compares it, from memory, with what you normally accept.',
            build: 'AI that compares each contract with your own rules.',
            steps: [
              'Reads the contract and marks what differs from your standard, and what is missing',
              'Suggests your approved wording, as redlines in Word',
              'Sorts the points by risk. Your lawyer accepts, changes or rejects each one',
            ],
            sample: {
              kind: 'drawing',
              title: 'Supplier contract, page 14',
              rows: [{ label: 'Liability', value: 'No limit', state: 'check' }, { label: 'Your standard', value: 'Twice the yearly fee' }],
              drawing: 'contract-review',
              from: 3,
            },
            fact: {
              label: 'A published result',
              text: 'In a trial with 127 US law students, a tool that cites its sources made them 38% to 115% more productive, depending on the task ([LawSites, 2025](https://lawnext.com/2025/03/another-new-study-of-legal-ai-shows-some-models-can-significantly-improve-work-quality-and-efficiency.html)).',
            },
          },
          {
            name: 'First drafts',
            headline: 'Start every draft from your best contract',
            today: 'A lawyer opens the last similar contract, saves it under a new name and changes the details. The old client’s name survives on page nine.',
            build: 'AI that drafts from your approved templates and clauses.',
            steps: [
              'Asks a few questions, then builds the draft from wording you have approved',
              'Fills in names, dates and amounts once, everywhere',
              'Marks where the facts are missing or the case is unusual, for the lawyer to write',
            ],
            sample: {
              kind: 'rows',
              title: 'Service agreement, first draft',
              rows: [
                { label: 'From your template', value: '31 clauses', state: 'ok' },
                { label: 'Data transfer to India', value: 'Choose option', state: 'check' },
                { label: 'Old names left', value: 'None', state: 'ok' },
              ],
            },
          },
          {
            name: 'Renewals and duties',
            headline: 'Know what you promised before it is due',
            today: 'The contract is signed, saved in a folder and forgotten. Then it renews for three years because nobody gave notice, or the discount you agreed is never claimed.',
            build: 'AI that reads your signed contracts and keeps track of what they say.',
            steps: [
              'Finds renewal dates, prices, discounts and duties in every contract',
              'Reminds the owner in time to act',
              'Compares invoices and deliveries with what was agreed. Your team follows up',
            ],
            sample: {
              kind: 'rows',
              title: 'Contracts, next 90 days',
              rows: [
                { label: 'Renews by itself', value: '6, notice possible', state: 'check' },
                { label: 'Discount not claimed', value: '$12,400', state: 'check' },
                { label: 'Insurance papers', value: 'Up to date', state: 'ok' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'The average business loses almost 9% of the value of its contracts each year because they are poorly managed ([World Commerce & Contracting, 2025](https://info.worldcc.com/contract-management-aug-2025)).',
            },
          },
          {
            name: 'Due diligence',
            headline: 'Read every contract in the data room',
            today: 'The client buys a company in four weeks. There are 3,000 contracts, so the team reads the biggest hundred. The clause that ends the licence after a sale is in number 412.',
            build: 'AI that reads all of them and finds the clauses you ask about.',
            steps: [
              'Pulls out the points on your checklist, with the page behind each one',
              'Groups similar contracts, so an odd one stands out',
              'Drafts the tables for the report. Your team reads the findings and writes the advice',
            ],
            sample: {
              kind: 'rows',
              title: '3,000 contracts',
              rows: [
                { label: 'Read', value: 'All', state: 'ok' },
                { label: 'End if the owner changes', value: '14 contracts', state: 'check' },
                { label: 'Not signed', value: '9 contracts', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Cases and research',
        text: 'Evidence, sources and hearings',
        items: [
          {
            name: 'Research with sources',
            headline: 'Get an answer you can open, read and check',
            today: 'A partner needs to know by five if a clause has held up in court. The database gives 300 results. A public chatbot gives one answer with a case that doesn’t exist.',
            build: 'a research assistant that answers only from sources you trust.',
            steps: [
              'Searches the law, the cases and the databases you have a licence for',
              'Answers with a link to each paragraph, and opens it next to the text',
              'Checks that each citation exists and is still good law, and says when it found nothing',
            ],
            sample: {
              kind: 'rows',
              title: 'Is this clause enforceable?',
              rows: [
                { label: 'Cases that support it', value: '4, all opened', state: 'ok' },
                { label: 'Case against it', value: '1, more recent', state: 'check' },
                { label: 'Source not found', value: 'None', state: 'ok' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In Stanford’s tests, two leading legal research tools gave wrong answers more than 17% and 34% of the time, so checking matters ([Stanford HAI, 2024](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries)).',
            },
          },
          {
            name: 'E-discovery',
            headline: 'Find the six emails that decide the case',
            today: 'The other side sends 200,000 files. A team reads for weeks, gets tired and marks the same email in two different ways. The one that matters says “let’s talk about this on the phone”.',
            build: 'AI that does the first-pass review and shows the documents that matter first.',
            steps: [
              'Learns from the documents your lawyers mark, and ranks the rest',
              'Finds people, topics and gaps, such as a week with no emails',
              'Flags documents that may be privileged. A lawyer decides what is handed over',
            ],
            sample: {
              kind: 'grid',
              title: '200,000 files, by importance',
              count: 40,
              marked: [0, 1, 2, 3, 4, 5],
              alt: 'Forty blocks of files, six marked important',
              rows: [
                { label: 'Read these first', value: '1,140 files', state: 'check' },
                { label: 'May be privileged', value: '212, lawyer to check', state: 'check' },
              ],
            },
          },
          {
            name: 'The timeline of a case',
            headline: 'See the whole story on one page',
            today: 'A case lives in emails, contracts, letters and witness statements. A junior lawyer builds the timeline in a table for a week. Then forty new documents arrive.',
            build: 'AI that builds the timeline and updates it with every new document.',
            steps: [
              'Finds dates, people and events, with a link to the page behind each one',
              'Shows where two documents or two witnesses disagree',
              'Drafts questions for the hearing. Your lawyer chooses what to use',
            ],
            sample: {
              kind: 'rows',
              title: 'Timeline, March 2025',
              rows: [
                { label: '3 March', value: 'Delivery promised', state: 'ok' },
                { label: '9 March', value: 'Email says “on its way”', state: 'ok' },
                { label: '9 March', value: 'Witness says it was cancelled', state: 'check' },
              ],
            },
          },
          {
            name: 'Precedents, know-how',
            headline: 'Ask the whole firm’s memory one question',
            today: '“Didn’t someone do this for a hospital in 2021?” An email goes to everyone. Two people answer, one has left, and the file is called “final_v7_new”.',
            build: 'AI search across your own files that respects who may see what.',
            steps: [
              'Finds memos, contracts and advice by meaning, not only by words',
              'Shows the best three, who wrote them and how the matter ended',
              'Keeps ethical walls: nobody sees a matter that is closed to them',
            ],
            more: { label: 'Read the guide to an AI knowledge base', route: 'guide-ai-knowledge-base-for-company-documents' },
            sample: {
              kind: 'chat',
              title: 'Search',
              messages: [
                'What are you looking for?',
                'Data sharing between two hospitals',
                'Three matters fit. The closest is a 2021 memo by Anna Weiss. One more exists, but it is closed to you.',
              ],
            },
          },
          {
            name: 'Hearing practice',
            headline: 'Hear the hard questions before the judge asks them',
            today: 'You prepare your argument alone, or a tired colleague plays the other side for half an hour. At the hearing, the judge asks about a date that nobody checked.',
            build: 'an AI opponent that has read the whole file and argues the other side.',
            steps: [
              'Finds the weak points in your argument, with the page each one comes from',
              'Asks questions out loud, as opposing counsel or as the judge',
              'Lists the answers that need more work. The file stays inside your firm',
            ],
            sample: {
              kind: 'chat',
              title: 'Practice, round 2',
              messages: ['Your client signed on 3 March. Why was the notice sent in June?', 'The delay was agreed by email.', 'Which email? Exhibit 14 mentions a call only.'],
            },
          },
        ],
      },
      {
        name: 'Deadlines and risk',
        text: 'Dates, conflicts and new laws',
        items: [
          {
            name: 'Court deadlines',
            headline: 'Never miss a deadline in an email',
            today: 'A court letter arrives as a scan. An assistant reads it, counts the days and types the date into two calendars. On a busy Friday it stays in the inbox.',
            build: 'AI that reads incoming letters and prepares the next step.',
            steps: [
              'Reads letters and court messages, and files them to the right case',
              'Suggests the deadline, with the rule and the count behind it',
              'Asks a person to confirm every date before it goes into the calendar, and chases if nobody does',
            ],
            sample: {
              kind: 'rows',
              title: 'Letter from court, today',
              rows: [
                { label: 'Filed to', value: 'Rossi v Harbour', state: 'ok' },
                { label: 'Reply due', value: '21 days, please confirm', state: 'check' },
                { label: 'Reminder', value: 'After confirmation' },
              ],
            },
          },
          {
            name: 'Conflicts and KYC',
            headline: 'Open the new file on the same day',
            today: 'Before you can start, someone searches old clients for a conflict and asks for ID and ownership papers. The name is spelled two ways, and the client has already asked why nothing is happening.',
            build: 'AI that searches for conflicts and prepares the KYC file.',
            steps: [
              'Finds similar names, company groups and people on the other side of past cases',
              'Reads ID and company papers, and lists what is missing',
              'Explains each possible conflict. Your risk team decides',
            ],
            sample: {
              kind: 'rows',
              title: 'New client, Harbour Foods',
              rows: [
                { label: 'ID and owners', value: 'Checked', state: 'ok' },
                { label: 'Same group as past opponent', value: 'Partner to review', state: 'check' },
                { label: 'Engagement letter', value: 'Draft ready', state: 'ok' },
              ],
            },
          },
          {
            name: 'Changes in the law',
            headline: 'Know which clients a new law affects',
            today: 'A new rule is published. A lawyer reads it, writes a summary and sends it to everyone on the list. Most clients don’t need it, and the five who do can’t see why.',
            build: 'AI that follows new rules and matches them with your clients or policies.',
            steps: [
              'Reads new laws, guidance and judgments in the fields you choose',
              'Shows which clients, contracts or policies may be affected, and why',
              'Drafts a short note for each of them. A lawyer checks and sends it',
            ],
            sample: {
              kind: 'rows',
              title: 'New rule on product data',
              rows: [
                { label: 'Clients affected', value: '5 of 140' },
                { label: 'Why', value: 'They sell connected devices', state: 'ok' },
                { label: 'Client notes', value: '5 drafts, not sent', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Running the firm',
        text: 'Time, bills, people and quick answers',
        items: [
          {
            name: 'Time recording',
            headline: 'Record the hours you worked, not the ones you remember',
            today: 'On Friday evening, a lawyer tries to remember Tuesday. A long call and three short emails are forgotten. The entry says “work on file”, and the client questions it.',
            build: 'AI that drafts the time sheet from the day’s work.',
            steps: [
              'Suggests entries from the calendar, documents, calls and emails you connect',
              'Writes a clear description that follows the client’s rules',
              'Stays private to the lawyer until they correct and submit it',
            ],
            sample: {
              kind: 'rows',
              title: 'Tuesday, your draft',
              rows: [
                { label: 'Call with client', value: '0.7 h', state: 'ok' },
                { label: 'Review of lease', value: '2.4 h', state: 'ok' },
                { label: 'Gap, 14:00 to 15:00', value: 'What was this?', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Lawyers record just under three billable hours a day on average ([Clio Legal Trends Report, 2024](https://www.clio.com/blog/highlights-from-2024-legal-trends-report/)).',
            },
          },
          {
            name: 'Billing guidelines',
            headline: 'Send a bill the client can pay the first time',
            today: 'Each large client has forty pages of billing rules. The bill goes out, comes back for two wrong lines and is paid sixty days later.',
            build: 'AI that checks each bill against the client’s own rules.',
            steps: [
              'Finds entries that break a rule, such as two people in one call',
              'Suggests clearer wording, and compares the total with the estimate',
              'For legal teams, checks the bills you receive in the same way. A person approves',
            ],
            sample: {
              kind: 'rows',
              title: 'Bill 2204, before sending',
              rows: [
                { label: 'Entries checked', value: '186', state: 'ok' },
                { label: 'Against client rules', value: '3 lines', state: 'check' },
                { label: 'Compared with estimate', value: '4% above', state: 'check' },
              ],
            },
          },
          {
            name: 'Who has time for this?',
            headline: 'Give the case to the person with the right experience',
            today: 'A partner needs help on Friday and asks the person in the next room. Someone two floors down has the experience and an empty week. The same three people are always overloaded.',
            build: 'AI that matches people, skills and workload.',
            steps: [
              'Shows who has time, relevant experience and no conflict',
              'Points out people who have been overloaded for weeks',
              'Suggests who could learn from this case. The team leader decides',
            ],
            sample: {
              kind: 'rows',
              title: 'Help needed, two weeks',
              rows: [
                { label: 'Anna, 60% free', value: 'Did 3 similar cases', state: 'ok' },
                { label: 'Omar, 40% free', value: 'Wants to learn this', state: 'ok' },
                { label: 'Lena', value: 'Over 50 hours for 4 weeks', state: 'check' },
              ],
            },
          },
          {
            name: 'Training new lawyers',
            headline: 'Let a junior practise before it counts',
            today: 'Juniors used to learn by reading a thousand contracts. If AI reads them now, juniors need another way to learn what a good one looks like, and partners have little time to explain.',
            build: 'an AI coach built from your own examples and comments.',
            steps: [
              'Gives exercises from your past work, with client details removed',
              'Compares the junior’s review with what your partners marked, and explains the difference',
              'Lets them practise a client call or a negotiation. A supervisor sees the progress',
            ],
            sample: {
              kind: 'rows',
              title: 'Exercise: review this lease',
              rows: [
                { label: 'Risks found', value: '6 of 8', state: 'ok' },
                { label: 'Missed', value: 'Repair duty, clause 11', state: 'check' },
                { label: 'Next exercise', value: 'Negotiate clause 11' },
              ],
            },
          },
          {
            name: 'Private AI for the firm',
            headline: 'Let lawyers use AI on files that may not leave the firm',
            today: 'Your lawyers would like to ask AI about a matter, but the client’s contract forbids sending files to an outside service. Some do it anyway.',
            build: 'a private assistant on Rokkun ONICX™ that runs on servers you control.',
            steps: [
              'Reads the document system where it is, and respects the walls between matters',
              'Answers with a link to the clause or the page',
              'Records each question and each refusal, so you can show a client what happened',
            ],
            sample: {
              kind: 'rows',
              title: 'Questions today',
              rows: [
                { label: 'Partner, own matter', value: 'Answered', state: 'ok' },
                { label: 'Trainee, closed matter', value: 'Refused', state: 'check' },
                { label: 'Sent outside the firm', value: 'Nothing', state: 'ok' },
              ],
            },
            more: { label: 'How private AI works', route: 'private-and-sovereign-ai' },
          },
          {
            name: 'Answers from data',
            headline: 'Ask which work makes money',
            today: 'Finance knows the bills, partners know the clients and nobody knows why fixed-fee work loses money. The report arrives in the middle of the next month.',
            build: 'a data platform and an AI analyst that any partner can ask, in plain words.',
            steps: [
              'Brings time, bills, matters and clients together, and matches names that differ',
              'Answers questions, shows where each number comes from',
              'Shows each person only what they may see. Your partners decide',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a managing partner',
              messages: [
                'What would you like to know?',
                'Why do fixed-fee leases lose money?',
                'Changes after the second draft. They took 41% of the hours in 9 of 12 matters.',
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
        key: 'portal',
        name: 'Client portal',
        short: 'Documents, status and questions',
        outcome: 'Clients email to ask “any news?” and send secrets as attachments. A portal shows them where things stand, safely.',
        builds: ['Matters, next steps and dates', 'Safe sharing and signing of documents', 'Bills and payment', 'Your name and design'],
        ai: 'Explains the status in plain words, once a lawyer approves it.',
        tools: 'Next.js · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Purchase of Mill Road',
            s: 'Your portal',
            r: [['doc', 'Contract, version 3', 'To sign', 'wn'], ['tick', 'Land register', 'Checked', 'ok'], ['act', 'Completion', '12 June', '']],
            n: 'What happens after I sign?',
          },
        },
      },
      {
        key: 'matter',
        name: 'Matter management',
        short: 'Every case, task and date',
        outcome: 'Tasks are in emails, dates in two calendars and notes on paper. One system shows each case and who does what next.',
        builds: [
          'Cases, parties, tasks and deadlines',
          'Steps that repeat for each kind of case',
          'Emails filed to the right matter',
          'Access by case, with ethical walls',
        ],
        ai: 'Suggests deadlines, for a person to confirm.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            t: 'Rossi v Harbour',
            s: 'Open',
            r: [['', 'Reply due', '21 days', 'wn'], ['', 'Witness list', 'Done', 'ok'], ['', 'Hearing', '4 Sept', '']],
          },
        },
      },
      {
        key: 'clm',
        name: 'Contracts (CLM)',
        short: 'Request to renewal',
        outcome: 'Signed contracts sit in folders and renew by themselves. Here you can find each one, its dates and its owner.',
        builds: ['Requests, drafts and approvals', 'Templates and approved clauses', 'E-signature', 'Reminders before a date'],
        ai: 'Reads old contracts and fills in the dates.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Contracts',
            s: 'This month',
            r: [['Signed', '64', 0.82], ['In review', '19', 0.32], ['Late', '3', 0.08, 1]],
            f: ['3 late', 'Remind', 'wn'],
          },
        },
      },
      {
        key: 'search',
        name: 'Knowledge search',
        short: 'The firm’s memory, in one box',
        outcome: 'Good work is hard to find once the case is closed. One search covers files, emails and know-how, and respects access rights.',
        builds: [
          'Search across document and email systems',
          'Answers with links to the source',
          'Access rights copied from your systems',
          'Best examples chosen by your lawyers',
        ],
        ai: 'Finds work by meaning, even when the words differ.',
        tools: 'Python · React · Elasticsearch',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Data sharing, hospitals',
            s: '3 results',
            r: [['doc', 'Memo, Anna Weiss', '2021', ''], ['doc', 'Agreement, signed', '2023', 'ok'], ['lock', 'One matter', 'Closed to you', 'wn']],
            n: 'Answer with 3 sources',
          },
        },
      },
      {
        key: 'intake',
        name: 'Client intake',
        short: 'First call to open file',
        outcome: 'New clients repeat their story to three people. Online intake collects it once and starts the checks.',
        builds: ['Forms that change with the kind of case', 'Conflict and ID checks', 'Engagement letters to sign', 'Booking of the first meeting'],
        ai: 'Sums up the case for the lawyer.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'New client', s: '6 min', r: [['', 'ID', 'Checked', 'ok'], ['', 'Conflict', 'None', 'ok'], ['', 'Letter', 'To sign', '']] },
        },
      },
      {
        key: 'bill',
        name: 'Time and billing',
        short: 'From a day’s work to a paid bill',
        outcome: 'Hours are written down late and bills go out later. Here entries, client rules and bills are in one place.',
        builds: ['Time from desk or phone', 'Fixed fees, hourly and success fees', 'Client billing rules', 'Bills, payments and reminders'],
        ai: 'Drafts each lawyer’s time sheet.',
        tools: 'React · Java · PostgreSQL',
        sample: { draw: 'bars', data: { t: 'Hours', s: 'This week', v: [['M', 5], ['T', 6], ['W', 3], ['T', 6], ['F', 4]], f: ['Wednesday', 'Gap', 'wn'] } },
      },
      {
        key: 'app',
        name: 'Legal help app',
        short: 'Everyday legal steps, guided',
        outcome: 'Many people need one letter or a clear next step. An app can guide them, and pass the rest to you.',
        builds: [
          'Step-by-step guides in plain words',
          'Letters and forms filled in from answers',
          'Payment and booking',
          'A lawyer’s review when it is needed',
        ],
        ai: 'Asks the next question and spots cases that need a lawyer.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Your rent went up',
            t: 'Is it allowed?',
            r: [['doc', 'Your lease', 'Read', 'ok'], ['act', 'Increase', '14%', 'wn'], ['mail', 'Reply letter', 'Draft', '']],
            b: 'Ask a lawyer to check',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'A new matter is typed into the document, billing and calendar systems. We link them, so it is entered once.',
        builds: [
          'Links between documents, email and billing',
          'Court and register connections, where offered',
          'Checks that stop a wrong or double record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Files', 'doc'], ['Email', 'mail'], ['Billing', 'card'], ['Clients', 'users']],
            t: 'New matter',
            r: [['Folder', 'Created', 'ok'], ['Billing', 'Opened', 'ok'], ['Name', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'You sign the advice, so you must be able to check it. AI shows you where each answer comes from, and a lawyer approves everything before it is allowed to leave the building.',
    rows: [
      { work: 'Legal advice', ai: 'Finds sources and prepares a draft', team: 'A lawyer checks the sources, writes the opinion and signs' },
      { work: 'Contract changes', ai: 'Marks differences, suggests wording', team: 'The lawyer accepts, changes or rejects it' },
      { work: 'Documents for the other side', ai: 'Ranks them and flags what may be privileged', team: 'A lawyer decides what is handed over' },
      { work: 'Deadlines', ai: 'Suggests a date and shows the count', team: 'A person confirms every date' },
      {
        work: 'Filing and meeting requests',
        ai: 'Files letters and books first meetings',
        team: 'No approval needed. Your team can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your lawyers stay in Word, in Outlook and in the document system that they already know.',
    items: [
      { name: 'Document system (DMS)', text: 'Reads contracts, memos and letters, with the access rights you have set' },
      { name: 'Word and Outlook', text: 'Puts drafts and tracked changes where your lawyers already work' },
      { name: 'Matters and calendar', text: 'Reads cases, tasks and dates' },
      { name: 'Legal databases', text: 'Searches the laws and cases you have a licence for, where the provider allows it' },
      { name: 'Time and billing', text: 'Reads hours and client rules' },
      { name: 'Client messages', text: 'Sends updates by portal or email after a lawyer approves them' },
    ],
  },
  data: {
    heading: 'How we keep client matters confidential',
    intro: 'If client documents can’t leave your firm or your country, the AI can run in your own cloud account or on your own servers.',
    laws: [
      {
        region: 'Everywhere',
        law: 'Professional secrecy',
        text: 'Client files are never used to train someone else’s AI. Each matter stays closed to people who may not see it.',
      },
      {
        region: 'United States',
        law: 'ABA Formal Opinion 512',
        text: 'Lawyers must protect client secrets and check what AI writes. We show the source of each answer, so they can.',
      },
      { region: 'UK and Europe', law: 'GDPR', text: 'We sign a data processing agreement and use only the personal details each task needs.' },
      { region: 'India', law: 'DPDP Act', text: 'We limit who can open personal data, and record what it is used for.' },
    ],
  },
  start: {
    intro: 'You see the result in one team and one kind of document before you pay for more. Then we take it to the rest of the firm.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'Law firm', example: 'Example: first review of supplier contracts' },
      { name: 'Legal team', example: 'Example: questions from colleagues about contracts' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We take 30 contracts you have already reviewed and record how long each took and what was found.',
          'We collect a month of questions from colleagues and record how long each one waited.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We write down your rules with your lawyers: what you accept, what you don’t and your wording.',
          'We agree the answers and limits with your legal team, topic by topic.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI reviews the same 30 contracts, and we compare. Then it works beside your team on new ones.',
          'AI drafts each answer and a lawyer checks it. We track the corrections.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, we add the next kind of contract, then the next team.',
          'Once your team trusts the answers, simple questions are answered at once and we add NDAs.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your legal product from an idea to real daily use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'We have worked on client management software (CRM) in the legal sector, and Bay Area founders trust us, from bootstrapped builders to Series D.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually whether the AI gets the law right, and test it with real documents and a lawyer. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves your users real time and add it to the product you already sell, whether it is for law firms, companies, courts or people who need help. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'trust',
        need: 'One invented case, and nobody trusts us again.',
        answer: 'We build answers that come only from checked sources, tests written with lawyers, and an alarm when a new version gets worse. When the AI doesn’t know, it says so.',
        link: { label: 'Make your AI reliable', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'Our roadmap is growing faster than our team.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'A large firm said yes. Now its IT team has questions.',
        answer: 'We act as your forward-deployed engineers. We connect your product to the firm’s document system, copy its access rights and answer the security review, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who can show you the source behind each answer.',
    points: [
      {
        title: 'We start with your lawyers',
        text: 'We sit with the people who review, draft and file, so the system fits how your team really works.',
      },
      { title: 'We build the AI and the software', text: 'One company for the portal, the search, the data behind them and the AI inside them.' },
      {
        title: 'Built for secrets',
        text: 'Access rights, ethical walls and a source for each answer are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One kind of document or question takes hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a legal product',
    ],
    notFit: 'You want AI to give legal advice with no lawyer checking it',
    questions: [
      {
        q: 'How do you stop the AI from inventing cases?',
        a: 'It answers from a fixed set of sources, and each statement links to the paragraph behind it. A separate check confirms that every case exists. If nothing fits, it says so. This lowers the risk a lot, and it doesn’t remove it, so a lawyer opens the sources before anything goes to a court or a client.',
        link: { label: 'See what AI does and what lawyers decide', hash: 'decides' },
      },
      {
        q: 'Does client confidentiality allow us to use AI?',
        a: 'Usually, if the system is built for it. Your files stay in your own cloud account or on your servers, the AI provider may not train on them, and access follows your existing rights. In the US, the bar association’s guidance also asks lawyers to get the client’s informed consent before secrets go into some tools. We document how the system works, so that you can explain it.',
        link: { label: 'Read about private AI', route: 'private-and-sovereign-ai' },
      },
      {
        q: 'Why not simply buy one of the legal AI tools?',
        a: 'Often you should, and we’ll tell you. They are good at general research and review. Building makes sense when the work depends on your own rules and past files, when it crosses several systems, or when clients don’t allow their data in a shared tool. You can also do both.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'If AI makes us faster, don’t we lose billable hours?',
        a: 'On hourly work, some. Many firms start where the time is not paid anyway: intake, finding past work, time sheets and fixed-fee matters, where faster work is worth more to you. We look at your mix first and suggest a start that makes sense for your fees.',
      },
      {
        q: 'Is a conversation with the AI protected by privilege?',
        a: 'That depends on the country, the tool and who uses it, and courts are still deciding. A private system that your lawyers control is a safer place than a public chatbot. We help you set rules for staff and for clients, and your own counsel decides on the question itself.',
      },
      {
        q: 'Can it read scans, old files and other languages?',
        a: 'Clear scans and common languages work well. Handwriting and poor copies need a second look, and the system tells you when it isn’t sure. We test it on your own documents first, so you know the error rate before you decide.',
      },
      {
        q: 'How do you keep one client’s matter from another team?',
        a: 'The AI uses the same access rights as your document system. If you can’t open a file, you can’t get an answer from it either. Ethical walls work the same way, and each question and answer is recorded.',
        link: { label: 'See how we protect client data', hash: 'data' },
      },
      {
        q: 'Our partners don’t trust AI. How do we start?',
        a: 'With their own past work. We take documents they have already reviewed and show what the AI found, missed and got wrong. Partners judge that quickly. We start with one team that wants to try it, and the others see the results.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how many kinds of documents you include, and where the AI has to run. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are a legal tech startup. Do you build it, or join us?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as law firms or company legal teams, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'Can our app give legal advice to the public?',
        a: 'In many places only a lawyer may give advice on a personal case, while general information and forms are allowed. We design the product around that line: clear wording, checks for cases that need a lawyer and an easy way to reach one. Your counsel confirms the rules in each country.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us what takes your lawyers’ evenings.',
    text: 'Pick one job that takes too long, such as reviewing contracts, finding past work or recording time. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Law firms and in-house legal teams',
    top: ['Contract review', 'E-discovery', 'Billing guidelines'],
    same: { calls: 'Client intake', docs: 'Contract review', early: 'Court deadlines', data: 'Answers from data' },
  },
};
