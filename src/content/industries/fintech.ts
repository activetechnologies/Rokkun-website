/* Fintech: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const fintech: IndustryContent = {
  meta: {
    title: 'AI and software for fintech · Rokkun',
    description: 'AI and software for lenders, banks, payment companies and fintech startups. What happens today, by department, and what we can build for you.',
  },
  name: 'Fintech',
  hero: {
    line1: 'Say yes faster.',
    line2: 'Stop fraud sooner.',
    lead: 'We build AI and software for lenders, banks and payment firms, from KYC and AML to credit and support.',
  },
  problem: {
    heading: 'Checks take time, and they keep your good customers waiting.',
    cards: [
      {
        title: 'Onboarding teams',
        text: 'They ask customers for the same missing KYC document again and again.',
        help: 'AI checks each document while the customer is still there, and passes on the doubtful ones.',
      },
      {
        title: 'Loan officers',
        text: 'They type numbers from bank statements into a spreadsheet.',
        help: 'AI reads the documents and fills in the file. The officer decides.',
      },
      {
        title: 'Fraud, compliance',
        text: 'They open hundreds of AML and fraud alerts to find the few that matter.',
        help: 'AI ranks the alerts, collects the facts and drafts the notes.',
      },
      {
        title: 'Customer support',
        text: 'They look up the same payments all day while urgent cases wait.',
        help: 'AI answers the simple questions and sends the worried customer to a person.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your finance teams work.',
    groups: [
      {
        name: 'Customers',
        text: 'Applications, questions and retention',
        items: [
          {
            name: 'Open applications',
            headline: 'Help the people who stop halfway',
            today: 'Hundreds of people start an application and leave at the same screen. Everyone gets the same reminder two days later. Nobody knows if they were confused, worried or missing a payslip.',
            build: 'AI that notices where people stop, and an agent that helps them finish.',
            steps: [
              'Finds the questions and screens where people give up, and the likely reason',
              'Offers help at that moment, in chat and in the customer’s language',
              'Saves their progress and passes them to a person if they ask',
            ],
            sample: {
              kind: 'bars',
              title: 'Where people stopped, last week',
              values: [['ID', 64], ['Income', 118], ['Address', 37], ['Terms', 22]],
              alt: 'Unfinished applications by step, highest at income with 118',
              rows: [{ label: 'Income step', value: 'Which document do I need?', state: 'check' }],
            },
          },
          {
            name: 'Customer questions',
            headline: 'Solve it in the first message, any hour',
            today: '“Where is my transfer?” is half of your inbox. Each time, someone opens the payment system, checks a code and types the same answer. The customer with a stolen card waits in the same queue.',
            build: 'an AI agent that answers and finishes simple requests, safely.',
            steps: [
              'Confirms who is asking, then looks up the payment, card or limit',
              'Finishes simple tasks, such as freezing a card or sending a statement',
              'Passes fraud, complaints and worried customers to a person at once',
            ],
            sample: {
              kind: 'chat',
              title: 'Chat, 22:15',
              messages: ['Hi Tom, how can I help?', 'My transfer to Spain isn’t there', 'It left at 14:02. The other bank usually adds it by 9:00 tomorrow.'],
            },
            fact: {
              label: 'A published result',
              text: 'Commonwealth Bank of Australia says its call waiting times fell by up to 40% with AI ([CommBank](https://www.commbank.com.au/business/brighter-perspectives/commbank-ai-protect-customers-and-power-innovation.html)).',
            },
          },
          {
            name: 'Customer churn',
            headline: 'Notice when a customer goes quiet',
            today: 'A customer moves their salary to another bank in March. In June they close the account. The survey you send asks why, and nobody answers.',
            build: 'AI that sees who is drifting away and suggests a useful reason to stay.',
            steps: [
              'Follows changes in use, such as fewer payments or a moved salary',
              'Suggests something that fits, such as a lower fee they already qualify for',
              'Messages only customers who agreed to it, with offers your team approved',
            ],
            sample: {
              kind: 'rows',
              title: 'Going quiet this month',
              rows: [
                { label: 'Salary moved away', value: '214 customers', state: 'check' },
                { label: 'Pays a fee they could avoid', value: '61', state: 'check' },
                { label: 'Message', value: 'Waiting for approval' },
              ],
            },
          },
          {
            name: 'Collections',
            headline: 'Call before the first payment is missed',
            today: 'A customer’s income drops in May. You notice in August, after three missed payments and a stack of standard letters. By then they are avoiding your calls.',
            build: 'AI that sees early signs of default and suggests how to help.',
            steps: [
              'Notices changes such as a lower salary or a balance that ends at zero',
              'Suggests a fair plan within your policy, and a kind first message',
              'Points out customers who may be vulnerable, so a trained person calls them',
            ],
            sample: {
              kind: 'trend',
              title: 'Early signs, last 6 months',
              line: 'M0 126C70 126 120 122 170 114S260 88 300 70 360 52 400 44',
              dot: [250, 95],
              row: { label: 'Salary down by a third', value: 'Call this week', state: 'check' },
            },
          },
        ],
      },
      {
        name: 'Fraud and risk',
        text: 'Identity, payments and money laundering',
        items: [
          {
            name: 'Payment fraud',
            headline: 'Stop the thief, not the holiday',
            today: 'A rule blocks every payment above a limit from abroad. It stops your best customer at a hotel desk, while a thief makes eight small payments that no rule notices.',
            build: 'AI that judges each payment by how this customer normally behaves.',
            steps: [
              'Compares each payment with the customer’s habits, device and place in a split second',
              'Stops the clear cases, and asks the customer about the doubtful ones',
              'Learns from every answer, with limits your fraud team sets',
            ],
            sample: {
              kind: 'rows',
              title: 'Payments, last minute',
              rows: [
                { label: 'Hotel in Lisbon', value: 'Fits the trip', state: 'ok' },
                { label: '8 small payments, new phone', value: 'Held', state: 'check' },
                { label: 'Customer', value: 'Asked in the app' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Criminals stole £1.28 billion through payment fraud in the UK in 2025 ([UK Finance, 2026](https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release)).',
            },
          },
          {
            name: 'APP scams',
            headline: 'Warn the customer before they send it themselves',
            today: 'It is called authorised push payment (APP) fraud. A caller says he is from the bank and tells your customer to move their savings to a “safe account”. The customer logs in and sends the money. Every check passes, because it really is them.',
            build: 'AI that spots a payment made under pressure and slows it down.',
            steps: [
              'Looks for signs such as a new payee, a long phone call and emptying of savings',
              'Shows a warning written for this kind of scam',
              'Holds the riskiest payments until one of your people has talked to the customer',
            ],
            sample: {
              kind: 'chat',
              title: 'In your app, before a payment',
              messages: [
                'Did someone call and ask you to move this money?',
                'Yes, from the bank',
                'We never ask that. We’ve paused the payment. Shall we call you?',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'UK customers were tricked into sending £576 million to criminals in 2025, 19% more than the year before ([UK Finance, 2026](https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release)).',
            },
          },
          {
            name: 'KYC identity checks',
            headline: 'Open the account while the customer is still interested',
            today: 'A customer uploads a passport photo at night. In the morning someone finds that it is blurred and asks for another one. Two days later the customer has opened an account somewhere else.',
            build: 'an AI agent that runs your KYC checks while the customer is still there.',
            steps: [
              'Reads the ID and the proof of address, and asks for a better photo at once',
              'Compares names and addresses, does a selfie check and looks for signs of a fake',
              'Opens clear cases within your rules, and passes doubtful ones to your team',
            ],
            sample: {
              kind: 'chat',
              title: 'In your app, 21:40',
              messages: [
                'The photo of your ID is blurred at the bottom. Can you take it again?',
                'Done, is this better?',
                'Yes, thank you. Everything matches and your account is ready.',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: '70% of banks, asset managers and fund administrators in a 2025 survey lost clients in the past year because onboarding was slow ([Fenergo, via Fintech Global](https://fintech.global/2025/10/08/70-of-banks-lose-clients-due-to-slow-onboarding/)).',
            },
          },
          {
            name: 'KYB for companies',
            headline: 'Find out who owns the company without ten emails',
            today: 'A company with three shareholders, one of them another company, wants an account. Your team searches registers, draws the ownership chart by hand and asks for papers one at a time. It takes weeks.',
            build: 'AI that does the KYB work: reads registers and documents, and finds the beneficial owners.',
            steps: [
              'Collects company records and reads articles, shareholder lists and licences',
              'Works out the ultimate beneficial owners (UBOs), with the source of each fact',
              'Asks for everything missing in one message. Your analyst approves the file',
            ],
            sample: {
              kind: 'rows',
              title: 'New business customer',
              rows: [
                { label: 'Owners found', value: '3 of 3', state: 'ok' },
                { label: 'Holding company', value: 'Document from 2021', state: 'check' },
                { label: 'Missing papers', value: 'Asked in one email', state: 'ok' },
              ],
            },
          },
          {
            name: 'AML alerts',
            headline: 'Give investigators the few alerts that matter',
            today: 'Your transaction monitoring raises a thousand alerts a week, and most are false positives. An investigator opens five systems for each one, writes “no concern” and moves on. The real case looks just like the others.',
            build: 'AI that ranks AML alerts and prepares each case.',
            steps: [
              'Scores each alert, with the reasons, and finds links between accounts',
              'Collects payments, profile and past cases on one page',
              'Drafts the case notes and the suspicious activity report (SAR). Your investigator decides whether to file it',
            ],
            sample: {
              kind: 'drawing',
              title: 'Accounts linked to this one',
              rows: [
                { label: 'Same phone, 3 accounts', value: 'Money goes in a circle', state: 'check' },
                { label: 'Next step', value: 'Investigator to review' },
              ],
              drawing: 'aml-alerts',
              from: 3,
            },
            fact: {
              label: 'A published result',
              text: 'HSBC cut its alerts by 60% and found two to four times as much suspicious activity after moving to AI ([HSBC and Google Cloud, 2023](https://cloud.google.com/blog/topics/financial-services/how-hsbc-fights-money-launderers-with-artificial-intelligence)).',
            },
          },
          {
            name: 'Sanctions and PEPs',
            headline: 'Clear the wrong Maria Garcia in seconds',
            today: 'Your screening tool stops a customer because her name looks like one on a sanctions list. So do forty others that day. An analyst opens each match, compares birth dates and countries, and clears almost all of them.',
            build: 'AI that compares each match with what you know about the customer.',
            steps: [
              'Checks names, spellings, birth dates and countries against sanctions and PEP lists',
              'Explains why a match is likely or unlikely, and shows the source',
              'Looks for adverse media, meaning news about crime or corruption. Your analyst clears or escalates',
            ],
            sample: {
              kind: 'rows',
              title: 'Name match, Maria Garcia',
              rows: [
                { label: 'Date of birth', value: 'Different', state: 'ok' },
                { label: 'Country', value: 'Different', state: 'ok' },
                { label: 'Suggestion', value: 'Not the same person' },
              ],
            },
          },
        ],
      },
      {
        name: 'Paperwork',
        text: 'Loan files, memos and reports',
        items: [
          {
            name: 'Loan underwriting',
            headline: 'Get through the loan file in minutes',
            today: 'A small business sends bank statements, tax returns and accounts. An officer types the numbers into a spreadsheet, finds a page missing and writes back. The owner needed the money last week.',
            build: 'AI that reads the documents and fills in the credit file.',
            steps: [
              'Reads bank statements, tax papers and accounts, also as scans',
              'Calculates income, debt-to-income ratio and cash flow, with the page behind each number',
              'Lists what is missing or looks changed. Your officer checks the file',
            ],
            sample: {
              kind: 'rows',
              title: 'Loan request, bakery',
              rows: [
                { label: 'Pages read', value: '148', state: 'ok' },
                { label: 'Average income', value: '$41,200 a month', state: 'ok' },
                { label: 'March statement', value: 'Page 3 missing', state: 'check' },
              ],
            },
          },
          {
            name: 'The credit memo',
            headline: 'Spend the day on the risk while AI drafts the memo',
            today: 'For every business loan, an analyst writes ten pages: the company, the numbers, the risks. Half of it is copied from the last memo. The committee asks one question and the memo goes back.',
            build: 'AI that writes the first draft of the memo from the credit file.',
            steps: [
              'Drafts each section in your format, with the source of every figure',
              'Compares the company with others in your own portfolio',
              'Lists the questions your committee usually asks. The analyst writes the opinion',
            ],
            sample: {
              kind: 'rows',
              title: 'Memo, Harbour Foods Ltd',
              rows: [
                { label: 'Numbers and ratios', value: 'Filled in', state: 'ok' },
                { label: 'One customer is 46% of sales', value: 'Explain', state: 'check' },
                { label: 'Recommendation', value: 'Analyst to write' },
              ],
            },
          },
          {
            name: 'Regulatory reporting',
            headline: 'Explain every number in the report',
            today: 'The quarterly report comes from nine spreadsheets. The regulator asks how one figure was calculated, and the person who built the formula left last year.',
            build: 'a central data platform, with AI checking and tracing every figure.',
            steps: [
              'Collects each figure from its source, with one agreed definition',
              'Compares it with last quarter and asks about anything unusual',
              'Shows the path from the report back to the payment. Your team signs it off',
            ],
            sample: {
              kind: 'rows',
              title: 'Quarterly report',
              rows: [
                { label: 'Figures traced to source', value: '212 of 214', state: 'ok' },
                { label: 'Late loans', value: 'Up 9%, please explain', state: 'check' },
                { label: 'Sign-off', value: 'Finance director' },
              ],
            },
          },
          {
            name: 'Regulatory change',
            headline: 'Know what a new rule changes, and for whom',
            today: 'A regulator publishes 80 pages on a Friday. Someone has to read them, find what is new and work out which policies, screens and letters must change. In a year there are dozens.',
            build: 'AI that reads new rules and compares them with your policies.',
            steps: [
              'Follows the regulators you choose and sums up what is new',
              'Shows which of your policies and products it touches, side by side',
              'Suggests tasks and owners. Your compliance team decides what applies',
            ],
            sample: {
              kind: 'rows',
              title: 'New rule on lending apps',
              rows: [
                { label: 'Policies affected', value: '3' },
                { label: 'Consent screen', value: 'Needs a change', state: 'check' },
                { label: 'Storage in India', value: 'Already met', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'Daily operations',
        text: 'Disputes, reconciliation and old systems',
        items: [
          {
            name: 'Reconciliation',
            headline: 'Close the day without hunting for $12.40',
            today: 'Card networks, banks and your own ledger each send a file, in its own format and at its own time. Someone matches them in a spreadsheet. The last fifty lines take longer than the first ten thousand.',
            build: 'AI that matches the records and explains the differences.',
            steps: [
              'Matches payments, fees and refunds across all files, also when names or dates differ',
              'Suggests the reason for each gap, such as a fee or a late refund',
              'Leaves only the real exceptions, and keeps a record of every match',
            ],
            sample: {
              kind: 'rows',
              title: 'Closing, 14 March',
              rows: [
                { label: 'Matched', value: '18,204 of 18,219', state: 'ok' },
                { label: 'Network fee', value: '11 explained', state: 'ok' },
                { label: 'No match', value: '4, for your team', state: 'check' },
              ],
            },
          },
          {
            name: 'Card disputes',
            headline: 'Answer the dispute with proof, before the deadline',
            today: 'A customer says “I never bought this”. Someone collects the receipt, delivery proof and messages from four systems, and fills in the card network’s form. If it is late, the money is gone.',
            build: 'AI that collects the proof and prepares each dispute.',
            steps: [
              'Reads the claim and works out which kind of dispute it is',
              'Finds the evidence and fills in the form for that card network',
              'Shows the chance of winning and the deadline. Your team sends it',
            ],
            sample: {
              kind: 'rows',
              title: 'Dispute, $184',
              rows: [
                { label: 'Delivery proof', value: 'Signed 4 June', state: 'ok' },
                { label: 'Same device as before', value: 'Yes', state: 'ok' },
                { label: 'Deadline', value: '3 days left', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Each disputed payment costs a financial company $9 to $10 to process ([Mastercard, 2025](https://b2b.mastercard.com/news-and-insights/blog/what-s-the-true-cost-of-a-chargeback-in-2025)).',
            },
          },
          {
            name: 'Call and chat checks',
            headline: 'Check every call your team takes',
            today: 'A team leader listens to a few calls per person each month. An agent who forgets to mention a fee can do so for weeks before anyone hears it.',
            build: 'AI that reviews every conversation against your own checklist.',
            steps: [
              'Checks whether fees, risks and rights were explained',
              'Finds complaints that were never recorded as complaints',
              'Picks good examples for training. A team leader decides what to do about the rest',
            ],
            sample: {
              kind: 'wave',
              title: 'Call 4471, 6 minutes',
              rows: [
                { label: 'Identity check', value: 'Done', state: 'ok' },
                { label: 'Fee explained', value: 'Not mentioned', state: 'check' },
                { label: 'Complaint', value: 'Yes, not recorded', state: 'check' },
              ],
            },
          },
          {
            name: 'Staff questions',
            headline: 'Give every colleague the right policy in seconds',
            today: 'A new colleague asks whether a gift from a client is allowed. The answer is in a 90-page policy, and there are two versions. They ask in a chat group and get three opinions.',
            build: 'an AI assistant that answers only from your approved policies.',
            steps: [
              'Answers in plain words and links to the paragraph',
              'Handles everyday HR and IT requests, such as leave or access to a system',
              'Says so when the policy is unclear, and passes the question to its owner',
            ],
            more: { label: 'Read the guide to an AI knowledge base', route: 'guide-ai-knowledge-base-for-company-documents' },
            sample: {
              kind: 'chat',
              title: 'Staff assistant',
              messages: [
                'What would you like to know?',
                'A client gave me concert tickets. Can I keep them?',
                'Only up to $50, and you must record it. Gifts policy, section 4. Shall I open the form?',
              ],
            },
          },
          {
            name: 'Old core systems',
            headline: 'Understand the old system before you replace it',
            today: 'The core of your business runs on software written fifteen years ago. Two people understand it. Every small change takes a month, because nobody knows what else it will break.',
            build: 'AI that reads the old code, explains it and helps move it step by step.',
            steps: [
              'Writes down what the system does, in words your business can check',
              'Creates tests that prove the new part gives the same result',
              'Moves one part at a time. Your engineers review every change',
            ],
            sample: {
              kind: 'rows',
              title: 'Interest calculation, old system',
              rows: [
                { label: 'Rules found', value: '37', state: 'ok' },
                { label: 'Rule nobody knew', value: 'Leap years', state: 'check' },
                { label: 'Old and new agree', value: '100,000 test cases', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Scores, forecasts and quick answers',
        items: [
          {
            name: 'Credit scoring',
            headline: 'Say yes to good customers your old score turns away',
            today: 'A young nurse with a steady salary has little credit history, so the score says no. Another customer has a fine score and is already borrowing to repay. Your rules see neither.',
            build: 'a credit model that uses more facts, and can explain each result.',
            steps: [
              'Learns from repayments and account history that you may legally use',
              'Gives the main reasons for each score in words a customer understands',
              'Is tested for unfair results between groups before launch and every month after',
            ],
            sample: {
              kind: 'rows',
              title: 'Applicant, first loan',
              rows: [
                { label: 'Rent paid on time', value: '24 of 24 months', state: 'ok' },
                { label: 'Credit history', value: 'Short', state: 'check' },
                { label: 'Suggestion', value: 'Approve a smaller amount' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'In results one US lender reported to its regulator, a model like this approved 27% more applicants with 16% lower average rates than a traditional one ([CFPB](https://www.consumerfinance.gov/archive/blog/update-credit-access-and-no-action-letter/)).',
            },
          },
          {
            name: 'Cash flow forecasts',
            headline: 'Warn a business before its account runs dry',
            today: 'A good company misses its payroll by two days, because one large invoice was paid late. The bank saw every payment, and still learns about it from the overdraft.',
            build: 'AI that predicts the balance of each business customer for the weeks ahead.',
            steps: [
              'Learns the rhythm of wages, taxes, rent and customer payments from the account',
              'Shows the customer the low point, and what would move it',
              'Suggests a credit line early. Your credit team decides',
            ],
            sample: {
              kind: 'trend',
              title: 'Balance, next 30 days',
              line: 'M0 40C60 34 110 48 170 62S260 80 300 104 360 126 400 112',
              dot: [283, 94],
              row: { label: 'Low point in 12 days', value: 'Offer a credit line', state: 'check' },
            },
          },
          {
            name: 'Private AI for your files',
            headline: 'Use AI on loan files without sending them away',
            today: 'The credit team has 40,000 pages of agreements and statements. A public AI service would read them in minutes, and your regulator would ask where they went.',
            build: 'a private assistant on Rokkun ONICX™, with an open AI model on your own servers.',
            steps: [
              'Reads agreements, emails and core systems where they are',
              'Gives each team only what its role allows',
              'Keeps a record of every question, answer and refusal for the auditor',
            ],
            sample: {
              kind: 'rows',
              title: 'Record for the auditor',
              rows: [
                { label: 'Which loans have a covenant?', value: 'Answered, 3 sources', state: 'ok' },
                { label: 'Show staff salaries', value: 'Refused', state: 'check' },
                { label: 'Model', value: 'On your servers', state: 'ok' },
              ],
            },
            more: { label: 'How private AI works', route: 'private-and-sovereign-ai' },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why costs rose, and get the answer in a minute',
            today: 'Marketing, risk and finance bring three different numbers for “active customers” to the same meeting. The first half hour goes on whose number is right.',
            build: 'an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Uses one agreed meaning for each number, across all teams',
              'Answers questions and shows where each figure comes from',
              'Hides personal details from people who don’t need them. Your managers decide what to do',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a finance head',
              messages: [
                'What would you like to know?',
                'Why did card losses rise in May?',
                'Mostly one merchant group. 212 disputes came from two travel sites.',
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
        key: 'app',
        name: 'Banking and wallet app',
        short: 'Accounts, cards and payments',
        outcome: 'Customers expect to open an account, freeze a card and see a payment at once. An app of your own lets them.',
        builds: ['Sign-up, identity check and login', 'Accounts, cards, transfers and limits', 'Alerts for each payment', 'Help inside the app'],
        ai: 'Explains a payment in plain words, and answers everyday questions.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Hello, Tom',
            s: 'Your app',
            r: [
              ['card', 'Coffee Lab', '$4.80', ''],
              ['swap', 'Transfer to Spain', 'On its way', ''],
              ['lock', 'Card, freeze or unfreeze', 'Active', 'ok'],
            ],
            n: 'What is this $12 fee?',
          },
        },
      },
      {
        key: 'loan',
        name: 'Loan system',
        short: 'Application to last payment',
        outcome: 'Applications, contracts and repayments sit in separate tools. One system follows each loan to the end.',
        builds: ['Applications and documents', 'Your credit rules and approval steps', 'Contracts, signing and payout', 'Repayments and changes to the plan'],
        ai: 'Prepares the credit file for your officer.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            t: 'Loan 5120',
            s: '$40,000',
            r: [['', 'Documents', 'Complete', 'ok'], ['', 'Risk check', 'Done', 'ok'], ['', 'Approval', 'Waiting', 'wn']],
          },
        },
      },
      {
        key: 'pay',
        name: 'Payments platform',
        short: 'One link to many providers',
        outcome: 'When your only provider is down, so are your sales. A platform of your own can use several.',
        builds: [
          'Cards, bank transfers and wallets',
          'A second route when a provider fails',
          'Refunds, payouts and fees',
          'Card numbers kept with your provider',
        ],
        ai: 'Suggests the route most likely to succeed.',
        tools: 'Go · Kafka · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Routes',
            s: 'Now',
            r: [['Provider A', '97%', 0.97], ['Provider B', '95%', 0.95], ['Provider C', 'Down', 0.06, 1]],
            f: ['Moved to A', 'Auto', 'ok'],
          },
        },
      },
      {
        key: 'case',
        name: 'AML and fraud cases',
        short: 'Alerts, checks and decisions',
        outcome: 'Investigators copy details between five screens. Here each case has one page, one history and one owner.',
        builds: [
          'Alerts from all your systems in one list',
          'Notes, evidence and links between accounts',
          'Second approval for serious decisions',
          'SAR drafts, and a record of every step',
        ],
        ai: 'Ranks the alerts and drafts the case notes.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Cases',
            s: '12 open',
            r: [['warn', '3 linked accounts', 'High', 'wn'], ['doc', 'New owner, old papers', 'Medium', ''], ['tick', 'Salary, checked', 'Closed', 'ok']],
            n: 'Draft notes ready for case 88',
          },
        },
      },
      {
        key: 'kyc',
        name: 'KYC and onboarding',
        short: 'From sign-up to first payment',
        outcome: 'Applicants send papers by email and wait. Here they finish in one visit, and your team sees only the difficult cases.',
        builds: ['Forms that change with the customer', 'KYC and KYB checks', 'Sanctions, PEP and adverse media screening', 'Signing and first payment'],
        ai: 'Asks for a better photo at once.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'New account', s: '4 min', r: [['', 'ID', 'Read', 'ok'], ['', 'Address', 'Matches', 'ok'], ['', 'Sanctions', 'Clear', 'ok']] },
        },
      },
      {
        key: 'ledger',
        name: 'Ledger and matching',
        short: 'Every cent has a place',
        outcome: 'When balances live in several tables, small gaps become large ones. A ledger records each movement once.',
        builds: [
          'Every movement recorded on both sides',
          'Daily matching with banks and card networks',
          'Fees, interest and taxes',
          'Closing reports for finance',
        ],
        ai: 'Suggests the reason for each gap.',
        tools: 'Java · Kafka · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Daily close',
            s: '14 March',
            r: [['Cards', '99.9%', 0.99], ['Transfers', '100%', 1], ['Open items', '4', 0.06, 1]],
            f: ['4 items', 'To check', 'wn'],
          },
        },
      },
      {
        key: 'invest',
        name: 'Savings and investing',
        short: 'Goals a customer can follow',
        outcome: 'Customers want to know if they are on track, not read a fund report. An app shows the goal and what changed.',
        builds: [
          'Goals, portfolios and regular saving',
          'Suitability questions before the first trade',
          'Orders, statements and tax papers',
          'Links to your custodian or broker',
        ],
        ai: 'Explains in plain words what changed and why. It doesn’t give advice.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Your goals',
            t: 'House deposit',
            r: [['bars', 'Saved', '62%', ''], ['swap', 'Every month', '$300', ''], ['tick', 'On track', 'Yes', 'ok']],
            b: 'Ask what changed',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff copy the same customer into the bank system, the CRM and the risk tool. We link them.',
        builds: [
          'Links between core system, cards and CRM',
          'Open banking connections',
          'Checks that stop a wrong or double record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Go · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Core', 'db'], ['Cards', 'card'], ['CRM', 'users'], ['Risk', 'warn']],
            t: 'One customer',
            r: [['Limit', 'Updated', 'ok'], ['Card', 'Active', 'ok'], ['Address', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'Money decisions change people’s lives, and regulators ask for reasons. So a trained person decides whenever a customer could be refused, blocked or reported to anyone.',
    rows: [
      {
        work: 'Loans',
        ai: 'Reads the file and suggests a result',
        team: 'A credit officer reviews every refusal and every unusual case',
      },
      { work: 'AML alerts', ai: 'Ranks alerts and drafts the SAR', team: 'An investigator decides whether to file it' },
      { work: 'Blocked accounts', ai: 'Holds a risky payment for a short time', team: 'A person talks to the customer and decides' },
      { work: 'Payment plans', ai: 'Suggests a plan within your policy', team: 'A trained colleague agrees it with them' },
      {
        work: 'Balance and payment questions',
        ai: 'Answers them after an identity check',
        team: 'No approval needed. Your team can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your teams see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'Core banking or ledger', text: 'Reads accounts, balances and movements' },
      { name: 'Cards and payments', text: 'Reads payments, refunds and disputes from your providers' },
      { name: 'Loans', text: 'Reads applications, contracts and repayments' },
      { name: 'KYC and credit data', text: 'Asks the KYC, credit bureau and sanctions services you already use' },
      { name: 'Fraud and risk tools', text: 'Reads their alerts and scores, and adds the missing context' },
      { name: 'Customer messages', text: 'Answers in your app, by chat, phone or email, after an identity check' },
    ],
  },
  data: {
    heading: 'How we protect customer data where you work',
    intro: 'If customer data can’t leave your bank or your country, the AI can run in your own cloud account or on your own servers.',
    laws: [
      { region: 'Everywhere you take cards', law: 'PCI DSS', text: 'We keep card numbers away from the AI. They stay with your payment provider.' },
      {
        region: 'Europe',
        law: 'AI Act and DORA',
        text: 'Scoring people for credit counts as high risk from December 2027. We build the tests and records it asks for.',
      },
      {
        region: 'United States',
        law: 'Equal Credit Opportunity Act',
        text: 'When credit is refused, the customer must get the real reasons. Our models can give them.',
      },
      { region: 'India', law: 'RBI digital lending rules', text: 'We ask for clear consent, keep a record of it and store borrowers’ data in India.' },
    ],
  },
  start: {
    intro: 'You see the result with one product or one type of alert before you pay for more. Then we take it to the rest of your business.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [{ name: 'Lending', example: 'Example: underwriting small business loans' }, { name: 'Payments', example: 'Example: sorting AML alerts' }],
    steps: [
      {
        title: 'Measure',
        text: [
          'We take 50 finished applications and record how long each step took and what was missing.',
          'We take a month of closed alerts and record how long each took and how many were harmless.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We connect your application form, and agree with credit which figures the file needs.',
          'We connect the systems your investigators open today, and agree what a good case note is.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI fills in each file and an officer checks it. We compare both, field by field.',
          'AI ranks the alerts while your team still checks all of them. We look at what it would have missed.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, we add more loan types and the first draft of the memo.',
          'Once compliance is satisfied, clear alerts take less time and we add the next type.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your fintech product from an idea to real daily use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Bay Area founders trust us, from bootstrapped builders to Series D.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI or the link to a bank partner, and prove it on test data. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves your users real time and add it to the product you already sell, whether it is for payments, lending, savings or insurance. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'trust',
        need: 'Our bank partner asks about our KYC, AML and AI.',
        answer: 'We build the KYC and AML checks into your product, and AI that can give its reasons. You keep the records a bank’s risk team asks to see.',
        link: { label: 'Prepare for the bank', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand payments and lending.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a bank. Now we go live.',
        answer: 'We act as your forward-deployed engineers. We connect your product to the bank’s systems, answer its security questions and support its staff, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who builds for your customers and your auditors.',
    points: [
      {
        title: 'We start with the people who check',
        text: 'We sit with loan officers, investigators and support, so the system fits the way a case is really decided.',
      },
      { title: 'We build the AI and the software', text: 'One company for the app, the payment and data systems, and the AI inside them.' },
      {
        title: 'Ready for auditors',
        text: 'Reasons, approvals and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: ['One check or task keeps customers waiting', 'Someone can decide on budget and system access', 'Or you are building a fintech product'],
    notFit: 'You want AI to refuse customers without a person',
    questions: [
      {
        q: 'Will a regulator accept AI in our AML programme?',
        a: 'You stay responsible for the programme, so the AI has to show its work. It ranks and explains alerts, and your investigators decide what to file. US regulators have encouraged banks to test new approaches, and said that a pilot that fails should not by itself lead to criticism. We run it beside your current rules first, and you keep the results for your model risk team.',
        link: {
          label: 'Read the regulators’ statement',
          href: 'https://fincen.gov/news/news-releases/treasurys-fincen-and-federal-banking-agencies-issue-joint-statement-encouraging',
        },
      },
      {
        q: 'Can we explain an AI decision to a customer or a regulator?',
        a: 'Yes, if it is built for that from the start. For credit we choose models that can show the main reasons for a result, and we store the data, the version and the person who approved it. We don’t ask a chatbot to decide who gets a loan. Language AI reads documents and writes drafts, and a tested model or your own rules do the scoring.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'How do you test the AI for unfair results?',
        a: 'We compare approval rates and errors between groups before launch, using the data the law lets you use, and repeat the test on a schedule. We also look for facts that stand in for something else, such as a postcode that stands in for origin. You get the results in a report your risk team can keep.',
      },
      {
        q: 'Is our credit model “high risk” under the EU AI Act?',
        a: 'If it scores people, most likely yes, with full duties from 2 December 2027. AI used to detect financial fraud is excluded from that point. Lending to companies is treated differently. We design for the stricter case and your lawyer confirms what applies.',
        link: { label: 'Read the list in the AI Act', href: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3' },
      },
      {
        q: 'What happens when the AI blocks a good customer?',
        a: 'It will happen, so we plan for it. The customer gets a clear message, a quick way to confirm that it was them, and a person if they want one. You set how strict the system is for each kind of payment, and you see how many good customers were stopped next to how much fraud was caught.',
      },
      {
        q: 'Criminals change methods. How does the system keep up?',
        a: 'Your investigators mark each case as fraud or harmless, and the model learns from that. We watch for a drop in results and test every new version on past cases before it goes live. Your own rules stay in place, so you can block a new trick the same day.',
        link: { label: 'Read about running AI', route: 'run-and-scale' },
      },
      {
        q: 'Our core system is old. Can you still connect to it?',
        a: 'Usually. Newer systems offer a standard connection. For older ones we can work with daily files, read a copy of the database or build a small layer around it. We check this first, so you know before you pay for the build.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'Can customer data stay in our country or on our servers?',
        a: 'Yes. The AI can run in your own cloud account, in a named country or on your servers, and we choose the model to fit. AI services may not train on your data, and the AI sees only the fields a task needs.',
        link: { label: 'Read about private AI', route: 'private-and-sovereign-ai' },
      },
      {
        q: 'Should we buy a ready-made KYC or fraud tool?',
        a: 'Often, yes. Good tools exist for KYC, sanctions screening and card fraud, and we’ll tell you if one is enough. Building makes sense around them: joining their results, using your own data, and handling the cases they leave to your team.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how tidy the data is, and how much proof your risk and compliance teams need. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'Will your team pass our security and supplier checks?',
        a: 'We are ISO 27001 and ISO 9001 certified and used to answering long security questionnaires. We work in your accounts, with access only to what each person needs, and test with masked or made-up data until you approve real data.',
        link: { label: 'Trust and security', route: 'trust-and-security' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are a fintech startup. Do you build it, or join our team?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as banks or insurers, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'What will a bank ask before it lets us connect?',
        a: 'Usually where the data is stored, who can open it, how you handle incidents, whether you can be audited and what happens if you close. In Europe, the DORA rules make banks ask this of their technology suppliers. We build the logs, access rights and backups into the product, so you can answer with proof.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us where your customers wait.',
    text: 'Pick one job that takes too long, such as KYC checks, AML alerts or chargebacks. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Lenders, banks and payment firms',
    top: ['KYC identity checks', 'AML alerts', 'Loan underwriting'],
    same: { calls: 'Customer questions', docs: 'Loan underwriting', early: 'Payment fraud', data: 'Answers from data' },
  },
};
