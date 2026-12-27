/* Manufacturing: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const manufacturing: IndustryContent = {
  meta: {
    title: 'AI consulting for manufacturing companies · Rokkun',
    description: 'AI consulting and software for manufacturing companies: camera checks on the line and at the dock, predictive maintenance, quotes and scheduling.',
  },
  name: 'Manufacturing',
  hero: {
    line1: 'More good parts.',
    line2: 'Fewer lost hours.',
    lead: 'We build AI and software for manufacturers that cut defects, stoppages and paperwork.',
  },
  problem: {
    heading: 'Your factory makes parts, but small delays eat up the day.',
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
    intro: 'Choose a kind of work, then a problem you recognise. You’ll see what happens today, what AI takes over, and which decisions your own people still make once the system is running.',
    groups: [
      {
        name: 'Customers',
        text: 'Quotes, orders and repeat business',
        items: [
          {
            name: 'Quotes and RFQs',
            headline: 'Send the quote while the customer is still comparing',
            today: 'A customer sends a drawing and asks for a price. The answer goes out a week later, and another supplier already has the order.',
            build: 'an AI assistant that reads the request and prepares the quote.',
            steps: [
              'Reads the drawing, quantities and terms from the customer’s email',
              'Finds similar past parts and jobs, with what they cost and what went wrong',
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
            name: '“Where is my order?”',
            headline: 'Answer customers from your desk',
            today: 'A customer calls to ask if Thursday’s delivery is safe. Three people go looking, and the answer comes in the afternoon.',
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
            name: 'Repeat orders',
            headline: 'Ring the customer before they buy somewhere else',
            today: 'A customer who ordered every six weeks has been quiet for nine. The orders are all in your ERP, but nobody has time to look for the gap, and by the time sales notices, a competitor has delivered.',
            build: 'an AI agent that reads your order history and knows when each customer is due.',
            steps: [
              'Learns each customer’s buying rhythm from the ERP or billing software',
              'Tells the salesperson who is late, what they usually buy, and what is in stock',
              'Drafts the message and the quote. Your salesperson sends it',
            ],
            sample: {
              kind: 'rows',
              title: 'Customers due this week',
              rows: [
                { label: 'Valve bodies, 9 weeks', value: 'Usually 6', state: 'check' },
                { label: 'Brackets, 4 weeks', value: 'On time', state: 'ok' },
                { label: 'Quote', value: 'Ready to send' },
              ],
            },
          },
        ],
      },
      {
        name: 'AI cameras',
        text: 'Quality, stock and safety, seen as they happen',
        items: [
          {
            name: 'Visual inspection',
            headline: 'Catch the crack before it reaches your customer',
            today: 'An inspector looks at hundreds of parts in a shift, and small cracks are easy to miss in the seventh hour. Your customer finds the bad part.',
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
              label: 'Why it matters',
              text: 'In a study of 82 inspectors, people missed 15% of the defective parts and rejected 35% of the good ones ([Sandia National Laboratories, 2015](https://www.sandia.gov/research/publications/details/visual-inspection-reliability-for-precision-manufactured-parts-2015-12-01/)).',
            },
            more: { label: 'Read our case study: camera AI on moulding presses', route: 'case-press-monitoring' },
          },
          {
            name: 'Assembly step check',
            headline: 'Notice the missing screw while the part is still here',
            today: 'A part needs fourteen steps by hand. One is skipped on a busy day, and the fault shows up at the final test or at the customer.',
            build: 'a camera at the station that follows the steps and speaks up at once.',
            steps: [
              'Learns the right order of steps from your work instructions and your best operators',
              'Tells the operator straight away when a step or a part is missing',
              'Keeps a record for each part, not a score for each person',
            ],
            sample: {
              kind: 'route',
              title: 'Station 4, pump housing',
              step: 2,
              rows: [
                { label: 'Seal fitted', value: 'Seen', state: 'ok' },
                { label: 'Screws', value: '3 of 4', state: 'check' },
              ],
            },
            fact: {
              label: 'Reported by the supplier',
              text: 'Pegatron, an electronics maker, saw 67% fewer defects after adding an AI agent that checks assembly steps ([NVIDIA, 2026](https://www.nvidia.com/en-us/case-studies/pegatron-scales-factory-operations-with-visual-ai-digital-twins/)).',
            },
          },
          {
            name: 'Lost time on the line',
            headline: 'See where the minutes go, without a stopwatch',
            today: 'The line makes less than planned and everyone has a different reason. Someone times a few cycles by hand, on one shift.',
            build: 'AI that measures the work at each station from your cameras.',
            steps: [
              'Measures cycle times, waiting and stops by station, never by person',
              'Shows which station holds up the others, and when',
              'Finds the video when you ask, such as “show me each stop on line 2 today”',
            ],
            sample: {
              kind: 'bars',
              title: 'Minutes waiting, by station',
              values: [['St 1', 6], ['St 2', 9], ['St 3', 31], ['St 4', 12], ['St 5', 4]],
              alt: 'Minutes waiting by station, highest at station 3 with 31',
              rows: [{ label: 'Station 3', value: 'Waits for parts', state: 'check' }],
            },
            fact: {
              label: 'Reported by the supplier',
              text: 'Grundfos, a pump maker, raised the output of a manual assembly line by 11% in three months with camera AI ([Almetra, 2025](https://www.almetra.ai/customer-stories/grundfos-case-study)).',
            },
          },
          {
            name: 'Loading check',
            headline: 'See the wrong pallet before the truck leaves',
            today: 'The dock is busy and the count is done by hand. The customer finds the missing pallet, and nobody can show what was loaded.',
            build: 'cameras at the dock that check every load against the order.',
            steps: [
              'Counts pallets and boxes as they go in, and reads their labels',
              'Flags a wrong, missing or damaged one while the truck is still there',
              'Keeps a picture of each load, in case a customer asks. Your dock team releases the truck',
            ],
            sample: {
              kind: 'drawing',
              title: 'Dock 2, order 7731',
              rows: [
                { label: 'Pallets loaded', value: '5 of 6', state: 'ok' },
                { label: 'Pallet 6', value: 'Other order', state: 'check' },
              ],
              drawing: 'loading-check',
              from: 3,
            },
            fact: {
              label: 'Reported by the supplier',
              text: 'Shaw Industries, a flooring maker, checks each pallet in six to eight seconds with cameras at one distribution centre ([Accella AI, 2026](https://www.accella.ai/ai-pallet-verification-shaw-industries/)).',
            },
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
          {
            name: 'Stock count',
            headline: 'Count the shelves overnight',
            today: 'The ERP says 400 seals, the shelf says 40. You find out when the line stops, because a full count means closing for a weekend.',
            build: 'cameras or drones that read your shelves and compare them with your ERP.',
            steps: [
              'Reads labels and empty places while the warehouse is quiet',
              'Lists what is missing, misplaced or in the wrong quantity',
              'Your team checks only the differences and corrects the stock',
            ],
            sample: {
              kind: 'rows',
              title: 'Count of last night, aisle B',
              rows: [
                { label: 'Places that match', value: '318 of 324', state: 'ok' },
                { label: 'Seal 18 mm', value: 'Shelf empty', state: 'check' },
                { label: 'Bearing 6204', value: 'Found in aisle C', state: 'check' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'LAPP, a cable maker, went from two full stock counts a year to 26 with a drone that flies at night ([The Conveyor, 2025](https://www.theconveyor.co/p/how-lapp-increased-warehouse-inventory-counting-by-13x)).',
            },
          },
          {
            name: 'Safety on the floor',
            headline: 'See a near miss before it becomes an accident',
            today: 'A forklift passes close to people at the same corner every afternoon. You learn about the risk from the accident report.',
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
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
        ],
      },
      {
        name: 'Paperwork',
        text: 'Invoices, certificates and audit files',
        items: [
          {
            name: 'Certificates and shipping papers',
            headline: 'Clear the goods without checking paper by paper',
            today: 'Every delivery comes with certificates, packing lists and customs forms, compared by hand. One wrong code holds the truck at the border.',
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
          {
            name: 'Supplier invoices',
            headline: 'Pay the right amount without checking every line',
            today: 'An invoice says 500 pieces and the delivery note says 480. Three teams email each other, and the discount for early payment is gone.',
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
            name: 'Audits and PPAP files',
            headline: 'Be ready for the audit on any day of the year',
            today: 'A customer audit is announced and the quality team disappears for two weeks to collect records, then finds a gap the evening before.',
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
        ],
      },
      {
        name: 'Daily operations',
        text: 'Schedules, repairs, scrap and suppliers',
        items: [
          {
            name: 'Production schedule',
            headline: 'Replan in minutes when a machine stops',
            today: 'The plan is ready on Monday. By Tuesday a machine is down, a rush order arrives, and the planner moves boxes in a spreadsheet for hours.',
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
                { label: 'Order 7802', value: 'One day late, tell customer', state: 'check' },
              ],
            },
          },
          {
            name: 'Predictive repairs',
            headline: 'Repair the machine before it stops',
            today: 'A bearing gets warmer for two weeks and nobody sees it. On Friday the machine stops, and the spare part is not in stock.',
            build: 'AI that watches your machines and warns you days before a failure.',
            steps: [
              'Follows temperature, vibration and power readings, where machines provide them',
              'Tells maintenance what to check, how urgent it is and which spare part to have ready',
              'Answers technicians’ questions from your manuals and past repairs, on their phone',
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
            name: 'Scrap and root cause',
            headline: 'Find the cause of scrap in the data',
            today: 'Scrap doubles on Tuesday night. Was it the material, the temperature or the tool? Engineers compare spreadsheets for days.',
            build: 'AI that compares good and bad batches and points to what changed.',
            steps: [
              'Brings together machine settings, material batches, test results and customer complaints',
              'Shows which differences go together with the bad parts',
              'Suggests what to test first and drafts the 8D report. Your engineer confirms the cause',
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
            name: 'Late suppliers',
            headline: 'Hear about the late delivery while you can still act',
            today: 'Buyers send the same email every week: “Is our order on time?” The one that matters is late, and you find out on the day.',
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
                { label: 'Castings, main supplier', value: '8 days late', state: 'check' },
              ],
            },
          },
          {
            name: 'Help on the shop floor',
            headline: 'Let a new operator ask, in their own language',
            today: 'The machine shows a fault code at two in the morning. The manual has 400 pages, and the one person who knows this machine is asleep. The line waits until six.',
            build: 'a voice assistant that knows your manuals, work instructions and past repairs.',
            steps: [
              'Listens to the question, or looks at a photo of the machine',
              'Answers step by step in the operator’s language, and shows the page it used',
              'Calls the technician when a step is not safe for an operator',
            ],
            sample: {
              kind: 'chat',
              title: 'Press 4, 02:10',
              messages: ['Fault E-217. What do I do?', 'The guard switch is open. Close the rear guard until it clicks, then press reset. Manual, page 88.', 'It is running again'],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Forecasts, digital twins and quick answers',
        items: [
          {
            name: 'Digital twin',
            headline: 'Test the change before you move the machine',
            today: 'You think a second welding robot will fix the bottleneck. You buy it, and find that the queue has moved to painting.',
            build: 'a digital twin: a live computer model of your line or machine that you can experiment on.',
            steps: [
              'Copies your line from real cycle times, stops and changeovers',
              'Tries new layouts, shifts or machine settings, and shows what each would produce',
              'Stays up to date with the real line, so you can ask it the next question',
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
          {
            name: 'Demand forecast',
            headline: 'Plan for the orders that are coming, not last year’s',
            today: 'Sales sends a hopeful number, planning adds a bit and purchasing adds more. You end the quarter with too much of one product and overtime on another.',
            build: 'AI that predicts orders for each product and shows how sure it is.',
            steps: [
              'Learns from past orders, seasons, customer forecasts and open quotes',
              'Gives a range, so you can see the risk',
              'Works out the parts you will need and drafts the orders for your buyer to approve',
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
            name: 'What holds up an order',
            headline: 'Ask what blocks an order, in the chat you use every day',
            today: 'A customer’s order is late. The drawing waits in one system, the part in a second and the approval in someone’s inbox. You call six people to find out who is waiting for whom.',
            build: 'a private assistant on Rokkun ONICX™ that reads your systems and links what belongs together.',
            steps: [
              'Links each order with its drawings, parts, owner and dates, without a new tracker to fill in',
              'Answers in Teams or Slack who is waiting for what, and shows the source',
              'Sends the weekly report before the meeting. People see only what they may see',
            ],
            sample: {
              kind: 'chat',
              title: 'Teams, Monday',
              messages: ['What blocks order 4418?', 'Drawing C is not approved. It has been with Quality since Thursday.', 'Remind them, and tell me tomorrow'],
            },
            more: { label: 'How private AI works', route: 'private-and-sovereign-ai' },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why output fell, and get the answer in a minute',
            today: 'Machine data, orders and costs sit in different systems. The report says OEE fell by 6%. It doesn’t say why.',
            build: 'a data platform and an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Brings machine, order, quality and cost data together, and fixes names that don’t match',
              'Explains OEE, scrap and downtime, and shows where each number comes from',
              'Answers follow-up questions, so you don’t have to wait for the next report',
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
    heading: 'Factory software where AI does the typing and the chasing.',
    intro: 'We build new systems AI-first, so your people speak, take a photo or approve where they used to type. If yours still works well, keep it and we’ll build the AI into it.',
    items: [
      {
        key: 'mes',
        name: 'Production tracking (MES)',
        short: 'It writes the shift report',
        outcome: 'Machines report by themselves and operators speak or tap. The shift report is written when the shift ends.',
        builds: [
          'Live orders, stops and scrap by station',
          'Stop reasons by voice, photo or one tap',
          'Work instructions that follow the product',
          'A full history for each batch or part',
        ],
        ai: 'Writes the handover from the stops, the scrap and the notes of the shift. The supervisor checks it.',
        tools: 'React · Java · Speech to text',
        sample: {
          draw: 'prog',
          data: {
            w: 240,
            t: 'Line 2',
            s: 'Early shift',
            r: [['Order 7731', '412 of 480', 0.86], ['Order 7740', '96 of 300', 0.32], ['Scrap', '7', 0.08, 1]],
            f: ['Shift report', 'Drafted', 'ok'],
          },
        },
      },
      {
        key: 'quote',
        name: 'Quoting tool',
        short: 'From drawing to draft quote',
        outcome: 'A drawing comes in, and a draft quote is ready to check. It uses the same price rules for everyone.',
        builds: [
          'Drawings and emails read by AI',
          'Material, machine and labour costs',
          'Approval for large discounts',
          'A quote document in your design',
        ],
        ai: 'Reads the drawing, finds similar jobs and fills in the price. Your estimator sends it.',
        tools: 'React · Python · PostgreSQL · LLM',
        sample: {
          draw: 'list',
          data: {
            t: 'Quote 2208',
            s: 'AI draft',
            r: [['', 'Drawing', 'Read', 'ok'], ['', 'Similar jobs', '3 found', 'ok'], ['', 'Discount', 'Approve', 'wn']],
          },
        },
      },
      {
        key: 'maint',
        name: 'Maintenance app (CMMS)',
        short: 'Say the fault, get the work order',
        outcome: 'A technician describes the fault aloud. The app writes the work order and finds the repair that worked last time.',
        builds: ['Work orders by voice or photo', 'Service planned from machine data', 'Spare parts, stock and orders', 'Works offline on the shop floor'],
        ai: 'Suggests the likely cause and the steps, from your manuals and past repairs.',
        tools: 'Flutter · Node.js · PostgreSQL · Speech to text',
        sample: {
          draw: 'list',
          data: { t: 'Press 3', s: 'By voice', r: [['', 'Work order', 'Drafted', 'ok'], ['', 'Bearing', 'Check', 'wn'], ['', 'Spare part', 'In stock', 'ok']] },
        },
      },
      {
        key: 'energy',
        name: 'Energy monitoring',
        short: 'See what is wasting power tonight',
        outcome: 'The power bill is one number for the whole plant. Here you see the use of each machine, and what is running for no reason.',
        builds: [
          'Power use by machine, shift and product',
          'Alerts when something runs empty',
          'Energy cost for each part you make',
          'Figures ready for energy and carbon reports',
        ],
        ai: 'Finds waste such as an air leak, and suggests when to start ovens and heavy jobs.',
        tools: 'Python · React · TimescaleDB',
        sample: {
          draw: 'bars',
          data: { w: 240, t: 'Power at night, kW', s: 'Hall B', v: [['Air', 84], ['Ovens', 41], ['Paint', 22], ['Light', 12]], f: ['Air leak likely', 'Check', 'wn'] },
        },
      },
      {
        key: 'qms',
        name: 'Quality system',
        short: 'Checks that file themselves',
        outcome: 'Camera and gauge results go straight to the record of the part, so the file for an audit is ready on any day.',
        builds: [
          'Results from cameras and gauges by part',
          'Faults, causes and corrective action',
          'Calibration dates for each gauge',
          'Files ready for customer audits',
        ],
        ai: 'Reads the photos and notes, groups similar faults and fills in the test record.',
        tools: 'React · Java · PostgreSQL · Computer vision',
        sample: {
          draw: 'list',
          data: { t: 'Batch 88', s: 'Camera 6', r: [['', 'Size', 'Passed', 'ok'], ['', 'Surface', '2 marks', 'wn'], ['', 'Test record', 'Filed', 'ok']] },
        },
      },
      {
        key: 'ware',
        name: 'Warehouse (WMS)',
        short: 'Stock that stays right',
        outcome: 'Cameras and scans record each move, so the number on the screen is the number on the shelf.',
        builds: ['Counts by camera, drone or phone', 'Storage places and picking routes', 'Loads checked at the dock', 'Labels and shipping papers'],
        ai: 'Finds stock numbers that look wrong, and suggests where to store fast-moving parts.',
        tools: 'Flutter · Node.js · PostgreSQL · Computer vision',
        sample: {
          draw: 'plan',
          data: { t: 'Aisle B', s: 'Counted 02:00', r: [['Shelf 1', '111011'], ['Shelf 2', '010112'], ['Shelf 3', '110100']], f: ['Bearing 6204', 'Found', 'ok'] },
        },
      },
      {
        key: 'portal',
        name: 'Customer and dealer portal',
        short: 'An assistant that answers at night',
        outcome: 'Customers ask in their own words and get the price, drawing or delivery date at once, also at night.',
        builds: [
          'Orders, delivery dates and documents',
          'Spare parts found from a photo',
          'Prices and terms for each customer',
          'Complaints with photos, and their status',
        ],
        ai: 'Answers in the customer’s language and passes the hard questions to your team.',
        tools: 'Next.js · Node.js · LLM',
        sample: {
          draw: 'app',
          data: {
            s: 'Hello, Meera',
            t: 'Order 7731',
            r: [['doc', 'Drawing', 'Rev C', ''], ['tick', 'Final check', 'Passed', 'ok'], ['act', 'Delivery', 'Thu', '']],
            b: 'Ask about this order',
          },
        },
      },
      {
        key: 'link',
        name: 'Factory data for AI agents',
        short: 'One safe way in for AI',
        outcome: 'Machines, orders and quality data come together, and AI agents read them and act within limits you set.',
        builds: [
          'Links to machines, ERP and older systems',
          'Access rules for each AI agent',
          'Approval before anything is changed',
          'A record of each step an agent takes',
        ],
        ai: 'Agents look at the order, the machine and the stock together, then prepare the next step.',
        tools: 'Python · Kafka · OPC UA · MCP',
        sample: {
          draw: 'wire',
          data: {
            src: [['Presses', 'act'], ['Orders', 'doc'], ['Quality', 'tick'], ['Stock', 'db']],
            t: 'Order agent',
            r: [['Read', 'Yes', 'ok'], ['Draft', 'Yes', 'ok'], ['Send', 'Ask', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    heading: 'AI prepares the work, and your staff make the key decisions.',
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
    intro: 'The AI reads from the systems you run today and shows its results on the screens that your teams already know, so there is very little for them to learn before they start.',
    items: [
      { name: 'ERP', text: 'Reads orders, parts and stock' },
      { name: 'Machines and sensors', text: 'Reads speed, temperature and stops from PLC and SCADA, also on older machines' },
      { name: 'MES and quality', text: 'Reads progress, test results and scrap for each order' },
      { name: 'Drawings and design', text: 'Reads drawings, 3D models and parts lists, with every version' },
      { name: 'Warehouse', text: 'Reads stock, deliveries and storage places' },
      { name: 'Cameras', text: 'Reads pictures from the line, the dock and the shelves' },
    ],
  },
  data: {
    heading: 'The rules we build for',
    intro: 'If drawings and process data can’t leave your site, the AI can run in your own cloud account or on a computer next to the line.',
    laws: [
      {
        region: 'Europe',
        law: 'AI Act',
        text: 'We check early whether your AI counts as high risk, for example in a machine’s safety function or in measuring people’s work.',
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
    intro: 'You see the result on one line or one product first. Then we take it to the next line and the next plant.',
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
        text: 'We test next to the running line first. It goes live when your people are happy with the results.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One problem costs your plant hours or scrap every week',
      'Someone can decide on budget and system access',
      'Someone who knows the line can join us for a few hours a week',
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
        q: 'We make many products in small batches. Can AI work?',
        a: 'Yes, but choose the problem with care. Quotes, scheduling, finding past designs and machine warnings work well with a wide mix. Camera checks take more effort because each part looks different, so we start with the product family you make most.',
      },
      {
        q: 'Do our drawings and recipes stay secret?',
        a: 'Yes. The AI can run in your own cloud account or on a computer in your plant, and AI services may not train on your data. We are ISO 27001 certified, and we sign an NDA before you send us the first drawing.',
        link: { label: 'Read about private AI', route: 'private-and-sovereign-ai' },
      },
      {
        q: 'How do we get operators and unions on board?',
        a: 'Early, and in person. We show what the system records, what it doesn’t and who can see it. Cameras check the part, the station and the step. Safety cameras also notice people in danger, with faces blurred. We never score individual people, and we start with something that saves operators work.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many machines or systems we connect, whether cameras or sensors are needed, and how tidy the data is. You pay a fixed fee for an agreed scope, or time and materials. Hardware is bought by you or your supplier.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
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
