/* Manufacturing: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const manufacturing: IndustryContent = {
  meta: {
    title: 'AI consulting for manufacturing companies · Rokkun',
    description: 'AI consulting and software for manufacturing companies: visual inspection, predictive maintenance, quotes and scheduling. See what we can build for each team.',
  },
  name: 'Manufacturing',
  hero: {
    line1: 'More good parts.',
    line2: 'Fewer lost hours.',
    lead: 'We build AI and software for manufacturers that cut defects, stoppages and paperwork.',
  },
  problem: {
    heading: 'Your factory makes parts, but small delays eat up the day.',
    intro: 'These are the everyday tasks that slow each of your teams down today. Next to each one you can see the part that AI can take over, and what your own people still do.',
    cards: [
      {
        title: 'Supervisors',
        text: 'They type numbers into a report at the end of the shift, when they should be on the floor.',
        help: 'AI collects the numbers and writes the shift summary. The supervisor checks it.',
      },
      {
        title: 'Quality teams',
        text: 'They check samples by eye and find a bad batch after it has been made.',
        help: 'AI looks at every part and points out the ones to check.',
      },
      {
        title: 'Maintenance',
        text: 'They repair what has already stopped, often without the right part.',
        help: 'AI warns them days earlier and says which part to have ready.',
      },
      {
        title: 'Sales, purchasing',
        text: 'They wait for each other’s prices, dates and stock numbers.',
        help: 'AI finds the numbers, drafts the quote or the order and flags what is late.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your factory teams work.',
    teams: [
      {
        team: 'Sales, design',
        items: [
          {
            name: 'Quotes and RFQs',
            headline: 'Send the quote while the customer is still comparing',
            today: 'A customer sends a drawing and asks for a price. Estimating looks for a similar old job, asks purchasing for material prices and types it all into a spreadsheet. The answer goes out a week later, and another supplier already has the order.',
            build: 'an AI assistant that reads the request and prepares the quote.',
            steps: [
              'Reads the drawing, quantities and terms from the customer’s email',
              'Finds similar past jobs, with what they cost and how long they took',
              'Drafts the price from your rules. Your estimator checks and sends it',
            ],
            sample: {
              kind: 'rows',
              title: 'Request, 2,000 brackets',
              rows: [
                { label: 'Similar past jobs', value: '3 found', state: 'ok' },
                { label: 'Steel price', value: 'Updated today', state: 'ok' },
                { label: 'Tolerance on hole 4', value: 'Ask the customer', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a 2025 survey of 200 US manufacturers, wholesalers and distributors, 88% said they had lost deals because quotes were slow or inefficient ([Digital Commerce 360](https://www.digitalcommerce360.com/2025/10/21/survey-manufacturers-lose-revenue-to-manual-quoting/amp/)).',
            },
          },
          {
            name: 'Design from past parts',
            headline: 'Stop designing the same part twice',
            today: 'An engineer draws a new bracket from scratch because nobody remembers that a nearly identical one was made four years ago. The old drawing, the test report and the lesson learned sit in three folders.',
            build: 'AI that searches past designs by shape, material and use.',
            steps: [
              'Finds similar parts from a drawing, a 3D model or a plain description',
              'Shows what went wrong last time, from test reports and complaints',
              'Drafts a first version or a bill of materials (BOM) for your engineer to work on',
            ],
            sample: {
              kind: 'rows',
              title: 'New bracket, 4 mm steel',
              rows: [
                { label: 'Closest past part', value: '92% similar', state: 'ok' },
                { label: 'Past complaint', value: 'Cracked near bend', state: 'check' },
                { label: 'Suggested change', value: 'Wider bend radius' },
              ],
            },
          },
          {
            name: '“Where is my order?”',
            headline: 'Answer customers from your desk',
            today: 'A customer calls to ask if Thursday’s delivery is safe. Customer service calls planning, planning asks the supervisor, and the supervisor goes to look. The customer hears back in the afternoon, sometimes with a guess.',
            build: 'an AI assistant that knows where every order stands.',
            steps: [
              'Reads orders, production and shipping data to see where each order is',
              'Answers customers by email or in your portal, in their language',
              'Warns your team first when an order is likely to be late',
            ],
            sample: {
              kind: 'chat',
              title: 'Customer portal',
              messages: ['How can I help with your order?', 'Will order 7731 ship on Thursday?', 'Yes. It passed final check this morning and is being packed.'],
            },
          },
          {
            name: 'Complaints, 8D reports',
            headline: 'See that twelve complaints are one problem',
            today: 'Complaints arrive by email, phone and photos, in different words. Each one is answered on its own. Months later someone notices that they all came from the same week and the same supplier batch.',
            build: 'AI that reads every complaint and finds what they share.',
            steps: [
              'Reads emails, photos and service reports, and sorts them by part and fault',
              'Links them to the batch, machine and shift that made the part',
              'Drafts the reply and the 8D report for your quality engineer',
            ],
            sample: {
              kind: 'bars',
              title: 'Complaints by production week',
              values: [['W31', 2], ['W32', 1], ['W33', 12], ['W34', 3], ['W35', 2]],
              alt: 'Complaints by production week, highest in week 33 at 12',
              rows: [{ label: 'Week 33', value: 'Same seal supplier', state: 'check' }],
            },
          },
        ],
      },
      {
        team: 'Production, quality',
        items: [
          {
            name: 'Visual inspection',
            headline: 'Catch the crack before it reaches your customer',
            today: 'An inspector looks at hundreds of parts in a shift. Small scratches, cracks and gaps are easy to miss in the seventh hour. The bad part is found at the end of the line, or by your customer.',
            build: 'a camera and AI that check every part, not a sample.',
            steps: [
              'Looks at each part as it passes and marks anything unusual',
              'Learns from your own good and bad parts, with your inspectors correcting it',
              'Moves doubtful parts aside. Your inspector decides what is scrap',
            ],
            sample: {
              kind: 'drawing',
              title: 'Camera, station 6',
              rows: [{ label: 'Part 4, possible crack', value: 'Inspector to check', state: 'check' }],
              drawing: 'visual-inspection',
              from: 4,
            },
            fact: {
              label: 'A published result',
              text: 'Beko, the appliance maker, cut one type of sheet-metal joining defect by 66% with AI that adjusts the process ([World Economic Forum, 2024](https://www.weforum.org/stories/2024/10/ai-transforming-factory-floor-artificial-intelligence/)).',
            },
          },
          {
            name: 'Scrap and root cause',
            headline: 'Find the cause in the data, not in a meeting',
            today: 'Scrap doubles on Tuesday night. Was it the material, the temperature, the tool or the new operator? Engineers compare spreadsheets for days, change several things at once and hope.',
            build: 'AI that compares good and bad batches and points to what changed.',
            steps: [
              'Brings together machine settings, material batches, tools and test results',
              'Shows which differences go together with the bad parts',
              'Suggests what to test first. Your engineer confirms the cause',
            ],
            sample: {
              kind: 'rows',
              title: 'Scrap, Tuesday night',
              rows: [
                { label: 'Oven temperature', value: 'Normal', state: 'ok' },
                { label: 'Material batch', value: 'New since 22:00', state: 'check' },
                { label: 'Suggested test', value: 'Moisture of batch 88' },
              ],
            },
          },
          {
            name: 'Production schedule',
            headline: 'Replan in minutes when a machine stops',
            today: 'The plan is ready on Monday. By Tuesday a machine is down, a rush order arrives and material is late. The planner moves boxes in a spreadsheet for hours, and nobody is sure which customer will now wait.',
            build: 'AI that rebuilds the schedule and shows what each choice means.',
            steps: [
              'Knows your machines, tools, changeover times and delivery dates',
              'Suggests a new order of jobs after every change, with fewer changeovers',
              'Shows which deliveries are at risk. The planner picks the plan',
            ],
            sample: {
              kind: 'rows',
              title: 'Press 3 stopped, 10:40',
              rows: [
                { label: 'Jobs moved to press 5', value: '4', state: 'ok' },
                { label: 'Changeovers saved', value: '2', state: 'ok' },
                { label: 'Order 7731', value: 'One day late, tell customer', state: 'check' },
              ],
            },
          },
          {
            name: 'Digital twin of a line',
            headline: 'Test the change before you move the machine',
            today: 'You think a second welding robot will fix the bottleneck. You buy it, move the line for a week, and find that the queue has moved to painting. In a real factory, every trial costs production.',
            build: 'a digital twin: a live computer model of your line that you can experiment on.',
            steps: [
              'Copies your line from real cycle times, stoppages and changeovers',
              'Tries new layouts, machines, shifts or order mixes, and shows what each would produce',
              'Stays up to date with the real line, so you can use it again for the next question',
            ],
            sample: {
              kind: 'drawing',
              title: 'Digital twin, line 2',
              rows: [
                { label: 'Today', value: '412 parts a day' },
                { label: 'With a second welder', value: '468 parts a day', state: 'ok' },
                { label: 'With one more shift', value: '440 parts a day' },
              ],
              drawing: 'digital-twin-of-a-line',
              from: 2,
            },
            fact: {
              label: 'A published result',
              text: 'One manufacturer replanned an assembly plant with a digital twin and cut monthly costs by 5% to 7%, mostly overtime ([McKinsey](https://www.mckinsey.com/capabilities/operations/our-insights/digital-twins-the-next-frontier-of-factory-optimization)).',
            },
            more: { label: 'How a digital twin for operations works', route: 'digital-twin-operations' },
          },
        ],
      },
      {
        team: 'Maintenance, safety',
        items: [
          {
            name: 'Predictive repairs',
            headline: 'Repair the machine before it stops',
            today: 'A bearing gets warmer for two weeks and nobody sees it. On Friday the machine stops, the spare part is not in stock and thirty people wait.',
            build: 'AI that watches your machines and warns you days before a failure.',
            steps: [
              'Follows temperature, vibration and power readings, where machines provide them',
              'Compares them with past failures and repair notes',
              'Tells maintenance what to check, how urgent it is and which spare part to have ready',
            ],
            sample: {
              kind: 'trend',
              title: 'Main drive, press 3',
              line: 'M0 126C70 124 120 120 170 113S260 90 300 71 360 50 400 42',
              dot: [252, 95],
              row: { label: 'Vibration rising for 9 days', value: 'Check bearing', state: 'check' },
            },
            fact: {
              label: 'A published result',
              text: 'BMW’s Regensburg plant avoids about 500 minutes of assembly stoppages a year with a system like this, using data its conveyors already produced ([BMW Group, 2023](https://newsroom.bmwgroup.com/global/smart-maintenance-using-artificial-intelligence)).',
            },
          },
          {
            name: 'Digital twin of a machine',
            headline: 'Find the best settings without risking a batch',
            today: 'Only two people know how to set the oven for a new alloy. They try, measure and try again, and the first parts go to scrap. When one of them is on holiday, nobody dares to touch it.',
            build: 'a digital twin of the machine that predicts the result of each setting.',
            steps: [
              'Learns how the machine behaves from its past runs and sensor data',
              'Predicts quality, energy use and wear for a new setting before you try it',
              'Suggests a safe starting point. Your operator decides and starts the run',
            ],
            sample: {
              kind: 'dash',
              title: 'Oven 2, three settings tried on the twin',
              figures: [
                { label: 'Good parts', value: '97%', line: 0 },
                { label: 'Energy per batch', value: '−8%', line: 1 },
                { label: 'Cycle time', value: '41 min', line: 2 },
              ],
            },
            more: { label: 'How a digital twin of a machine works', route: 'digital-twin-physical-assets' },
          },
          {
            name: 'Repair help on the spot',
            headline: 'Put your best technician’s knowledge in every pocket',
            today: 'A machine shows error E-214 at 2 am. The manual has 600 pages, and the person who fixed it last time has retired. The night shift waits for the morning.',
            build: 'an AI assistant that answers from your manuals and past repairs.',
            steps: [
              'Takes a question by voice, by text or with a photo of the machine',
              'Answers with the steps, the tool and the page they came from',
              'Saves what worked, so the next shift finds it. It tells people when to stop and call an expert',
            ],
            sample: {
              kind: 'chat',
              title: 'Technician’s phone, 02:10',
              messages: [
                'What do you see?',
                'Error E-214, press won’t start',
                'Usually the guard sensor. Lock out the press first, then check plug X4. Manual, page 312.',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'US manufacturers could have 1.9 million jobs unfilled by 2033 if skills gaps are not closed ([The Manufacturing Institute and Deloitte](https://www.themanufacturinginstitute.org/manufacturers-need-as-many-as-3-8-million-new-employees-by-2033/)).',
            },
          },
          {
            name: 'Safety on the floor',
            headline: 'See a near miss before it becomes an accident',
            today: 'A forklift passes close to people at the same corner every afternoon. Nobody reports it because nothing happened. You learn about the risk from the accident report.',
            build: 'AI that uses your cameras to spot unsafe moments, without naming people.',
            steps: [
              'Notices people in danger zones, missing helmets and close calls with forklifts',
              'Counts where and when they happen, with faces blurred',
              'Alerts the shift lead when someone is at risk, and shows where to change the floor',
            ],
            sample: {
              kind: 'grid',
              title: 'Close calls this week, by area',
              count: 40,
              marked: [6, 7, 14, 29],
              alt: 'Forty floor areas, four with close calls',
              rows: [{ label: 'Corner by dock 2', value: '5 close calls', state: 'check' }, { label: 'Helmets worn', value: 'Two areas to improve' }],
            },
          },
          {
            name: 'Energy use',
            headline: 'Know which machine is wasting power tonight',
            today: 'The electricity bill is one number for the whole plant. Compressors run all weekend, ovens heat up two hours early, and nobody can say what a single product costs in energy.',
            build: 'AI that explains your energy use and suggests a cheaper way to run.',
            steps: [
              'Splits energy use by machine, shift and product',
              'Finds waste, such as air leaks or machines running empty',
              'Suggests when to start ovens and heavy jobs, if your power price changes by the hour',
            ],
            sample: {
              kind: 'bars',
              title: 'Power used at night, kW',
              values: [['Air', 84], ['Ovens', 41], ['Paint', 22], ['Light', 12]],
              alt: 'Night power by use, highest for compressed air at 84',
              rows: [{ label: 'Compressed air', value: 'Likely leak, hall B', state: 'check' }],
            },
          },
        ],
      },
      {
        team: 'Supply, stock',
        items: [
          {
            name: 'Demand forecast',
            headline: 'Plan for the orders that are coming, not last year’s',
            today: 'Sales sends a hopeful number, planning adds a bit and purchasing adds more. You end the quarter with too much of one product and overtime on another.',
            build: 'AI that predicts orders for each product and shows how sure it is.',
            steps: [
              'Learns from past orders, seasons, customer forecasts and open quotes',
              'Gives a range, not one number, so you can see the risk',
              'Shows where sales and the forecast disagree. Your planners decide',
            ],
            sample: {
              kind: 'bars',
              title: 'Expected orders, pump P40',
              values: [['Jan', 310], ['Feb', 290], ['Mar', 420], ['Apr', 380], ['May', 350]],
              alt: 'Expected orders by month, highest in March at 420',
              rows: [{ label: 'March', value: 'Above sales plan', state: 'check' }],
            },
          },
          {
            name: 'Parts and materials',
            headline: 'Order the bolt before the line runs out of it',
            today: 'The ERP says 400 seals, the shelf says 40. A buyer finds out when the line stops, then pays for express delivery. Next to it lie three years’ supply of something else.',
            build: 'AI that predicts what you will need and suggests each order.',
            steps: [
              'Works out what each production plan needs, and by when',
              'Spots stock numbers that are probably wrong and asks for a count',
              'Drafts orders for your buyer to approve',
            ],
            sample: {
              kind: 'rows',
              title: 'To order this week',
              rows: [
                { label: 'Seal 18 mm', value: 'Out in 6 days', state: 'check' },
                { label: 'Steel sheet 2 mm', value: 'Order drafted', state: 'ok' },
                { label: 'Bearing 6204', value: '3 years in stock', state: 'check' },
              ],
            },
          },
          {
            name: 'Late suppliers',
            headline: 'Hear about the late delivery while you can still act',
            today: 'Buyers send the same email every week: “Is our order on time?” Some suppliers answer, some don’t. The one that matters is late, and you find out on the day.',
            build: 'an AI agent that follows every open order with every supplier.',
            steps: [
              'Asks suppliers for updates and reads their replies, in any language',
              'Compares new dates with your production plan and flags the ones that hurt',
              'Suggests what to do, such as another supplier or a change to the plan',
            ],
            sample: {
              kind: 'rows',
              title: 'Open orders, this morning',
              rows: [
                { label: 'Confirmed on time', value: '118', state: 'ok' },
                { label: 'No reply yet', value: '7, reminded' },
                { label: 'Castings, supplier in Pune', value: '8 days late', state: 'check' },
              ],
            },
          },
          {
            name: 'Certificates and shipping papers',
            headline: 'Clear the goods without checking paper by paper',
            today: 'Every delivery comes with material certificates, packing lists and customs forms. Someone compares the numbers by hand. One wrong code holds the truck at the border.',
            build: 'AI that reads each document and compares it with the order.',
            steps: [
              'Reads certificates, packing lists and customs papers, also as scans',
              'Checks quantities, material grades and codes against the order',
              'Drafts your own shipping papers and flags what a person must check',
            ],
            sample: {
              kind: 'rows',
              title: 'Delivery 5512, steel',
              rows: [
                { label: 'Material grade', value: 'Matches order', state: 'ok' },
                { label: 'Weight', value: 'Differs by 40 kg', state: 'check' },
                { label: 'Certificate', value: 'Filed to batch 88', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        team: 'Finance, HR, data',
        items: [
          {
            name: 'Supplier invoices',
            headline: 'Pay the right amount without checking every line',
            today: 'An invoice says 500 pieces, the delivery note says 480 and the order has another price. Finance emails purchasing, purchasing asks the warehouse, and the discount for early payment is gone.',
            build: 'AI that compares every invoice with the order and the delivery.',
            steps: [
              'Reads each invoice and matches it',
              'Passes the ones that agree for payment, within limits you set',
              'Explains each difference and asks the right person',
            ],
            sample: {
              kind: 'rows',
              title: 'Invoices, this morning',
              rows: [
                { label: 'Match in full', value: '64 of 71', state: 'ok' },
                { label: 'Price differs', value: '4', state: 'check' },
                { label: 'Short delivery', value: '3, warehouse asked', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'One invoice costs $9.40 to process on average, and $2.78 at the most efficient companies ([Ardent Partners, 2025, via Tipalti](https://tipalti.com/resources/learn/cost-per-invoice/)).',
            },
          },
          {
            name: 'Shift cover and skills',
            headline: 'Know who can run the machine when someone is ill',
            today: 'Two people call in sick at 5:30. The supervisor needs someone trained on the bending machine and works down a phone list. The skills sheet on the wall is from last year.',
            build: 'AI that matches people, skills and shifts.',
            steps: [
              'Keeps skills, training and certificates up to date for each person',
              'Suggests who can cover a gap, within working hours rules',
              'Shows which skills only one person has, so you can train the next. The supervisor decides',
            ],
            sample: {
              kind: 'rows',
              title: 'Early shift, two people missing',
              rows: [
                { label: 'Trained on bending', value: '3 people' },
                { label: 'Rested and available', value: '2, one said yes', state: 'ok' },
                { label: 'Oven setting', value: 'Only one person knows it', state: 'check' },
              ],
            },
          },
          {
            name: 'Training new people',
            headline: 'Get a new colleague working safely in days',
            today: 'A new operator follows someone around for weeks. Instructions are long, out of date or in a language they don’t read well. Mistakes teach the rest.',
            build: 'AI that turns your instructions and videos into short, clear lessons.',
            steps: [
              'Turns a video of your expert at work into steps with pictures',
              'Translates them for each person and asks a few questions at the end',
              'Your expert checks every step before it is used on the floor',
            ],
            sample: {
              kind: 'rows',
              title: 'Packing station, day 2',
              rows: [
                { label: 'Steps learned', value: '9 of 12', state: 'ok' },
                { label: 'Language', value: 'Polish' },
                { label: 'Lifting check', value: 'Repeat with trainer', state: 'check' },
              ],
            },
          },
          {
            name: 'Audits and PPAP files',
            headline: 'Be ready for the audit on any day of the year',
            today: 'A customer audit is announced and the quality team disappears for two weeks. They collect test records, calibration dates and signatures from folders, and find a gap the evening before.',
            build: 'AI that keeps the evidence together all year.',
            steps: [
              'Finds the record behind each audit question, with a link to it',
              'Pre-fills PPAP files, control plans and test reports from your data',
              'Shows missing or expired records early. Your quality manager signs',
            ],
            sample: {
              kind: 'rows',
              title: 'Customer audit, 14 May',
              rows: [
                { label: 'Questions with evidence', value: '86 of 90', state: 'ok' },
                { label: 'Calibration, gauge 7', value: 'Expired', state: 'check' },
                { label: 'Approval file', value: 'Draft, not signed' },
              ],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why output fell, and get the answer in a minute',
            today: 'Machine data, orders and costs sit in different systems, and supervisors type numbers into a spreadsheet at the end of the shift. The report says OEE fell by 6%. It doesn’t say why.',
            build: 'a data platform and an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Brings machine, order, quality and cost data together, and fixes names that don’t match',
              'Explains OEE, scrap and downtime, and shows where each number comes from',
              'Writes the shift summary by itself, so supervisors can stay on the floor',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a plant manager',
              messages: [
                'What would you like to know?',
                'Why was line 2 down on Tuesday?',
                'Three stops at welding, 94 minutes. Two were waiting for gas bottles.',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a 2026 survey of more than 600 US manufacturing leaders, 65% of supervisors were said to spend up to four hours a shift on manual data work ([L2L, via Supply Chain 24/7](https://www.supplychain247.com/article/manufacturers-waste-hours-per-shift-on-manual-data-work/news)).',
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
        key: 'mes',
        name: 'Production tracking (MES)',
        short: 'Every order, live on screen',
        outcome: 'You know what was made only when the shift ends. Here you see each order, machine and stop as it happens.',
        builds: [
          'Orders, progress and scrap by station',
          'Machine stops, with a reason in one tap',
          'Work instructions shown at the station',
          'A full history for each batch or part',
        ],
        ai: 'Sums up each shift and points out the stops that cost the most.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            w: 240,
            t: 'Line 2',
            s: 'Early shift',
            r: [['Order 7731', '412 of 480', 0.86], ['Order 7740', '96 of 300', 0.32], ['Scrap', '7', 0.08, 1]],
            f: ['Welding stopped', '12 min', 'wn'],
          },
        },
      },
      {
        key: 'quote',
        name: 'Quoting tool',
        short: 'From drawing to price',
        outcome: 'Prices live in one person’s spreadsheet. A quoting tool uses the same rules for everyone and keeps every version.',
        builds: [
          'Material, machine and labour costs',
          'Product options with rules for what fits',
          'Approval for large discounts',
          'A quote document in your design',
        ],
        ai: 'Reads the customer’s request and fills in the first draft.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            t: 'Quote 2208',
            s: '2,000 pcs',
            r: [['', 'Material', 'Priced', 'ok'], ['', 'Machine time', '14 h', ''], ['', 'Discount', 'Approve', 'wn']],
          },
        },
      },
      {
        key: 'maint',
        name: 'Maintenance app (CMMS)',
        short: 'Repairs, parts and history',
        outcome: 'Repairs are reported by phone and written on paper. An app gives each machine its own history.',
        builds: ['Fault reports with a photo', 'Planned service and checklists', 'Spare parts, stock and orders', 'Works offline on the shop floor'],
        ai: 'Suggests the likely cause from earlier repairs.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Press 3', s: 'Today', r: [['', 'Bearing', 'Check', 'wn'], ['', 'Spare part', 'In stock', 'ok'], ['', 'Service', 'Friday', '']] },
        },
      },
      {
        key: 'twin',
        name: 'Digital twin',
        short: 'Your plant on a screen',
        outcome: 'You can’t experiment on a running line. A digital twin is a working model of it, fed with real data, where you can.',
        builds: [
          'A live view of lines, machines and stock',
          'A place to try layouts, shifts and orders',
          'Links to machine and order data',
          'Comparison of each plan before you choose',
        ],
        ai: 'Tries thousands of plans and shows you the best few.',
        tools: 'Python · React · TimescaleDB',
        sample: {
          draw: 'bars',
          data: { w: 240, t: 'Parts a day', s: '4 plans', v: [['Now', 412], ['A', 440], ['B', 468], ['C', 431]], f: ['Plan B', 'Best', 'ok'] },
        },
      },
      {
        key: 'qms',
        name: 'Quality system',
        short: 'Checks, faults and audits',
        outcome: 'Test results are on paper and audits take weeks. Here each check is recorded once and is easy to find.',
        builds: [
          'Test plans and results by part',
          'Faults, causes and corrective action',
          'Calibration dates for each gauge',
          'Files ready for customer audits',
        ],
        ai: 'Drafts the fault report from the photos and notes.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Batch 88', s: 'Steel', r: [['', 'Size', 'Passed', 'ok'], ['', 'Surface', '2 marks', 'wn'], ['', 'Released', 'No', '']] },
        },
      },
      {
        key: 'ware',
        name: 'Warehouse (WMS)',
        short: 'Find it, pick it, ship it',
        outcome: 'People search for parts that the system says are there. Scanning each move keeps the numbers right.',
        builds: ['Scanning on a phone or handheld', 'Storage places and picking routes', 'Stock counts without closing', 'Labels and shipping papers'],
        ai: 'Suggests where to store fast-moving parts.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'plan',
          data: { t: 'Aisle B', r: [['Shelf 1', '111011'], ['Shelf 2', '010112'], ['Shelf 3', '110100']], f: ['Seal 18 mm', 'Found', 'ok'] },
        },
      },
      {
        key: 'portal',
        name: 'Customer and dealer portal',
        short: 'Orders without the phone calls',
        outcome: 'Customers call for prices, drawings and delivery dates. In a portal they find them, and order spare parts at night.',
        builds: [
          'Orders, delivery dates and documents',
          'Spare parts found by machine or picture',
          'Prices and terms for each customer',
          'Complaints with photos, and their status',
        ],
        ai: 'Finds the right spare part from a photo or a description.',
        tools: 'Next.js · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Hello, Meera',
            t: 'Order 7731',
            r: [['doc', 'Drawing', 'Rev C', ''], ['tick', 'Final check', 'Passed', 'ok'], ['act', 'Delivery', 'Thu', '']],
            b: 'Order a spare part',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected machines and systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Machines, orders and accounts don’t talk to each other, so people retype numbers. We link them.',
        builds: [
          'Links between machines, orders and accounts',
          'Small boxes that read older machines',
          'Checks that stop wrong or missing values',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags readings that look wrong, for your team to check.',
        tools: 'Python · Kafka · OPC UA',
        sample: {
          draw: 'wire',
          data: {
            src: [['Presses', 'act'], ['Orders', 'doc'], ['Quality', 'tick'], ['Stock', 'db']],
            t: 'Plant data',
            r: [['Output', 'Live', 'ok'], ['Scrap', 'Live', 'ok'], ['Oven 2', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'A wrong decision can hurt someone or stop a customer’s line. So your own engineers and supervisors approve anything that affects safety, quality or delivery to a customer.',
    rows: [
      { work: 'Scrap or good part', ai: 'Marks parts that look unusual', team: 'The inspector decides on scrap or rework' },
      {
        work: 'Machine settings',
        ai: 'Suggests a start and shows the likely result',
        team: 'The operator sets it and starts the run',
      },
      { work: 'Repairs', ai: 'Warns of a likely failure and lists the parts', team: 'Maintenance decides when to stop it' },
      { work: 'Production plan', ai: 'Prepares options and shows orders at risk', team: 'The planner chooses the plan' },
      {
        work: 'Order updates and reminders',
        ai: 'Sends them to customers and suppliers',
        team: 'No approval needed. Your team can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your teams see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'ERP', text: 'Reads orders, parts and stock' },
      { name: 'Machines and sensors', text: 'Reads speed, temperature and stops from PLC and SCADA, also on older machines' },
      { name: 'MES and quality', text: 'Reads progress, test results and scrap for each order' },
      { name: 'Drawings and design', text: 'Reads drawings, 3D models and parts lists, with every version' },
      { name: 'Warehouse', text: 'Reads stock, deliveries and storage places' },
      { name: 'Cameras', text: 'Reads pictures from the line' },
    ],
  },
  data: {
    heading: 'The rules we build for',
    intro: 'If drawings and process data can’t leave your site, the AI can run in your own cloud account or on a computer next to the line.',
    laws: [
      {
        region: 'Europe',
        law: 'AI Act',
        text: 'We check early whether your AI counts as high risk, for example when it is part of a machine’s safety function.',
      },
      {
        region: 'Europe',
        law: 'Cyber Resilience Act',
        text: 'Makers of connected products must now report serious security problems. We build in the records you need.',
      },
      {
        region: 'UK and Europe',
        law: 'GDPR',
        text: 'Cameras can film people. We blur faces or count without names, and help you explain it to your staff.',
      },
      { region: 'India', law: 'DPDP Act', text: 'We use only the staff details a task needs, and record what they are used for.' },
    ],
  },
  start: {
    intro: 'You see the result on one line or one product before you pay for more. Then we take it to the next line and the next plant.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'Quality', example: 'Example: spotting surface defects on one line' },
      { name: 'Office', example: 'Example: preparing quotes for one product family' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We collect pictures of good and bad parts, and count how many defects get past the check today.',
          'We follow 30 past requests and record how long each quote took and how many you won.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We set up the camera and light with your team, and agree what counts as a defect.',
          'We connect past jobs, prices and costing rules.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI marks the parts and your inspector checks each one. We compare both for several weeks.',
          'AI drafts each quote and your estimator corrects it. We track the time and the corrections.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, AI passes clear cases by itself, and we add the next line.',
          'Once your team trusts the drafts, we add the next product family.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your industrial product from an idea to real use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'We built and deployed camera AI that watches moulding presses for a components maker in Asia.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI, and prove it on real factory data or pictures. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'device',
        need: 'Our hardware works. The software is behind.',
        answer: 'We build the app, the cloud and the AI around your sensor, robot or machine, so customers buy the answers and not only the device.',
        link: { label: 'Build the product around it', route: 'product-engineering' },
      },
      {
        kind: 'demo',
        need: 'Our AI works in the demo, but not in a real plant.',
        answer: 'Dust, bad light, old machines and missing data break most demos. We train on real conditions, build the data pipelines, and make the AI run on site when the internet is down.',
        link: { label: 'Improve your AI', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand factories.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'The first plant is live. The next ten are all different.',
        answer: 'We act as your forward-deployed engineers. We connect your product to each plant’s machines and systems, and answer the IT team’s security questions, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who knows that the line can’t stop for software.',
    points: [
      {
        title: 'We start on the shop floor',
        text: 'We spend time with operators, inspectors and planners, so the system fits a real shift, gloves and noise included.',
      },
      { title: 'We build the AI and the software', text: 'One company for the machine data, the screens on the line and the AI inside them.' },
      {
        title: 'Built to run beside production',
        text: 'We test next to the running line first. Your people approve the results, and we are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One problem costs your plant hours or scrap every week',
      'Someone can decide on budget and system access',
      'Or you are building an industrial product',
    ],
    notFit: 'You want AI to run a safety function with no person or safety system behind it',
    questions: [
      {
        q: 'Our machines are 20 years old. Can AI still use their data?',
        a: 'Often, yes. Many older machines have signals that a small box can read, and a sensor on the outside can add temperature, vibration or power. Some problems need no machine data at all, such as quotes, invoices or camera checks. We look at your machines first and tell you what is realistic.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'Will the AI slow down or stop our line?',
        a: 'We design it so that it can’t. It reads data next to the line and is not part of the machine’s safety controls. If it fails, your line keeps running as it does today. We only let it trigger anything on a machine if you ask for that, and after it has been tested with your engineers.',
      },
      {
        q: 'How many pictures of defects do you need?',
        a: 'It depends on the part. For a clear surface fault, a few hundred pictures can be enough to see if the idea works. Rare defects are harder, so we also teach the AI what a good part looks like and let it flag anything different. Good light matters as much as the number of pictures.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'What if the camera rejects good parts?',
        a: 'At first it will reject some. That is why it runs beside your inspectors for several weeks, and they correct it. You decide how strict it should be: a safety part and a hidden cover don’t need the same limit. You see both numbers, defects missed and good parts rejected.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'What is a digital twin, and do we need one?',
        a: 'It is a computer model of a machine or a line that is kept up to date with real data, so you can try a change there first. It pays off when a wrong decision is expensive, such as a new layout or an extra shift. If you don’t yet know your real cycle times and stops, start by recording those.',
        link: { label: 'See the digital twin use cases', hash: 'use-cases' },
      },
      {
        q: 'We make many products in small batches. Can AI work?',
        a: 'Yes, but choose the problem with care. Quotes, scheduling, finding past designs and machine warnings work well with a wide mix. Camera checks take more effort because each part looks different, so we start with the product family you make most.',
      },
      {
        q: 'Do our drawings and recipes stay secret?',
        a: 'Yes. The AI can run in your own cloud account or on a computer in your plant, and AI services may not train on your data. We are ISO 27001 certified, and we sign an NDA before you send us the first drawing.',
        link: { label: 'Read about private AI', route: 'private-and-sovereign-ai' },
      },
      {
        q: 'How do we get operators and the works council on board?',
        a: 'Early, and in person. We show what the system records, what it doesn’t and who can see it. Cameras look at parts, not at people, unless the use case is safety, and then faces are blurred. A tool that saves operators from typing usually gets support faster than one that watches them.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many machines or systems we connect, whether cameras or sensors are needed, and how tidy the data is. You pay a fixed fee for an agreed scope, or time and materials. Hardware is bought by you or your supplier.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts or in your plant. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are an industrial tech startup. Do you build the product, or join our team?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, we can also set the product up at each plant.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'Our device is sold in Europe. What changed in 2026?',
        a: 'Since 11 September 2026 you must report actively exploited security holes and serious incidents, with a first alert within 24 hours. Since 12 September, new connected products must also let users get at the data they produce. Most other security duties follow in December 2027. We build logging, updates and data access into the product, and your lawyer confirms the details.',
        link: {
          label: 'Read a legal summary',
          href: 'https://www.faegredrinker.com/en/insights/publications/2026/9/september-2026-eu-compliance-deadlines-for-connected-product-manufacturers',
        },
      },
    ],
  },
  closing: {
    heading: 'Tell us what slows your factory down.',
    text: 'Pick one problem that keeps coming back, such as scrap, stoppages or late quotes. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Factories and component makers',
    top: ['Quotes and RFQs', 'Visual inspection', 'Predictive repairs'],
    same: {
      calls: '“Where is my order?”',
      docs: 'Certificates and shipping papers',
      early: 'Predictive repairs',
      plan: 'Demand forecast',
      data: 'Answers from data',
    },
  },
};
