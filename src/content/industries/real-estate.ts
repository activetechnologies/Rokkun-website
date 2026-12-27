/* Real estate: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const realEstate: IndustryContent = {
  meta: {
    title: 'AI and software for real estate · Rokkun',
    description: 'AI and software for brokers, agents, developers, owners and property managers. What happens today, by department, and what we can build for you.',
  },
  name: 'Real estate',
  hero: {
    line1: 'Close deals sooner.',
    line2: 'Run buildings better.',
    lead: 'We build AI and software for brokers, developers and property managers that cut calls and paperwork.',
  },
  problem: {
    heading: 'Buyers, tenants and site teams all have to wait for an answer.',
    cards: [
      {
        title: 'Brokers and agents',
        text: 'They miss calls while showing a home, and old leads are never called again.',
        help: 'AI answers the enquiry, books the viewing and says whom to call today.',
      },
      {
        title: 'Property managers',
        text: 'They answer the same questions all day while an urgent repair waits.',
        help: 'AI handles the simple ones, collects photos and books the right contractor.',
      },
      {
        title: 'Builders and developers',
        text: 'They learn about delays too late, and ask buyers for stage payments late too.',
        help: 'AI compares site photos with the plan and prepares each payment request.',
      },
      {
        title: 'Owners, investors',
        text: 'They wait weeks for reports, and miss dates hidden in old leases.',
        help: 'AI reads every lease and warns the right person months ahead.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your property teams work.',
    groups: [
      {
        name: 'Sales and marketing',
        text: 'Enquiries, listings and launches',
        items: [
          {
            name: 'Enquiries answered',
            headline: 'Reply in a minute, even on Sundays',
            today: 'Someone sees your listing on Sunday at nine and sends a question. Your office reads it on Monday at eleven. By then they have booked viewings with two other brokers.',
            build: 'an AI agent that answers by phone, WhatsApp, email and web chat.',
            steps: [
              'Answers questions about price, rooms, pets or parking from your own listings',
              'Asks what they need, such as budget, date and area',
              'Books the viewing in the right agent’s calendar, with a short summary',
            ],
            sample: {
              kind: 'chat',
              title: 'WhatsApp, Sunday 21:06',
              messages: [
                'Yes, the two-bedroom apartment is still free. When would you like to move?',
                'In March. Is there parking?',
                'Yes, one space. Shall I book a viewing for Tuesday at 17:30?',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a 2026 US study, testers sent enquiries to 21 large property brands. 68% of the web enquiries had no answer after a day ([Real Estate News](https://www.realestatenews.com/2026/10/06/brokerages-drop-the-ball-on-most-consumer-phone-web-inquiries)).',
            },
          },
          {
            name: 'Lead follow-up',
            headline: 'Call the buyers who are ready first',
            today: 'A broker has 400 leads from portals, adverts and open houses. Each one gets a single call, then the list is forgotten. The buyer who said “after the summer” signs with the broker who called in September.',
            build: 'AI that ranks every lead and keeps in touch until they are ready.',
            steps: [
              'Scores each lead on budget, timing and the homes they looked at, with the reasons',
              'Sends useful follow-ups by WhatsApp or email, and stops when someone says no',
              'Tells the broker whom to call today, and why. The broker makes the call',
            ],
            sample: {
              kind: 'rows',
              title: 'Call today',
              rows: [
                { label: 'Priya, 3 viewings', value: 'Loan approved', state: 'ok' },
                { label: 'Mark, asked in May', value: 'Lease ends soon', state: 'ok' },
                { label: 'Another 38 leads', value: 'Message drafted' },
              ],
            },
          },
          {
            name: 'The right match',
            headline: 'Show people the home they will want, not forty others',
            today: 'A buyer says “near a good school, some light, not too noisy”. The search has filters for price and bedrooms. The agent remembers one apartment that fits and forgets the other three.',
            build: 'AI that understands what people ask for and finds the closest homes.',
            steps: [
              'Reads a wish in plain words and compares it with descriptions, photos and maps',
              'Shows the best few, with the reason and what doesn’t fit',
              'Tells your agent when a new listing suits someone who asked months ago',
            ],
            sample: {
              kind: 'rows',
              title: 'Family of four, wants light and quiet',
              rows: [
                { label: 'Apartment in Park Lane', value: 'Fits 5 of 6 wishes', state: 'ok' },
                { label: 'House in Mill Road', value: 'Busy street', state: 'check' },
                { label: 'Asked in January', value: '3 people, call today' },
              ],
            },
          },
          {
            name: 'Listings',
            headline: 'Put the property online on the day you win it',
            today: 'The photos are ready on Monday. The text, the floor plan, three languages and five websites take until Friday. Someone copies the wrong size, and a buyer finds out at the viewing.',
            build: 'AI that prepares the listing and checks it against the facts.',
            steps: [
              'Writes the description from your notes, photos and property records',
              'Checks size, energy rating and legal details before it goes out',
              'Prepares each website’s version and language. Your agent approves it',
            ],
            sample: {
              kind: 'rows',
              title: 'Listing, 14 Mill Road',
              rows: [
                { label: 'Description', value: 'Draft, 2 languages', state: 'ok' },
                { label: 'Size', value: '92 or 96 m²? Please check', state: 'check' },
                { label: 'Energy rating', value: 'Added', state: 'ok' },
              ],
            },
          },
          {
            name: 'Property valuations',
            headline: 'Explain the price with facts the owner can see',
            today: 'An owner thinks the house is worth more, because a neighbour said so. Your agent collects sales by hand and brings three that look similar. The owner has found a fourth.',
            build: 'AI that prepares the market comparison (CMA) and explains the price range.',
            steps: [
              'Compares size, condition, street and recent sales',
              'Gives a range, shows the homes behind it and says how sure it is',
              'Drafts the report. Your valuer checks it, changes it and signs',
            ],
            sample: {
              kind: 'bars',
              title: 'Similar homes sold, $ thousand',
              values: [['Oak 3', 412], ['Oak 9', 438], ['Elm 2', 455], ['Mill 7', 429]],
              alt: 'Prices of four similar homes, highest at 455 thousand',
              rows: [{ label: 'Suggested range', value: '$425–445 thousand' }],
            },
          },
          {
            name: 'Selling a new project',
            headline: 'Sell on launch day without promising a unit twice',
            today: 'A launch brings 3,000 enquiries in one weekend, from portals, adverts and outside brokers. The price list is a PDF from Thursday. Two brokers promise the same unit, and both want the commission.',
            build: 'an AI sales agent linked to your live list of units.',
            steps: [
              'Answers questions about plans, prices and payment stages from your approved documents',
              'Offers only units that are really free, and holds one within your rules',
              'Spots a buyer sent by two brokers. Your sales head decides who gets the commission',
            ],
            sample: {
              kind: 'rows',
              title: 'Tower B, launch day',
              rows: [
                { label: 'Enquiries answered', value: '312', state: 'ok' },
                { label: 'Unit 1204', value: 'Held until 18:00', state: 'ok' },
                { label: 'One buyer, two brokers', value: 'Please decide', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Buyers and tenants',
        text: 'Repairs, rent and everyday questions',
        items: [
          {
            name: 'Repair requests',
            headline: 'Send the right person with the right part, once',
            today: 'A tenant writes “the heating is broken”. Someone calls back twice to ask what kind it is. The plumber comes, sees that it is electrical and leaves. The tenant has been cold for four days.',
            build: 'an AI agent that takes the request, asks the right questions and books the visit.',
            steps: [
              'Asks for a photo and the details a technician needs, in the tenant’s language',
              'Spots emergencies, such as gas or water, and calls your on-call person at once',
              'Suggests a simple fix, or books the right contractor and keeps the tenant informed',
            ],
            sample: {
              kind: 'chat',
              title: 'Tenant app, 19:12',
              messages: [
                'Sorry to hear that. Can you send a photo of the heater’s display?',
                'It says F28',
                'Thanks. That needs a gas engineer. Tomorrow at 8:30?',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a 2026 survey of 1,500 US renters, asking for a repair and waiting for it was the top cause of stress ([Buildium](https://www.buildium.com/resource/2026-renters-report/)).',
            },
          },
          {
            name: 'Tenant questions',
            headline: 'Answer the parking question once for everyone',
            today: 'Can I paint the wall? When is the bin day? How do I get a second key? Your manager answers the same things every day, while a leaking roof waits in the same inbox.',
            build: 'an AI assistant that knows each building and each contract.',
            steps: [
              'Answers from the house rules, the contract and notices for that building',
              'Finishes simple tasks, such as ordering a key or changing an account',
              'Passes complaints and disputes to your manager, with the history',
            ],
            sample: {
              kind: 'chat',
              title: 'Tenant app',
              messages: [
                'Hi Rosa, how can I help?',
                'Can I get a dog?',
                'Your contract allows one pet if you ask first. I can send the request to Mr Weber. Shall I?',
              ],
            },
          },
          {
            name: 'Buyers after booking',
            headline: 'Keep buyers informed until they hold the keys',
            today: 'A buyer pays in stages for two years, and calls every week to ask how far the building is. Payment requests go out late, because nobody told accounts that the fourth floor is finished.',
            build: 'an AI agent that updates each buyer and prepares the payment requests.',
            steps: [
              'Sends progress with real site photos, and answers questions about papers and dates',
              'Prepares the payment request once your engineer confirms a stage',
              'Follows loan papers, changes and snags up to handover. Your team approves each request',
            ],
            sample: {
              kind: 'rows',
              title: 'Unit 704, after booking',
              rows: [
                { label: 'Floor 7 finished', value: 'Photos sent', state: 'ok' },
                { label: 'Payment request 5', value: 'Ready to approve', state: 'ok' },
                { label: 'Bank loan letter', value: 'Missing', state: 'check' },
              ],
            },
          },
          {
            name: 'Rent, late payments',
            headline: 'Notice the missed rent on day two, and ask kindly',
            today: 'Rent arrives with the wrong reference, from a parent’s account or in two parts. Accounts sort it out by hand. Rent that is truly late is noticed after weeks, when it is already hard to repay.',
            build: 'AI that matches each payment and suggests how to follow up.',
            steps: [
              'Matches payments to tenants, also when the name or amount differs',
              'Drafts a polite reminder, or suggests a payment plan within your rules',
              'Points out tenants who may need help. Your manager decides what happens next',
            ],
            sample: {
              kind: 'rows',
              title: 'Rent, 3 May',
              rows: [
                { label: 'Matched', value: '482 of 496', state: 'ok' },
                { label: 'Paid by a parent', value: '3, please confirm', state: 'check' },
                { label: 'Reminder', value: '9 drafts to approve' },
              ],
            },
          },
          {
            name: 'Tenants who may go',
            headline: 'Talk to the tenant before the notice arrives',
            today: 'A good tenant gives notice. You hear for the first time that the lift, the noise and two slow repairs had bothered them for a year. The unit is empty for three months.',
            build: 'AI that sees which tenants may not renew, and why.',
            steps: [
              'Looks at repairs, complaints, payments and the end of the contract',
              'Shows a score, with the likely reason in plain words',
              'Suggests a next step, such as a visit or an early offer. Your manager decides',
            ],
            sample: {
              kind: 'rows',
              title: 'Contracts ending in 6 months',
              rows: [
                { label: 'Unit 12, dental clinic', value: '3 slow repairs', state: 'check' },
                { label: 'Unit 18, bakery', value: 'Asked for more space', state: 'check' },
                { label: 'Other 22 tenants', value: 'No warning signs', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'AI cameras',
        text: 'Sites, homes and shared areas, watched for you',
        items: [
          {
            name: 'Site progress',
            headline: 'See the delay in time to act',
            today: 'The site report says 80% done. It said 80% last week too. The project manager walks the floors with a paper plan and finds that two bathrooms haven’t been started.',
            build: 'AI that compares site photos with the plan and the schedule.',
            steps: [
              'Turns a walk with a phone or a 360° camera into a map of what is finished',
              'Compares it with the plan, and shows what is late or in the wrong place',
              'Predicts which delay will hold up others. Your project manager decides',
            ],
            sample: {
              kind: 'grid',
              title: 'Floor 3, bathrooms',
              count: 40,
              marked: [5, 6, 22],
              alt: 'Forty rooms, three behind schedule',
              rows: [{ label: 'Rooms 5 and 6', value: 'Pipes not started', state: 'check' }, { label: 'Other rooms', value: 'On schedule', state: 'ok' }],
            },
          },
          {
            name: 'Shared areas',
            headline: 'Clear the fire exit in minutes, on any day of the year',
            today: 'A delivery blocks the fire exit, a van stands in the loading bay all morning, and visitors circle for a parking space. Security watches forty pictures on one screen and can’t follow them all.',
            build: 'AI that watches exits, bays and parking through your cameras.',
            steps: [
              'Notices when an exit is blocked, a bay is taken too long or the parking is full',
              'Messages the person on duty, with a picture and the place',
              'Lists where it happens most, so you can change the layout or the rules',
            ],
            sample: {
              kind: 'rows',
              title: 'Tower A, 11:20',
              rows: [
                { label: 'Fire exit, level 0', value: 'Blocked 6 minutes', state: 'check' },
                { label: 'Loading bay 2', value: 'Van, 50 minutes', state: 'check' },
                { label: 'Visitor parking', value: '14 spaces free', state: 'ok' },
              ],
            },
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
          {
            name: 'Moving in and out',
            headline: 'End the argument about the scratch on the wall',
            today: 'The move-in report has twelve photos and the word “good”. Two years later the tenant says that the mark was always there. Nobody can prove it, and the deposit becomes a dispute.',
            build: 'AI that compares photos from the first day and the last.',
            steps: [
              'Guides the inspector or tenant through each room, so no photo is missing',
              'Marks what is new, and separates damage from normal wear',
              'Drafts the report. Your manager and the tenant agree on the result',
            ],
            sample: {
              kind: 'drawing',
              title: 'Apartment 4B, moving out',
              rows: [
                { label: 'Bedroom wall', value: 'New mark, 20 cm', state: 'check' },
                { label: 'Kitchen floor', value: 'Was there at move-in', state: 'ok' },
              ],
              drawing: 'moving-in-and-out',
              from: 3,
            },
          },
        ],
      },
      {
        name: 'Paperwork',
        text: 'Leases, contracts, checks and bills',
        items: [
          {
            name: 'Reading leases',
            headline: 'Never miss a break date again',
            today: 'You own forty buildings with six hundred leases, some of them scanned and changed three times. A tenant’s right to leave was in the second change, and nobody saw it until the letter arrived.',
            build: 'AI that reads every lease and keeps the important facts in one list.',
            steps: [
              'Finds rent, increases, break dates, repairs and special terms, with the page number',
              'Follows changes across all later agreements',
              'Reminds the right person months before each date. Your team confirms the reading',
            ],
            sample: {
              kind: 'rows',
              title: 'Lease, unit 12',
              rows: [
                { label: 'Rent increase', value: 'April, by index', state: 'ok' },
                { label: 'Right to leave', value: 'In 5 months', state: 'check' },
                { label: 'Roof repairs', value: 'Two versions differ', state: 'check' },
              ],
            },
          },
          {
            name: 'Due diligence',
            headline: 'Read every file in the data room',
            today: 'Three weeks to buy a building, and the data room has 4,000 files. Someone opens a folder called “Misc 2”. The missing fire certificate is found after the signature.',
            build: 'AI that reads every file and lists what is missing or risky.',
            steps: [
              'Sorts the files, and finds missing certificates, permits and contracts',
              'Compares promises in one file with facts in another',
              'Links each finding to its page, for your lawyers and engineers to judge',
            ],
            sample: {
              kind: 'rows',
              title: 'Data room, 4,120 files',
              rows: [
                { label: 'Read and sorted', value: 'All', state: 'ok' },
                { label: 'Fire certificate', value: 'Expired in 2024', state: 'check' },
                { label: 'Lease unit 7', value: 'Not signed', state: 'check' },
              ],
            },
          },
          {
            name: 'Checks and contracts',
            headline: 'Get the papers right before the signing day',
            today: 'Every sale needs identity papers, proof of where the money comes from, permits and signatures. The office chases them by email. On the day, one page is missing and everyone goes home.',
            build: 'an AI agent that collects and checks the papers for each deal.',
            steps: [
              'Collects KYC papers from buyer, seller and tenant, and reads what they send',
              'Fills in your contract from the agreed terms and shows what differs from your standard',
              'Flags cases that need a closer look. Your compliance officer decides',
            ],
            sample: {
              kind: 'rows',
              title: 'Sale, 14 Mill Road',
              rows: [
                { label: 'ID, buyer and seller', value: 'Checked', state: 'ok' },
                { label: 'Source of money', value: 'One question open', state: 'check' },
                { label: 'Contract', value: 'Draft, for your lawyer' },
              ],
            },
          },
          {
            name: 'Bills and shared costs',
            headline: 'Give every tenant a bill they can understand',
            today: 'Invoices for cleaning, lifts and water arrive on paper and by email. Someone decides which building pays and how it is shared. In spring, half of the tenants ask why it went up.',
            build: 'AI that reads each invoice, splits service charges (CAM) and explains the result.',
            steps: [
              'Reads the invoice and compares it with the contract and the order',
              'Suggests the building, the account and each tenant’s share',
              'Drafts an answer when a tenant asks about a cost. Your team approves it',
            ],
            sample: {
              kind: 'rows',
              title: 'Lift service, invoice 3308',
              rows: [
                { label: 'Price in contract', value: '$420, billed $470', state: 'check' },
                { label: 'Shared between', value: '24 tenants', state: 'ok' },
                { label: 'Account', value: 'Suggested, please confirm' },
              ],
            },
          },
        ],
      },
      {
        name: 'Building projects',
        text: 'Tenders, drawings and delays',
        items: [
          {
            name: 'Estimates and tenders',
            headline: 'Compare five bids without building five spreadsheets',
            today: 'An estimator spends two weeks measuring quantities from drawings. Then five contractors send bids, each in its own layout. One has left out the waterproofing, and you find out when the work starts.',
            build: 'AI that drafts the bill of quantities (BOQ) and compares the bids.',
            steps: [
              'Measures quantities from the drawings, for your estimator to check',
              'Puts every bid into the same layout, line by line',
              'Flags missing items and prices far from your past projects. You choose the contractor',
            ],
            sample: {
              kind: 'rows',
              title: 'Bids, concrete works',
              rows: [
                { label: 'Contractor A', value: 'All 84 items', state: 'ok' },
                { label: 'Contractor B', value: 'Waterproofing missing', state: 'check' },
                { label: 'Contractor C', value: 'Steel 30% above past jobs', state: 'check' },
              ],
            },
          },
          {
            name: 'Drawings and clashes',
            headline: 'Find the clash while it is still on paper',
            today: 'The architect moves a door. The electrician still has last month’s drawing and puts the switch behind it. Opening the wall again costs more than the wall.',
            build: 'AI that compares drawings, contracts and changes, and finds what doesn’t fit.',
            steps: [
              'Compares each new version and lists what changed, room by room',
              'Finds clashes between drawings, and points that don’t match the building rules',
              'Answers questions from the site with the current drawing attached. Your architect confirms',
            ],
            sample: {
              kind: 'rows',
              title: 'Drawing A-104, version 7',
              rows: [
                { label: 'Changes found', value: '6', state: 'ok' },
                { label: 'Door moved in room 12', value: 'Switch is behind it', state: 'check' },
                { label: 'People told', value: 'Electrician, site lead', state: 'ok' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'About 14% of the rework on building sites in 2020 came from decisions made on wrong or missing data ([Autodesk and FMI](https://www.autodesk.com/blogs/construction/autodesk-fmi-study-global-construction-industry-data-strategies/)).',
            },
          },
          {
            name: 'What holds up a project',
            headline: 'Ask what blocks a project, and who is waiting',
            today: 'The facade drawing is late, so buying waits, so the site waits. Each team knows its own part. The project head finds out on Monday, from five spreadsheets.',
            build: 'a private assistant on Rokkun ONICX™ that links drawings, schedules, purchases and approvals.',
            steps: [
              'Reads each source where it is, so nobody types the same update twice',
              'Shows where the project is late, by how many days, and who is held up',
              'Answers in Teams, and writes the weekly report. Drawings and loan papers stay on servers you control',
            ],
            sample: {
              kind: 'rows',
              title: 'Tower B, this week',
              rows: [
                { label: 'Facade drawings', value: '3 days late', state: 'check' },
                { label: 'Waiting for them', value: 'Purchasing' },
                { label: 'Permit', value: 'Signed', state: 'ok' },
              ],
            },
            more: { label: 'How private AI works', route: 'private-and-sovereign-ai' },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Deals, energy, digital twins and quick answers',
        items: [
          {
            name: 'Digital twin of a building',
            headline: 'Try the change on the model before tenants feel it',
            today: 'You want to close a floor on Fridays or replace the cooling. The engineer thinks it saves money, and a tenant fears it will be too warm. You find out by doing it, in July.',
            build: 'a digital twin: a live computer model of your building.',
            steps: [
              'Shows temperature, energy, air and use of each area as they are now',
              'Tries a change first, such as other hours or new equipment, and predicts cost and comfort',
              'Points out areas that behave differently from the model. Your engineer decides',
            ],
            sample: {
              kind: 'drawing',
              title: 'Digital twin, floors 5 and 6',
              rows: [
                { label: 'Close floor 6 on Fridays', value: 'Saves 9% energy', state: 'ok' },
                { label: 'North side, 27°', value: 'Valve stuck?', state: 'check' },
              ],
              drawing: 'digital-twin-of-a-building',
              from: 3,
            },
            more: { label: 'How a digital twin for operations works', route: 'digital-twin-operations' },
          },
          {
            name: 'Energy use',
            headline: 'Stop heating the meeting room that nobody booked',
            today: 'The building warms up at five every morning, whatever the weather and however many people come. One side is too hot, so they open the windows.',
            build: 'AI that adjusts heating and cooling to the weather and the people inside.',
            steps: [
              'Learns how fast each area warms up and when it is used',
              'Adjusts the system in small steps, inside limits you set',
              'Shows what it changed and what it saved. Your team can take over at any time',
            ],
            sample: {
              kind: 'trend',
              title: 'Cooling power, tower A',
              line: 'M0 120C60 118 110 122 160 112S250 88 300 72 360 56 400 48',
              dot: [244, 94],
              row: { label: 'Higher than the weather explains', value: 'Check valve, floor 6', state: 'check' },
            },
            fact: {
              label: 'A published result',
              text: 'An office building in New York cut the electricity for its heating and cooling by 15.8% over 11 months ([BrainBox AI, 2023 results](https://brainboxai.com/en/case-studies/cammebys-achieves-15.8-reduction-in-hvac-energy-use-and-costs)).',
            },
          },
          {
            name: 'New deals',
            headline: 'Say no to the wrong deal in an hour',
            today: 'Brokers send thirty offers a week, each a PDF in its own style. An analyst types rents and costs into a model. The good one gets the same slow treatment as the other twenty-nine.',
            build: 'AI that reads each offer and fills in your investment model.',
            steps: [
              'Takes rents, costs and tenants from the PDF and the rent list',
              'Compares them with your own buildings and your buying rules',
              'Lists what looks too good, and the questions to ask. Your team decides',
            ],
            sample: {
              kind: 'rows',
              title: 'Offer, office in Leeds',
              rows: [
                { label: 'Rents and costs', value: 'In your model', state: 'ok' },
                { label: 'Repairs budget', value: 'Half of similar buildings', state: 'check' },
                { label: 'Your rules', value: '7 of 9 met' },
              ],
            },
          },
          {
            name: 'Finding land',
            headline: 'See which plots fit before your competitors call',
            today: 'Your team learns about a plot from a broker, along with everyone else. Zoning, access, flood risk and prices sit in five different places, so checking one plot takes two days.',
            build: 'an AI agent that searches maps, planning rules and sales records every day.',
            steps: [
              'Looks for plots that match your brief, also those that are not advertised',
              'Checks zoning, access, flood risk and recent prices, with a link to each record',
              'Sketches how many units could fit. Your architect and lawyer confirm',
            ],
            sample: {
              kind: 'rows',
              title: 'New plots this week',
              rows: [
                { label: 'Plot by the ring road', value: 'Fits, 48 units', state: 'ok' },
                { label: 'Old mill site', value: 'Flood zone', state: 'check' },
                { label: 'Checked', value: '1,120 records' },
              ],
            },
          },
          {
            name: 'New agents and staff',
            headline: 'Help a new agent sell in month one',
            today: 'A new agent learns from whoever is free. They don’t know the area, the contracts or what to say when a buyer finds the price too high. Half of the good answers are in one colleague’s head.',
            build: 'an AI coach built from your best calls, rules and local knowledge.',
            steps: [
              'Answers questions from your own guides and contracts',
              'Lets a new agent practise a call with a difficult buyer',
              'Prepares each viewing with facts about the home and the street',
            ],
            sample: {
              kind: 'chat',
              title: 'Practice call',
              messages: [
                'I like it, but it is far too expensive.',
                'Two similar homes in Oak Street sold for more',
                'Good, you used facts. Now ask what budget they had in mind.',
              ],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask which buildings lose money',
            today: 'Each office and building sends its own spreadsheet. “Occupied” means something different in each one. The quarterly report is ready three weeks after the quarter.',
            build: 'a data platform and an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Brings rents, costs, repairs and sales together, with one meaning for each number',
              'Matches the same tenant or address written in different ways',
              'Answers questions, shows where each figure comes from and writes the monthly summary',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from an asset manager',
              messages: [
                'What would you like to know?',
                'Why did costs rise at Park House?',
                'Two lift repairs, $18,400. The same part failed twice, so the second may be under warranty.',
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
        key: 'site',
        name: 'Property website and search',
        short: 'People find the right home',
        outcome: 'Listing sites own your leads and show your rivals next to you. A good website of your own brings people to you directly.',
        builds: ['Search by map, budget and wishes', 'Photos, floor plans and video tours', 'Viewings booked online', 'New listings by email or WhatsApp'],
        ai: 'Understands a wish such as “quiet, near a school, some light”.',
        tools: 'Next.js · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: '3 homes for you',
            s: 'Your website',
            r: [
              ['win', 'Park Lane, 3 rooms', '$1,850', ''],
              ['win', 'Mill Road, 3 rooms', '$1,720', ''],
              ['act', 'Viewing, Tuesday 17:30', 'Booked', 'ok'],
            ],
            n: 'Quiet street, near a school',
          },
        },
      },
      {
        key: 'crm',
        name: 'Sales CRM and bookings',
        short: 'Every lead, unit and deal',
        outcome: 'Notes live in phones and leave with the broker. A CRM made for property keeps every lead, unit and deal in the business.',
        builds: [
          'Leads, buyers, sellers and viewings',
          'Free, held and sold units in each project',
          'Bookings, payment stages and commission',
          'Works on a phone between viewings',
        ],
        ai: 'Writes the note after each call.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Rosa Klein', s: 'Buyer', r: [['', 'Budget', '$450k', ''], ['', 'Viewing', 'Tuesday', 'ok'], ['', 'Call back', 'Today', 'wn']] },
        },
      },
      {
        key: 'repair',
        name: 'Maintenance app',
        short: 'From photo to finished job',
        outcome: 'Requests arrive by phone, note and email, and get lost. Here each one has a photo, an owner and a date.',
        builds: ['Requests with photos', 'Jobs for your own staff and contractors', 'Prices approved on the phone', 'Yearly checks for lifts and fire safety'],
        ai: 'Sorts requests by how urgent they are.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            t: 'Park House',
            s: 'Today',
            r: [['', 'Heating, 4B', 'Booked', 'ok'], ['', 'Leak, 2A', 'Urgent', 'wn'], ['', 'Lift check', 'Friday', '']],
          },
        },
      },
      {
        key: 'pm',
        name: 'Property management',
        short: 'Units, contracts and rent',
        outcome: 'Contracts are in folders, rent is in a spreadsheet and the history is in someone’s head. One system holds all three.',
        builds: ['Buildings, units, tenants and contracts', 'Rent, deposits and increases', 'Service charges and yearly statements', 'Reports for each owner'],
        ai: 'Reads old contracts and fills in the dates and terms.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'plan',
          data: {
            w: 240,
            t: 'Park House, by quarter',
            r: [['Unit 11', '111111'], ['Unit 12', '111120'], ['Unit 13', '011111'], ['Unit 14', '111011']],
            f: ['Unit 12', 'Renewal', 'wn'],
          },
        },
      },
      {
        key: 'build',
        name: 'Site and handover app',
        short: 'Plans, snags and sign-off',
        outcome: 'Site teams write snag lists on paper and argue later about what was agreed. Here each snag has a photo and a place on the plan.',
        builds: ['The current drawing on every phone', 'Snags with photo, place and owner', 'Daily site reports', 'Handover signed room by room'],
        ai: 'Compares site photos with the plan.',
        tools: 'Flutter · Python · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Tower A',
            s: 'Handover',
            r: [['Floor 1', 'Signed', 1], ['Floor 2', '18 of 24', 0.75], ['Snags', '6', 0.12, 1]],
            f: ['Room 212', 'Fixed', 'ok'],
          },
        },
      },
      {
        key: 'invest',
        name: 'Portfolio dashboard',
        short: 'All buildings, one picture',
        outcome: 'Owners wait weeks for a report that is old when it arrives. A dashboard shows rent, costs and empty units today.',
        builds: ['Rent, costs and value by building', 'Contracts that end soon', 'Energy use and targets', 'Reports for investors and lenders'],
        ai: 'Explains why a number moved.',
        tools: 'React · Python · Snowflake',
        sample: { draw: 'bars', data: { t: 'Empty units', s: 'By building', v: [['A', 2], ['B', 7], ['C', 3], ['D', 1]], f: ['Building B', 'Look', 'wn'] } },
      },
      {
        key: 'tenant',
        name: 'Tenant app',
        short: 'The building on their phone',
        outcome: 'Tenants call the office about keys, parcels and bills. In an app they do it themselves, and see when the repair is coming.',
        builds: ['Repairs, with photos and updates', 'Rent, bills and documents', 'Keys, visitors and shared rooms', 'News for one building or all'],
        ai: 'Answers questions about the contract and house rules.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Hello, Rosa',
            t: 'Park House, 4B',
            r: [['act', 'Heating', '8:30', ''], ['card', 'Rent, May', 'Paid', 'ok'], ['lock', 'Visitor key', 'Active', 'ok']],
            b: 'Report a problem',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff enter the same property in the CRM, the website and accounts. We link them, so a detail is entered once.',
        builds: [
          'Links between CRM, listing sites and accounts',
          'Door, meter and heating systems',
          'Checks that stop a wrong or double record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['CRM', 'users'], ['Accounts', 'card'], ['Meters', 'act'], ['Website', 'win']],
            t: 'One property',
            r: [['Price', 'Updated', 'ok'], ['Photos', 'Added', 'ok'], ['Size', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'A home is personal, and a contract can last for years. So your own people make every decision about who gets a home, what is signed, what is paid and when that happens.',
    rows: [
      {
        work: 'Who gets the home',
        ai: 'Checks that the application is complete',
        team: 'Your agent or the owner decides, by the same rules for everyone',
      },
      { work: 'Property value', ai: 'Suggests a range and shows similar sales', team: 'The valuer sets the value and signs' },
      {
        work: 'Contractors and costs',
        ai: 'Compares bids and suggests a supplier',
        team: 'Your manager chooses, and approves costs above your limit',
      },
      { work: 'Leases and contracts', ai: 'Finds dates and unusual terms', team: 'Your lawyer or manager confirms them' },
      { work: 'Viewings and simple questions', ai: 'Answers and books them', team: 'No approval needed. Your team can step in' },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your teams see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'CRM', text: 'Reads buyers, sellers, tenants and notes' },
      { name: 'Listing sites', text: 'Reads enquiries, and sends each approved listing to the sites you use' },
      { name: 'Property management', text: 'Reads units, contracts and rent' },
      { name: 'Accounts', text: 'Reads invoices and payments' },
      { name: 'Building systems', text: 'Reads meters, heating, lifts and doors where you have them' },
      { name: 'Plans and documents', text: 'Reads leases, drawings, permits and photos, also as scans' },
    ],
  },
  data: {
    heading: 'How we protect client data where you work',
    intro: 'If client or tenant data has to stay in one country, the AI can run in your own cloud account or on your own servers.',
    laws: [
      {
        region: 'United States',
        law: 'Fair Housing Act',
        text: 'AI must not treat people differently because of who they are. We test for it, and people choose the tenant.',
      },
      {
        region: 'UK and Europe',
        law: 'GDPR',
        text: 'We sign a data processing agreement and use only the client and tenant details each task needs.',
      },
      {
        region: 'United Arab Emirates',
        law: 'Personal Data Protection Law',
        text: 'We record the consent the law asks for, and limit who can see each client’s details.',
      },
      {
        region: 'India',
        law: 'RERA and DPDP Act',
        text: 'We check adverts against your registered project details, and record each client’s consent.',
      },
    ],
  },
  start: {
    intro: 'You see the result in one office or one building before you pay for more. Then we take it to the rest of your business.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'Sales and leasing', example: 'Example: answering enquiries at one office' },
      { name: 'Property management', example: 'Example: repair requests in one building' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We collect two weeks of enquiries and record how long each one waited and how many became viewings.',
          'We follow a month of repairs and record how many visits and calls each one took.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We connect your listings and calendars, and agree what AI may say about price.',
          'We agree with your managers what counts as an emergency, and who is called.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI answers in the evening and at weekends first. Your team reads each conversation.',
          'AI asks the questions and your team books the visit. We compare first-visit repairs.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, AI answers all day, and we add the next office.',
          'Once the results hold, AI books simple repairs itself, and we add the next building.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your property product from an idea to real daily use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Bay Area founders trust us, from bootstrapped builders to Series D.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI, and prove it on real listings, leases or building data. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves your users real time and add it to the product you already sell, whether it is for agents, tenants, builders or investors. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'data',
        need: 'Our property data is a mess.',
        answer: 'The same address is written five ways and half of the leases are scans. We build the pipelines that clean, match and update the data, so your AI and your maps can be trusted.',
        link: { label: 'Get your data ready', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand property.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a large owner. Every building is different.',
        answer: 'We act as your forward-deployed engineers. We connect your product to each building’s systems and the owner’s accounts, and train the staff, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who builds for the broker, the site and the tenant.',
    points: [
      {
        title: 'We start where the work happens',
        text: 'We spend time with agents, building managers and site teams, so the system fits a day on the move.',
      },
      { title: 'We build the AI and the software', text: 'One company for the website, the tenant app, the building data and the AI inside them.' },
      {
        title: 'Fair to applicants',
        text: 'Checks for equal treatment, staff approval and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One task costs your teams hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a property product',
    ],
    notFit: 'You want AI to choose tenants without a person',
    questions: [
      {
        q: 'We are a small brokerage. Is this for us?',
        a: 'Yes, if enquiries, follow-up or paperwork take hours every week. A small brokerage often needs one thing first: every lead answered and followed up. If a ready-made CRM does that, we’ll tell you to buy it. We build when it has to work with your own listings, rules and languages.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'We are a developer. Where should we start?',
        a: 'Usually where money waits. During a launch, that is the enquiries nobody has time to answer. During construction, it is the gap between a finished stage and the payment request, or bids that take weeks to compare. We look at one running project with you and pick the job that pays back first.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'Will buyers and tenants accept talking to an AI?',
        a: 'For a quick answer on a Sunday evening, most people care about the answer. The AI says that it is AI, and they can ask for a person at any time. Buying a home is a big decision, so we use AI to book the viewing and answer facts, and your agent does the talking.',
      },
      {
        q: 'Can AI choose the best tenant for us?',
        a: 'We don’t build that. Scoring people can treat groups unfairly, and in the US a tenant screening company paid more than $2 million to settle such a case in 2024. AI can check that an application is complete and answer questions. You decide, by the same rules for everyone.',
        link: {
          label: 'Read about the case',
          href: 'https://fortune.com/2024/11/21/renter-scoring-saferent-million-settle-case-algorithm-discriminating-race-income/',
        },
      },
      {
        q: 'What if the AI promises a price or a detail that is wrong?',
        a: 'It answers only from your listing data and approved documents, and says “I’ll check with the agent” when something isn’t there. You set what it may say about price. Before launch we test it with hundreds of real questions, and you see the results.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'Our leases are old scans. Can AI read them?',
        a: 'Mostly. Clear scans work well, and handwriting and poor copies need a person to look twice. The AI shows the page behind each fact and tells you when it isn’t sure. We test it on 50 of your own leases first, so you know the error rate before you decide.',
      },
      {
        q: 'We use a large property system. Can you work with it?',
        a: 'Usually. Some vendors offer a standard connection, sometimes for a fee, and others allow daily exports. We check this first. Where a vendor’s own AI does the job, we’ll tell you to use it.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'What is a digital twin of a building, and is it worth it?',
        a: 'It is a computer model that is kept up to date with real readings, so you can try a change there first. It pays off in large buildings with high energy bills or many changes. In a small building, a few sensors and good alerts usually do the job for much less.',
        link: { label: 'Read about digital twins', route: 'digital-twin-operations' },
      },
      {
        q: 'Is a computer’s valuation good enough for a bank?',
        a: 'It helps your valuer work faster, and it doesn’t replace their signature. The AI shows similar sales and gives a range. Unusual homes and thin markets need more judgement, and the report says so.',
      },
      {
        q: 'Brokers don’t like new tools. Why would they use this one?',
        a: 'Because it gives them something on the first day: enquiries already answered, viewings in the calendar and notes written after each call. It works on the phone, between two viewings. We start with a few brokers who want it and change it with them.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how many offices, buildings or languages you need, and how tidy the data is. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are a proptech startup. Do you build it, or join us?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as owners, developers or agent networks, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'Where can our product get property data from?',
        a: 'From your customers’ own systems, public registers, map services and paid data providers. Copying data from listing sites is often against their terms, so we don’t build on that. We help you choose sources you may use, and design the product so that you can change one later.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us which calls and papers never stop.',
    text: 'Pick one job that takes too long, such as following up leads, comparing bids or booking repairs. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Brokers, builders and managers',
    top: ['Lead follow-up', 'Site progress', 'Repair requests'],
    same: { calls: 'Enquiries answered', docs: 'Reading leases', early: 'Site progress', data: 'Answers from data' },
  },
};
