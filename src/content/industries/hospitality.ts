/* Hospitality: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const hospitality: IndustryContent = {
  meta: {
    title: 'AI and software for hospitality · Rokkun',
    description: 'AI and software for hotels, resorts and restaurants. Everyday problems explained: what happens today and what we can build for you.',
  },
  name: 'Hospitality',
  hero: {
    line1: 'More time for guests.',
    line2: 'Less time on screens.',
    lead: 'We build AI and software for hotels, resorts and restaurants that cut the calls, typing and chasing.',
  },
  problem: {
    heading: 'Routine work keeps your team away from the guests they serve.',
    cards: [
      {
        title: 'Housekeeping',
        text: 'They work from a printed list that is out of date by late morning.',
        help: 'AI updates the cleaning order as guests come and go, and tells the front desk when a room is ready.',
      },
      {
        title: 'Front desk',
        text: 'They answer the phone, the door and the guest at the desk at the same time.',
        help: 'AI takes the calls nobody can answer, and books the room or table.',
      },
      {
        title: 'Sales and marketing',
        text: 'They pay travel sites again for guests who already know you.',
        help: 'AI drafts offers that bring past guests back to book with you directly.',
      },
      {
        title: 'General managers',
        text: 'They read reviews on several sites, often days after the guest has left.',
        help: 'AI collects every review, counts the complaints and drafts a reply to edit.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your hospitality teams work.',
    groups: [
      {
        name: 'Sales and marketing',
        text: 'Bookings, events, rates and repeat visits',
        items: [
          {
            name: 'Phone and message bookings',
            headline: 'Take the booking, even when nobody can pick up',
            today: 'The phone rings while the front desk is checking in a queue of guests. Late at night it goes to voicemail. The caller books somewhere else, or through a travel site (OTA) that charges you commission.',
            build: 'an AI agent that answers calls, WhatsApp and web chat, and takes the booking.',
            steps: [
              'Answers at any hour with live rooms, tables and prices from your own system',
              'Takes the booking, or changes one, and sends the confirmation',
              'Passes large groups, complaints and special requests to your team',
            ],
            sample: {
              kind: 'chat',
              title: 'Phone call, 23:15',
              messages: [
                'Good evening, how can I help?',
                'Do you have a room for three this Friday?',
                'Yes, a family room with breakfast. Shall I hold it for you?',
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'When testers called 135 luxury and upscale hotels, 26% of their after-hours calls went straight to voicemail ([Revinate, 2026](https://www.hospitalitynet.org/podcast/4134229/we-secret-shopped-300-plus-calls-heres-what-we-found)).',
            },
          },
          {
            name: 'Group and event leads',
            headline: 'Send the event quote while the client is still deciding',
            today: 'A company asks for 40 rooms, two meeting rooms and a dinner. Sales checks each date with three departments, builds the quote in a document and replies days later. The first venue to answer often wins.',
            build: 'an AI agent that reads the enquiry and drafts the quote.',
            steps: [
              'Reads the enquiry and lists dates, rooms, menus and equipment',
              'Checks what is free and drafts a quote from your price rules',
              'Leaves your sales manager to adjust and send it, then reminds them to follow up',
            ],
            sample: {
              kind: 'rows',
              title: 'Enquiry, 40 guests in May',
              rows: [
                { label: 'Rooms', value: '40 free', state: 'ok' },
                { label: 'Ballroom', value: 'Taken on day 2', state: 'check' },
                { label: 'Quote', value: 'Draft, with 2 dates' },
              ],
            },
          },
          {
            name: 'Bringing guests back',
            headline: 'Win the next booking without paying commission',
            today: 'A guest finds you on a travel site, stays, enjoys it and leaves. Nobody writes to them again, or everyone gets the same newsletter. Next year they book through the travel site again.',
            build: 'AI that finds who is likely to come back, and drafts the offer.',
            steps: [
              'Predicts which guests are likely to return, and what they come for',
              'Drafts an offer that fits each group, with a link to book directly',
              'Sends only to guests who agreed to hear from you, once your team approves it',
            ],
            sample: {
              kind: 'rows',
              title: 'Offer, spring weekends',
              rows: [
                { label: 'Families who came last year', value: '412 guests' },
                { label: 'Agreed to emails', value: '296', state: 'ok' },
                { label: 'Offer', value: 'Waiting for approval', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Travel sites usually charge a hotel 15% to 30% of each booking ([Cloudbeds, 2026](https://www.cloudbeds.com/articles/online-travel-agencies/commissions/)).',
            },
          },
          {
            name: 'Room rates, revenue',
            headline: 'Set tomorrow’s price with today’s facts',
            today: 'Your revenue manager checks other hotels’ rates by hand, looks at last year and changes rates in several places. A concert is announced, rooms sell out at the old price, and you find out the next morning.',
            build: 'AI that predicts demand and suggests a price every day, with the reasons.',
            steps: [
              'Watches bookings, local events, season and other hotels’ public prices',
              'Suggests a rate for each room type, with its effect on occupancy and RevPAR',
              'Stays inside the limits you set. Your manager approves before it goes live',
            ],
            sample: {
              kind: 'bars',
              title: 'Rooms booked so far, next week',
              values: [['Mon', 61], ['Tue', 58], ['Wed', 64], ['Thu', 72], ['Fri', 90], ['Sat', 96], ['Sun', 54]],
              alt: 'Rooms booked by day, highest on Saturday at 96',
              rows: [{ label: 'Saturday, concert in town', value: 'Raise price?', state: 'check' }],
            },
          },
          {
            name: 'No-shows',
            headline: 'Fill the table when a guest doesn’t come',
            today: 'Six people book for Saturday at eight and never arrive. You turned others away at the door, and the table stays empty for the best hour of the week.',
            build: 'AI that predicts who may not come, and an agent that refills the table.',
            steps: [
              'Messages guests to confirm, change or cancel',
              'Points out bookings that are likely to be missed, based on past ones',
              'Offers a freed table to the waiting list',
            ],
            sample: {
              kind: 'chat',
              title: 'WhatsApp, Saturday 14:00',
              messages: ['Hi Leo, still six of you at 20:00 tonight?', 'Sorry, we are only four now', 'Thanks, I’ve changed it. See you at 20:00.'],
            },
          },
        ],
      },
      {
        name: 'Guest service',
        text: 'From check-in to the review',
        items: [
          {
            name: 'Check-in',
            headline: 'Welcome guests by name, not with a form',
            today: 'Guests arrive tired and queue at the desk. Staff copy passports, type the same details again and ask for a signature, with little time left for a welcome.',
            build: 'an AI agent that finishes check-in with the guest before they arrive.',
            steps: [
              'Chats with the guest before they travel, reads the ID photo and answers questions',
              'Checks that everything is complete and fills in your hotel system',
              'Tells the front desk who is close and which rooms are ready',
            ],
            sample: {
              kind: 'rows',
              title: 'Arrivals, 15:00 to 16:00',
              rows: [
                { label: 'Mr and Mrs Rossi', value: 'Ready, room 412', state: 'ok' },
                { label: 'Ms Tanaka', value: 'Late arrival, 22:30' },
                { label: 'Mr Osei', value: 'ID photo missing', state: 'check' },
              ],
            },
          },
          {
            name: 'Guest requests',
            headline: 'Get the extra towels there the first time',
            today: 'A guest calls for towels. The front desk writes it down, radios housekeeping and hopes someone heard. When nobody comes, the guest calls again, and this time they are annoyed.',
            build: 'an AI agent that takes each request and follows it to the end.',
            steps: [
              'Takes requests by phone, WhatsApp or a code in the room, in the guest’s language',
              'Sends each one to the right person on shift',
              'Checks that it was done, and alerts a manager when it takes too long',
            ],
            sample: {
              kind: 'rows',
              title: 'Requests, now',
              rows: [
                { label: 'Room 208, towels', value: 'Done in 9 minutes', state: 'ok' },
                { label: 'Room 315, late checkout', value: 'Approved', state: 'ok' },
                { label: 'Room 121, no hot water', value: 'Waiting 20 minutes', state: 'check' },
              ],
            },
          },
          {
            name: 'Tips and extras',
            headline: 'Give every guest a concierge, at any hour',
            today: 'Guests ask where to eat, how to reach the old town and whether the spa is free at six. The concierge helps the few who stop at the desk. The rest search online and book somewhere else.',
            build: 'an AI concierge that knows your hotel and your city.',
            steps: [
              'Answers in the guest’s language, using places and tips your team has chosen',
              'Suggests something that fits, such as a spa hour or an early dinner for a family',
              'Books it in your own system, and passes special wishes to your concierge',
            ],
            sample: {
              kind: 'chat',
              title: 'WhatsApp, 16:20',
              messages: [
                'Hi Anna, how can I help?',
                'It’s raining. What can we do with two kids?',
                'The pool has family time until 18:00. Shall I book a table for after?',
              ],
            },
          },
          {
            name: 'Returning guests',
            headline: 'Remember what a guest told you last time',
            today: 'A guest asked for a quiet room and mentioned a nut allergy. It was noted on paper or in one person’s memory. On the next visit, they have to explain it all again.',
            build: 'AI that reads past stays and writes a short note before each arrival.',
            steps: [
              'Brings together past stays, meals, requests and complaints',
              'Writes a three-line note for the team, with allergies always at the top',
              'Shows only what the guest agreed you may keep',
            ],
            sample: {
              kind: 'rows',
              title: 'Arriving today: Ms Klein, 4th stay',
              rows: [
                { label: 'Allergy', value: 'Nuts, told to kitchen', state: 'check' },
                { label: 'Room', value: 'High floor, quiet side', state: 'ok' },
                { label: 'Last stay', value: 'Shower was cold, now fixed' },
              ],
            },
          },
          {
            name: 'Allergies and menu questions',
            headline: 'Give a safe answer about what is in the dish',
            today: 'A guest asks if the sauce contains nuts. The server goes to the kitchen, waits for the chef and comes back. On a busy night, someone may answer from memory.',
            build: 'an AI assistant that answers only from recipes your chef has approved.',
            steps: [
              'Keeps every recipe and its allergens in one list that your chef approves',
              'Shows staff and guests which dishes contain an allergen',
              'Says “ask the chef” when a recipe has changed or isn’t confirmed',
            ],
            sample: {
              kind: 'rows',
              title: 'Table 9: nut allergy',
              rows: [
                { label: 'Grilled sea bass', value: 'No nuts listed', state: 'ok' },
                { label: 'Green curry', value: 'Contains cashew', state: 'check' },
                { label: 'New dessert', value: 'Not confirmed, ask chef', state: 'check' },
              ],
            },
          },
          {
            name: 'Guest reviews',
            headline: 'Learn from every review, the happy ones too',
            today: 'Reviews are spread over several sites and languages. A manager answers a few at the end of the week. The same complaint about slow breakfast appears for months before anyone counts it.',
            build: 'AI that reads every review, in any language, and finds the pattern.',
            steps: [
              'Collects reviews from every site and translates them',
              'Counts what guests praise and complain about, by hotel or restaurant',
              'Drafts a personal reply for your manager to edit and send',
            ],
            sample: {
              kind: 'bars',
              title: 'Complaints this month',
              values: [['Breakfast', 23], ['Wi-Fi', 11], ['Noise', 9], ['Parking', 6]],
              alt: 'Complaints by topic, highest for breakfast at 23',
              rows: [{ label: 'Breakfast', value: 'Slow service at weekends', state: 'check' }],
            },
            fact: {
              label: 'Why it matters',
              text: 'One more point out of five in review scores lets a hotel charge 11.2% more without losing bookings ([Cornell University](https://ecommons.cornell.edu/items/d64bbbba-651a-4e13-a058-af3e2e82f4cf)).',
            },
          },
        ],
      },
      {
        name: 'AI cameras',
        text: 'Tables, buffets and waste, seen as they happen',
        items: [
          {
            name: 'Table service',
            headline: 'See which table is waiting before the guest has to wave',
            today: 'On a full Friday, two guests sit down in the corner and nobody notices. By the door, a table stays uncleared while people queue for it. The manager can’t see every table at once.',
            build: 'AI that follows each table through the cameras you already have.',
            steps: [
              'Sees when guests sit down, when a server comes and when they leave',
              'Messages the nearest server when a table waits longer than the time you set',
              'Shows where service slows down, by hour and area. It follows tables and doesn’t recognise faces',
            ],
            sample: {
              kind: 'grid',
              title: 'Dining room, 20:10',
              count: 20,
              marked: [6, 13],
              alt: 'Twenty tables, two that need someone',
              rows: [{ label: 'Table 7, just seated', value: 'Waiting 3 minutes', state: 'check' }, { label: 'Table 14, guests left', value: 'Clear next', state: 'check' }],
            },
            fact: {
              label: 'Why it matters',
              text: 'At a US restaurant chain, meals took about 10% less time once guests could reorder drinks and pay on a tablet at the table, and spending per bill rose by about 1% ([INFORMS, 2019](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/Tired-of-waiting-on-a-waiter-New-research-shows-adding-a-tabletop-device-can-improve-restaurant-service-and-revenue)).',
            },
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
          {
            name: 'Buffet and queues',
            headline: 'Refill the tray before a guest finds it empty',
            today: 'At nine the queue for eggs is twelve people long, and the fruit has run out. The kitchen hears about it from a guest, while three staff clear tables in an empty corner.',
            build: 'AI that watches the buffet and the queues through the cameras you already have.',
            steps: [
              'Sees which trays run low, and how long people wait',
              'Messages the kitchen or the nearest member of staff',
              'Shows the busy minutes of each day. It counts people without recognising faces',
            ],
            sample: {
              kind: 'rows',
              title: 'Breakfast, 09:05',
              rows: [
                { label: 'Fruit', value: 'Almost empty', state: 'check' },
                { label: 'Egg station, 12 waiting', value: 'Open a second pan', state: 'check' },
                { label: 'Bread', value: 'Full', state: 'ok' },
              ],
            },
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
          {
            name: 'Food waste',
            headline: 'Cook what guests will eat',
            today: 'The breakfast buffet is filled for a full house, even on quiet days. Trays go into the bin at eleven, and nobody writes down what or how much, so tomorrow is the same.',
            build: 'AI that sees what is thrown away and predicts what to cook.',
            steps: [
              'Uses a camera and a scale to record what is thrown away',
              'Predicts the portions each meal needs',
              'Suggests smaller batches or a menu change. The chef decides',
            ],
            sample: {
              kind: 'bars',
              title: 'Thrown away at breakfast, kg',
              values: [['Bread', 14], ['Eggs', 9], ['Fruit', 6], ['Pastry', 11]],
              alt: 'Food thrown away in kilograms, highest for bread at 14',
              rows: [{ label: 'Bread', value: 'Bake in two rounds', state: 'check' }],
            },
            fact: {
              label: 'A published result',
              text: 'Four Mandarin Oriental hotels cut food waste by 36% in a six-month trial of AI tracking ([Hotel Management](https://www.hotelmanagement.net/tech/mandarin-oriental-uses-ai-food-waste-reduction)).',
            },
          },
        ],
      },
      {
        name: 'Daily operations',
        text: 'Rooms, repairs, energy, staff and stock',
        items: [
          {
            name: 'Room cleaning order',
            headline: 'Have the right rooms ready first',
            today: 'The day starts with a printed list. Then guests leave late, others arrive early and the list is wrong by eleven. Staff walk between floors while a family waits in the lobby.',
            build: 'AI that plans the cleaning order, and changes it as the day changes.',
            steps: [
              'Reads departures, arrivals and which guests want their room early',
              'Gives each cleaner a fair list with short walks, on their phone',
              'Moves rooms up when plans change, and tells the front desk when one is ready',
            ],
            sample: {
              kind: 'grid',
              title: 'Floors 2 to 5, 11:00',
              count: 40,
              marked: [4, 17, 31],
              alt: 'Forty rooms, three needed early',
              rows: [{ label: 'Room 305', value: 'Family in lobby, clean next', state: 'check' }, { label: 'Rooms ready', value: '22 of 40', state: 'ok' }],
            },
            fact: {
              label: 'Why it matters',
              text: '38% of US hotels surveyed said they were short of housekeeping staff, the most common shortage ([AHLA, 2025](https://www.ahla.com/node/4206)).',
            },
          },
          {
            name: 'Repairs in good time',
            headline: 'Fix the cooling before the guest calls',
            today: 'Most repairs start with an unhappy guest. The room is closed, an engineer is called at a weekend price, and the same unit fails again a month later.',
            build: 'AI that notices when equipment starts to behave differently.',
            steps: [
              'Follows readings from equipment such as cooling, boilers and lifts, where sensors exist',
              'Compares them with past failures and repair notes',
              'Suggests what to check this week. Your engineer decides',
            ],
            sample: {
              kind: 'trend',
              title: 'Cooling unit, floor 4',
              line: 'M0 124C70 122 120 118 170 112S260 88 300 70 360 50 400 44',
              dot: [252, 94],
              row: { label: 'Using more power than usual', value: 'Check this week', state: 'check' },
            },
          },
          {
            name: 'Empty room energy',
            headline: 'Stop cooling rooms with nobody in them',
            today: 'The air conditioning runs all day in rooms where guests are out, and in rooms that aren’t sold. Nobody can walk the floors to turn it down, so you see the cost only when the bill comes.',
            build: 'AI that predicts when rooms will be empty and controls the temperature.',
            steps: [
              'Learns from bookings and room sensors when each room will be empty',
              'Turns heating or cooling down, and brings the room back before the guest returns',
              'Shows energy use for each floor, and rooms that use too much',
            ],
            sample: {
              kind: 'grid',
              title: 'Cooling, 14:00',
              count: 40,
              marked: [8, 22],
              alt: 'Forty rooms, two using too much energy',
              rows: [{ label: 'Empty rooms', value: 'Turned down', state: 'ok' }, { label: 'Room 219', value: 'Window open', state: 'check' }],
            },
            fact: {
              label: 'A published result',
              text: 'In a US government field study, controls like these cut room heating and cooling energy by 18% on average ([US Department of Energy](https://www1.eere.energy.gov/buildings/publications/pdfs/alliances/creea_guest_room_occupancy-based_controls_report.pdf)).',
            },
          },
          {
            name: 'Staff rotas',
            headline: 'Plan shifts around the guests you expect',
            today: 'The rota is copied from last week. Friday is short of staff and Tuesday has too many. When someone calls in sick, the manager spends an hour on the phone.',
            build: 'AI that predicts how busy each shift will be and drafts the rota.',
            steps: [
              'Predicts how busy each shift will be from bookings, events and past weeks',
              'Suggests a rota that follows working hours rules and staff wishes',
              'Finds cover when someone is sick. The manager approves every change',
            ],
            sample: {
              kind: 'rows',
              title: 'Friday dinner',
              rows: [
                { label: 'Guests expected', value: '180' },
                { label: 'Servers needed', value: '9, you have 8', state: 'check' },
                { label: 'Free tonight', value: 'Two asked, one said yes', state: 'ok' },
              ],
            },
          },
          {
            name: 'Stock and ordering',
            headline: 'Order enough, without filling the store room',
            today: 'Someone counts shelves by hand and orders from memory. On Saturday the kitchen runs out of salmon, while a case of cream goes out of date at the back.',
            build: 'AI that predicts what the kitchen will need and drafts each order.',
            steps: [
              'Follows sales and deliveries to work out what is left',
              'Suggests an order for each supplier, based on bookings and use-by dates',
              'Checks each delivery and invoice against the order, and flags differences',
            ],
            sample: {
              kind: 'rows',
              title: 'Order for Friday',
              rows: [
                { label: 'Salmon', value: 'Order 12 kg' },
                { label: 'Cream', value: 'Use 6 litres first', state: 'check' },
                { label: 'Fish supplier', value: 'Order ready to approve', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Busy weeks, closing and quick answers',
        items: [
          {
            name: 'Busy week planning',
            headline: 'See busy weeks in time to prepare',
            today: 'You know the holidays, but not the trade fair or the late bookings. Staff, food and linen are ordered for a normal week, and then the house is full.',
            build: 'AI that predicts guests for each day of the weeks ahead.',
            steps: [
              'Learns from past years, current bookings, holidays and local events',
              'Predicts guests for each day, by hotel or restaurant',
              'Shows what that means for staff, food and linen. Your managers decide',
            ],
            sample: {
              kind: 'bars',
              title: 'Guests expected, next six weeks',
              values: [['W1', 640], ['W2', 580], ['W3', 610], ['W4', 890], ['W5', 720], ['W6', 660]],
              alt: 'Guests expected by week, highest in week 4 at 890',
              rows: [{ label: 'Week 4, trade fair', value: 'Add linen and staff', state: 'check' }],
            },
          },
          {
            name: 'Closing and invoices',
            headline: 'Close the day without hunting for the missing €40',
            today: 'Every night, someone compares the till, the card machine and the booking system line by line. Supplier invoices arrive on paper and are typed in, and a wrong price is easy to miss.',
            build: 'AI that matches every payment and reads every invoice overnight.',
            steps: [
              'Matches sales, card payments and bookings every night',
              'Reads supplier invoices and compares them with orders and agreed prices',
              'Lists only what doesn’t match, for your team to solve',
            ],
            sample: {
              kind: 'rows',
              title: 'Closing, 14 March',
              rows: [
                { label: 'Card payments', value: '312 of 313 match', state: 'ok' },
                { label: 'Room 508', value: '€40 not matched', state: 'check' },
                { label: 'Invoices read', value: '18, one price differs', state: 'check' },
              ],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why Tuesday was slow, and get the answer in a minute',
            today: 'Each hotel or restaurant sends its own spreadsheet, in its own format. Head office joins them by hand. The report shows that sales fell, but not why, and finding out takes another week of calls.',
            build: 'an AI analyst that any owner or manager can ask, in plain words.',
            steps: [
              'Answers from your sales, rooms, staff and review data, and shows where each number comes from',
              'Looks for the reason when a number moves, by location, day or menu',
              'Sends a short morning summary by itself. Your managers decide what to do',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from an owner',
              messages: [
                'What would you like to know?',
                'Why were restaurant sales down last week?',
                'Mostly Tuesday. Rain closed the terrace, and 38 bookings were cancelled.',
              ],
            },
          },
          {
            name: 'Data that AI can use',
            headline: 'Get your data ready, so the AI gives right answers',
            today: 'The same guest can be in the booking system, the restaurant list, the spa and the newsletter, under different spellings. A loyal guest looks like a stranger, and AI built on this data gives wrong answers.',
            build: 'a central data platform, with AI doing the matching and the reading.',
            steps: [
              'Matches records that belong to the same guest, and sends doubtful matches to a person',
              'Turns emails, reviews and staff notes into data that can be searched and counted',
              'Keeps track of what each guest agreed to, and which people and AI tools may see it',
            ],
            sample: {
              kind: 'rows',
              title: 'Three records, one guest',
              rows: [
                { label: 'Hotel', value: 'Ana Souza' },
                { label: 'Restaurant', value: 'A. Sousa' },
                { label: 'Same phone number', value: 'Likely match', state: 'ok' },
                { label: 'Merge', value: 'Staff to confirm', state: 'check' },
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
        key: 'book',
        name: 'Booking website and app',
        short: 'Guests book with you directly',
        outcome: 'You pay commission when guests book on a travel site. A fast website of your own gives them a reason to book with you.',
        builds: [
          'Rooms, tables and spa in one booking',
          'Live prices and availability',
          'Offers for returning guests and members',
          'Payment and changes without a call',
        ],
        ai: 'Answers questions about rooms, parking or pets, and helps guests choose.',
        tools: 'Next.js · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: '2 nights, 2 guests',
            s: 'Your website',
            r: [['win', 'Sea view room', '$180', ''], ['users', 'Dinner, Friday 20:00', 'Added', 'ok'], ['card', 'Member price', '−10%', 'ok']],
            n: 'Can we bring our dog?',
          },
        },
      },
      {
        key: 'order',
        name: 'Restaurant ordering',
        short: 'Table to kitchen, no retyping',
        outcome: 'Orders are written on paper and typed in again at the till. Here they go straight to the kitchen from the table or online.',
        builds: [
          'Ordering at the table, by waiter or online',
          'Kitchen screens that show what to cook next',
          'Split bills, tips and payment at the table',
          'Menus that hide a dish when it runs out',
        ],
        ai: 'Predicts how much of each dish to prepare.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Table 7', s: '19:42', r: [['', '2 × Sea bass', 'Cooking', ''], ['', '1 × Risotto', 'Ready', 'ok'], ['', 'No nuts', 'Seen', 'ok']] },
        },
      },
      {
        key: 'loyal',
        name: 'Loyalty programme',
        short: 'Know your regular guests',
        outcome: 'A guest who has stayed ten times is a stranger at your other hotel. One profile follows them across all your locations.',
        builds: ['Points for rooms, food and spa', 'Member levels, offers and gift cards', 'Guest profiles shared with consent', 'Reports on who comes back'],
        ai: 'Suggests an offer each guest may like, for your team to approve.',
        tools: 'Flutter · Python · PostgreSQL',
        sample: {
          draw: 'prog',
          data: { t: 'Ana Ruiz', s: 'Member', r: [['Points', '8,400', 0.84], ['Stays', '10', 0.7, 1]], f: ['Spa offer', 'To approve', 'wn'] },
        },
      },
      {
        key: 'pms',
        name: 'Hotel management (PMS)',
        short: 'Rooms, bills and cleaning',
        outcome: 'The desk calls housekeeping to ask which rooms are ready. One system shows every team the same picture.',
        builds: [
          'Reservations, check-in and room moves',
          'Live room status shared with housekeeping',
          'One bill for room, restaurant, bar and spa',
          'Prices and availability sent to travel sites',
        ],
        ai: 'Plans the day’s work around arrivals, departures and late check-outs.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'plan',
          data: {
            w: 240,
            t: 'Floor 3, this week',
            r: [['Room 301', '111001'], ['Room 302', '011110'], ['Room 303', '100211'], ['Room 304', '111110']],
            f: ['Room 303, Thursday', 'Booked', 'ok'],
          },
        },
      },
      {
        key: 'event',
        name: 'Events and banqueting',
        short: 'Enquiry to final bill',
        outcome: 'Details are spread over emails and spreadsheets, and the kitchen hears about a change last. Here everyone sees one event sheet.',
        builds: [
          'Enquiries, quotes and contracts',
          'A room calendar that blocks double bookings',
          'Menus, seating, equipment and staff',
          'Tasks for each team, and the final bill',
        ],
        ai: 'Drafts the quote from the enquiry, for your sales team to check.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            t: 'Wedding, 14 June',
            s: '120',
            r: [['', 'Quote', 'Accepted', 'ok'], ['', 'Garden room', 'Held', 'ok'], ['', 'Menu', 'To confirm', 'wn']],
          },
        },
      },
      {
        key: 'staff',
        name: 'Staff app',
        short: 'Shifts, tasks and messages',
        outcome: 'News and tasks travel on paper or in WhatsApp groups. An app gives each person their own shifts, tasks and training.',
        builds: [
          'Rotas, shift swaps and leave requests',
          'Task lists by role, with photos',
          'Short training lessons and checklists',
          'Messages to a team, a hotel or everyone',
        ],
        ai: 'Translates messages for teams who speak different languages.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: { draw: 'chat', data: { w: 208, t: 'Housekeeping', s: 'Now', m: ['Room 212 needs a crib', 'Voy en 5 minutos', '“On my way in 5 minutes”'] } },
      },
      {
        key: 'guest',
        name: 'Guest app',
        short: 'The stay on their phone',
        outcome: 'Guests call the desk for everything, from towels to the wifi code. Here they check in, ask, order and pay on their phone.',
        builds: [
          'Check-in, and a phone key if your locks allow it',
          'Requests sent straight to the right team',
          'Room service, restaurant and spa booking',
          'The bill, payment and check-out',
        ],
        ai: 'Replies in the guest’s language and passes anything unusual to the desk.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Welcome, Ana',
            t: 'Room 412 is ready',
            r: [['lock', 'Phone key', 'Active', 'ok'], ['users', 'Extra towels', '10 min', ''], ['card', 'Dinner', '20:00', '']],
            b: 'Ask for something',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff type the same booking into two or three systems. We link them, so a detail is entered once.',
        builds: [
          'Links between bookings, tills, locks and accounts',
          'Live updates, or a schedule for older systems',
          'Checks that stop a wrong or half-finished booking',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Rooms', 'win'], ['Till', 'card'], ['Locks', 'lock'], ['Spa', 'users']],
            t: 'Guest stay',
            r: [['Dinner', 'On bill', 'ok'], ['Key', 'Active', 'ok'], ['Name', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'Guests remember how people treated them. So your own staff decide anything that affects a guest’s safety, their money or their trust, and AI only prepares the work for it.',
    rows: [
      { work: 'Room prices', ai: 'Suggests a price and explains why', team: 'Your manager approves it, within limits' },
      { work: 'Complaints and refunds', ai: 'Collects the facts and drafts a reply', team: 'A manager decides what to offer' },
      { work: 'Allergies', ai: 'Shows which dishes contain an allergen', team: 'The chef confirms the recipe and any doubt' },
      { work: 'Repairs', ai: 'Points out equipment that behaves differently', team: 'Your engineer decides what to fix and when' },
      {
        work: 'Confirmations and simple requests',
        ai: 'Sends them, and passes on requests',
        team: 'No approval needed. Your staff can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your staff see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'Hotel system (PMS)', text: 'Reads bookings, rooms and bills' },
      { name: 'Booking channels', text: 'Reads rooms and prices on your website and OTAs, and keeps them the same' },
      { name: 'Restaurant till (POS)', text: 'Reads orders, menus and sales' },
      { name: 'Rooms and equipment', text: 'Reads door locks, thermostats and sensors where you have them' },
      { name: 'Staff and tasks', text: 'Reads rotas and skills' },
      { name: 'Guest messages', text: 'Answers questions and sends confirmations in your app, on WhatsApp, by SMS or by email' },
    ],
  },
  data: {
    heading: 'How we protect guest data where you work',
    intro: 'If guest data has to stay in one country or inside your group, the AI can run in your own cloud account or on your own servers.',
    laws: [
      {
        region: 'Everywhere you take cards',
        law: 'PCI DSS',
        text: 'We keep card numbers away from the AI. Payments stay with your payment provider.',
      },
      { region: 'UK and Europe', law: 'GDPR', text: 'We sign a data processing agreement and use only the guest details each task needs.' },
      {
        region: 'United Arab Emirates',
        law: 'Personal Data Protection Law',
        text: 'We record the consent the law asks for, and limit who can see each guest’s details.',
      },
      { region: 'India', law: 'DPDP Act', text: 'We record the guest’s consent, and what it covers, before their data is used.' },
    ],
  },
  start: {
    intro: 'You see the result in one hotel or one kitchen before you pay for more. Then we take it to the rest of the group.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [{ name: 'Hotels', example: 'Example: phone bookings at one hotel' }, { name: 'Restaurants', example: 'Example: food waste in one kitchen' }],
    steps: [
      {
        title: 'Measure',
        text: [
          'We listen to a week of calls and record how many are missed and how many become bookings.',
          'We weigh what the kitchen throws away for two weeks and note which dishes it comes from.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We connect your booking system and agree the answers with your reservations team.',
          'We connect your till and bookings, and agree portion sizes with your chef.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI answers the calls nobody can take. Your team checks each booking, and we compare results.',
          'AI suggests how much to prepare, and the chef decides. We track waste and dishes that run out.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, AI takes calls at busy hours too, and we add the next hotel.',
          'Once the results hold, we add stock orders and then the next restaurant.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your hospitality product from an idea to real use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Our team has worked on hospitality projects, and Bay Area founders trust us, from bootstrapped builders to Series D.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI, and try it with real guest questions or bookings. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves guests or staff real time and add it to the product you already sell, whether it is for hotels, restaurants, travel or events. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'demo',
        need: 'Our AI works in the demo, but not on a busy night.',
        answer: 'We train and test models on real calls, menus and languages, build the data pipelines behind them, and check that answers stay fast and correct when everyone asks at once.',
        link: { label: 'Improve your AI', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand hospitality.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a big group. Now we have to go live.',
        answer: 'We act as your forward-deployed engineers. We connect your product to the systems each location uses, answer the group’s security questions and support the staff, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who starts with how your team serves its guests.',
    points: [
      {
        title: 'We start with staff',
        text: 'We spend time with the people at the desk, on the floors and in the kitchen, so the system fits a real shift.',
      },
      {
        title: 'We build the AI and the software',
        text: 'One company for the booking site, the guest app, the data behind them and the AI inside them.',
      },
      {
        title: 'Guest trust first',
        text: 'Staff approval, access rules and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One task costs your teams hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a hospitality product',
    ],
    notFit: 'You want AI to replace the people your guests meet',
    questions: [
      {
        q: 'There are many hotel tools. Why build our own?',
        a: 'Often you shouldn’t. If a ready-made tool does the job, we’ll tell you. Building makes sense when you run several locations with your own way of working, when the tools you have don’t share data, or when the monthly fees for each hotel add up to more than owning the software.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'What if the AI promises a room or a price we can’t give?',
        a: 'It reads rooms and prices from your hotel system at the moment the guest asks, and you set what it may offer. A free upgrade or a refund goes to a manager. Before launch we test it with hundreds of real guest questions, including the awkward ones, and you see the results.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'Will our guests dislike talking to a machine?',
        a: 'Some will, so they can ask for a person at any time, and the AI says that it is AI. It is most useful where nobody answers today: a call at 2 am, or a message during check-in. Your staff take over the conversation with everything the guest has already said.',
      },
      {
        q: 'Our hotel system is old. Can you still connect to it?',
        a: 'Usually. Newer systems offer a standard connection, sometimes for a fee from the vendor. For older ones we can work with scheduled exports, or software can use the screens the way your staff do. We check this first, so you know before you pay for the build.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'We run a franchise. Do we need the brand’s permission?',
        a: 'Often, yes, if the tool connects to the brand’s systems or uses its name with guests. Check your agreement before we start. We prepare what the brand’s team usually asks for: what data is used, where it is stored and how it is secured.',
      },
      {
        q: 'What happens to guest and card data?',
        a: 'Card numbers stay with your payment provider and the AI doesn’t see them. Guest details can stay in your own cloud account or a named country, and the AI gets only what a task needs. AI services may not train on them.',
        link: { label: 'See how we protect guest data', hash: 'data' },
      },
      {
        q: 'Our staff change every season. How will they learn it?',
        a: 'We design each screen so that a new colleague can do the task on the first day, in their own language, on the phone they already carry. We watch real staff use it before launch and simplify the steps where they stop.',
      },
      {
        q: 'How will we know it pays for itself?',
        a: 'We agree one number before we start, such as missed calls, minutes to clean a room or the share of direct bookings, and measure where it stands today. One location tries it first. If the number doesn’t move, you find out early, before you pay for the other locations.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'When in the season should we start?',
        a: 'Start talking in high season, when the problem is easiest to see, and build when it gets quieter. We don’t switch anything new on during your busiest weeks.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how many locations and languages you need, and how tidy the data is. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are a hospitality tech startup. Do you build the product, or join our team?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as hotel or restaurant groups, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'How long does it take to connect to a hotel system?',
        a: 'The vendor’s approval often takes longer than the code. At one 2026 industry roundtable, startups described two to three months with some large vendors. We build against a test hotel while you wait, and start the paperwork in the first week.',
        link: {
          label: 'Read about the roundtable',
          href: 'https://www.hospitalitynet.org/news/4136032/why-innovation-in-hospitality-moves-slowly-and-what-could-speed-it-up',
        },
      },
    ],
  },
  closing: {
    heading: 'Tell us what keeps your team away from guests.',
    text: 'Pick one task that takes too long, such as phone bookings, room lists or stock orders. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Hotels, resorts, restaurants and venues',
    top: ['Phone and message bookings', 'Room rates, revenue', 'Food waste'],
    same: {
      calls: 'Phone and message bookings',
      docs: 'Closing and invoices',
      early: 'Repairs in good time',
      plan: 'Busy week planning',
      data: 'Answers from data',
    },
  },
};
