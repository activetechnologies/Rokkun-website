/* Healthcare: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const healthcare: IndustryContent = {
  meta: {
    title: 'AI and software for healthcare · Rokkun',
    description: 'AI and software for hospitals and clinics. Everyday problems explained: what happens today and what we can build for you.',
  },
  name: 'Healthcare',
  hero: {
    line1: 'More time for care.',
    line2: 'Less for paperwork.',
    lead: 'We build AI and software for hospitals and clinics that cut the typing, the calls and the chasing.',
  },
  problem: {
    heading: 'Paperwork takes your care teams’ time away from patients.',
    cards: [
      {
        title: 'Doctors',
        text: 'They type notes, orders and forms between patients, and often finish them at home.',
        help: 'AI writes the first draft of the note. The doctor corrects and signs it.',
      },
      {
        title: 'Nurses',
        text: 'They check many patients by hand, and spend part of each shift finding cover for colleagues.',
        help: 'AI watches the readings and points out who needs a visit first. It also finds cover for open shifts.',
      },
      {
        title: 'Office staff',
        text: 'They call insurers, chase documents and ask permission for treatment a doctor has already chosen.',
        help: 'AI checks insurance the night before and prepares each approval request for your team.',
      },
      {
        title: 'Billing teams',
        text: 'They correct and resend claims that were denied for a small mistake.',
        help: 'AI reads every claim before it goes out and lists what is wrong or missing.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your healthcare teams work.',
    groups: [
      {
        name: 'Patients',
        text: 'Calls, bookings, refills and follow-ups',
        items: [
          {
            name: 'Patient phone calls',
            headline: 'Answer every call, even at eight on Monday morning',
            today: 'Monday morning, forty people call in the same half hour. Most want to book, move a visit or ask if a result is ready. They wait, hang up and call again, and the patient who needs help urgently is in the same queue.',
            build: 'an AI voice agent that answers the phone and finishes simple requests.',
            steps: [
              'Picks up at once, in the caller’s language, and understands normal speech',
              'Books, moves or cancels a visit in your own system during the call',
              'Passes urgent or worried callers to your staff straight away, with a summary',
            ],
            sample: {
              kind: 'chat',
              title: 'Phone call, Monday 08:04',
              messages: ['Good morning, how can I help?', 'I need to move my visit with Dr Rao', 'Of course. Wednesday at 15:30 is free. Shall I move it?'],
            },
          },
          {
            name: 'Missed appointments',
            headline: 'Fill the slots patients forget or cancel late',
            today: 'Patients forget, or they can’t get through on the phone to cancel. The doctor sits with an empty slot while other patients wait weeks for one.',
            build: 'AI that predicts who may not come, and an agent that refills the slot.',
            steps: [
              'Works out which patients are likely to miss their visit, based on past visits',
              'Messages them on WhatsApp or SMS to confirm, move or cancel',
              'Offers every freed slot to the next patient on the waiting list',
            ],
            sample: {
              kind: 'chat',
              title: 'WhatsApp, the day before',
              messages: ['Hi Omar, can you still make 10:20 tomorrow?', 'No, I am travelling', 'No problem. Thursday at 09:00 is free. Shall I book it?'],
            },
            fact: {
              label: 'A published result',
              text: 'One English hospital trust cut missed appointments by 30% in six months and saw 1,910 more patients ([NHS England, 2024](https://www.england.nhs.uk/2024/03/nhs-ai-expansion-to-help-tackle-missed-appointments-and-improve-waiting-times/)).',
            },
          },
          {
            name: 'Finding a doctor',
            headline: 'Send patients to the right doctor the first time',
            today: 'A patient with knee pain doesn’t know whether to see a GP, an orthopaedic surgeon or a rheumatologist. They guess, wait two weeks for the visit, and are then told to see someone else.',
            build: 'an AI guide that asks about symptoms and books the right doctor.',
            steps: [
              'Asks what is wrong and the follow-up questions a nurse would ask, in your app or on WhatsApp',
              'Spots urgent signs, such as chest pain, and connects the patient to your staff at once',
              'Suggests the right speciality and books the visit',
            ],
            sample: {
              kind: 'chat',
              title: 'Patient app',
              messages: [
                'What is troubling you today?',
                'My knee hurts and is swollen after a fall',
                'An orthopaedic doctor is the right start. Thursday at 11:00?',
              ],
            },
          },
          {
            name: 'Admission forms',
            headline: 'Finish the admission paperwork before the patient arrives',
            today: 'On the day of admission, patients stand at the desk and fill in the same details they gave last time. Staff type everything into the system, copy ID and insurance cards, and chase whatever is missing.',
            build: 'an AI agent that completes admission with the patient in a chat.',
            steps: [
              'Messages the patient a few days before, in a simple chat',
              'Collects their details, consent forms and photos of ID and insurance cards',
              'Checks that nothing is missing and puts it into your hospital system',
            ],
            sample: {
              kind: 'chat',
              title: 'Two days before admission',
              messages: [
                'Hi Sara, ready to check in for Tuesday?',
                'Yes, but my address changed',
                'Thanks, updated. Please send a photo of your insurance card.',
              ],
            },
          },
          {
            name: 'After the visit',
            headline: 'Ask how the patient is doing before they stop coming',
            today: 'The doctor asks a patient to come back in a week. Nobody reminds them, so some treatments simply stop halfway. The clinic finds out months later, when the problem has got worse.',
            build: 'an AI agent that stays in touch on WhatsApp after every visit.',
            steps: [
              'Sends the plan in simple words, in the patient’s language',
              'Asks after a few days how they feel, and passes worrying answers to a nurse',
              'Books the next visit in your own system, and asks for feedback once treatment ends',
            ],
            sample: {
              kind: 'chat',
              title: 'WhatsApp, day 6',
              messages: ['Hi Meera, how is the knee today?', 'Better, but still swollen', 'Thank you. Nurse Asha will call you at 11:00. Your check-up is on Friday at 10:00.'],
            },
          },
          {
            name: 'Medicine refills',
            headline: 'Remind the patient before the last tablet is gone',
            today: 'A patient buys tablets for 30 days. Nobody notes when they run out, because staff have no time to fill in a list. The patient forgets for a week, or buys them somewhere else.',
            build: 'AI that reads each sale from your billing software and works out the day the medicine runs out.',
            steps: [
              'Takes the medicine, the quantity and the dose from the bill, so nobody types anything',
              'Reads the bill or the strip through a counter camera where the software can’t be connected',
              'Sends a WhatsApp reminder three days before. The pharmacist checks every refill',
            ],
            sample: {
              kind: 'rows',
              title: 'Refills due, from today’s bills',
              rows: [
                { label: 'Blood pressure, 30 tablets', value: '3 days left', state: 'check' },
                { label: 'Thyroid, 60 tablets', value: '24 days left', state: 'ok' },
                { label: 'Reminder', value: 'Sent on WhatsApp' },
              ],
            },
          },
        ],
      },
      {
        name: 'Cameras and scans',
        text: 'AI that looks at rooms, X-rays and ultrasound',
        items: [
          {
            name: 'Dental and X-ray screening',
            headline: 'Spot early problems on X‑rays that are easy to miss',
            today: 'A dentist may read dozens of X-rays in a day. Early decay and bone loss show up as faint shadows, and they are easy to miss at the end of a long list.',
            build: 'AI that looks at every X-ray and marks what needs a second look.',
            steps: [
              'Checks each X-ray as soon as it is taken',
              'Marks the areas that look unusual, such as decay or bone loss',
              'Lets the dentist confirm or dismiss each mark, and show the patient what they see',
            ],
            sample: {
              kind: 'drawing',
              title: 'Dental X-ray',
              rows: [{ label: 'Possible decay', value: 'Dentist to confirm', state: 'check' }],
              drawing: 'dental-and-x-ray-screening',
              from: 4,
            },
          },
          {
            name: 'Ultrasound reports',
            headline: 'Write the report without copying numbers by hand',
            today: 'The sonographer writes each measurement on a worksheet. The radiologist then types or dictates the same numbers into the report. If one is copied wrongly or left out, someone has to go back to the scan.',
            build: 'AI that reads the scan images and drafts the report.',
            steps: [
              'Reads the measurements from the scan images',
              'Fills in the worksheet and flags any missing or unusual value',
              'Drafts the report in your template for the radiologist to check and sign',
            ],
            sample: {
              kind: 'rows',
              title: 'Pregnancy scan, 20 weeks',
              rows: [
                { label: 'Measurements', value: '12 filled in', state: 'ok' },
                { label: 'Head circumference', value: 'Missing, please check', state: 'check' },
                { label: 'Report', value: 'Draft, not signed' },
              ],
            },
          },
          {
            name: 'Waiting rooms',
            headline: 'Open another desk before the queue reaches the door',
            today: 'At half past nine the waiting room is full. One desk has twelve people in front of it, and the next one has two. The manager hears about it when a patient complains.',
            build: 'AI that counts who is waiting, through the cameras you already have.',
            steps: [
              'Counts the people in each waiting area and measures how long the queue takes',
              'Messages the manager when a queue passes your limit, and names the desk that is free',
              'Shows the busy hours of each clinic. It counts people without recognising faces',
            ],
            sample: {
              kind: 'bars',
              title: 'Waiting now, 09:35',
              values: [['Desk 1', 12], ['Desk 2', 2], ['Lab', 7], ['X-ray', 4]],
              alt: 'People waiting at each desk, highest at desk 1 with 12',
              rows: [{ label: 'Desk 1', value: 'Send people to desk 2', state: 'check' }],
            },
            more: { label: 'Read the guide to AI CCTV', route: 'guide-ai-for-existing-cctv-cameras' },
          },
        ],
      },
      {
        name: 'Paperwork',
        text: 'Insurance, claims, notes and reports',
        items: [
          {
            name: 'Insurance checks',
            headline: 'Know what each patient’s insurance covers before they arrive',
            today: 'Your front desk logs in to one insurer website after another, or waits on the phone, to find out if tomorrow’s patients are covered. When a check is missed, the patient gets a surprise bill or you don’t get paid.',
            build: 'an AI agent that checks every patient’s insurance the night before.',
            steps: [
              'Reads tomorrow’s appointments from your booking system',
              'Checks each plan with the insurer: what is covered, what is left and what the patient pays',
              'Has the answers ready in the morning, and passes unclear cases to your team',
            ],
            sample: {
              kind: 'rows',
              title: 'Tomorrow’s patients',
              rows: [
                { label: 'Crown, 09:00', value: 'Covered 50%', state: 'ok' },
                { label: 'Cleaning, 09:40', value: 'Covered 100%', state: 'ok' },
                { label: 'Root canal, 10:20', value: 'Needs a call', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'A check done by hand costs a US medical practice $8.57. An electronic one costs $2.00 ([CAQH Index, 2024](https://www.caqh.org/hubfs/Index/2024%20Index%20Report/CAQH_IndexReport_2024_FINAL.pdf)).',
            },
          },
          {
            name: 'Prior authorisation',
            headline: 'Get treatments approved without chasing the insurer',
            today: 'Before an MRI, an operation or a costly medicine, many insurers must approve it first. Someone searches the patient’s file for old reports, fills in the insurer’s form and calls to follow up, while the patient waits.',
            build: 'an AI agent that reads the patient’s file and prepares the approval request.',
            steps: [
              'Reads the insurer’s rules for that treatment',
              'Finds the notes, scans and test results that answer them in the patient’s file',
              'Fills in the request, lists anything missing and leaves it for your team to send',
            ],
            sample: {
              kind: 'rows',
              title: 'Approval request, knee MRI',
              rows: [
                { label: 'Insurer’s rules', value: '6 of 7 met', state: 'ok' },
                { label: 'Still missing', value: 'Earlier X-ray report', state: 'check' },
                { label: 'Request', value: 'Drafted, not sent' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'US practices handle 39 of these requests per doctor every week. They take 13 hours of doctor and staff time ([AMA survey, 2024](https://ama-assn.org/practice-management/prior-authorization/fixing-prior-auth-nearly-40-prior-authorizations-week-way)).',
            },
          },
          {
            name: 'Coding and claims',
            headline: 'Send claims that are right the first time',
            today: 'After each visit, a coder reads the doctor’s note and turns it into billing codes. If a code is wrong or a document is missing, the insurer denies the claim, and your team has to fix it and send it again weeks later.',
            build: 'AI that reads the doctor’s note, suggests the codes and checks the claim.',
            steps: [
              'Reads the note and suggests ICD-10 and procedure codes, with the sentence behind each one',
              'Checks the claim against that insurer’s rules before it goes out',
              'Lists what is missing, so your coder can correct it, approve it and send it',
            ],
            sample: {
              kind: 'rows',
              title: 'Claim, before it is sent',
              rows: [
                { label: 'Codes suggested', value: '4', state: 'ok' },
                { label: 'Missing', value: 'Signed referral', state: 'check' },
                { label: 'Claim', value: 'Waiting for your coder' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'At Oregon Health & Science University, denials caused by coding fell by 70% in radiology after AI coding was introduced ([Healthcare IT News, 2025](https://www.healthcareitnews.com/news/autonomous-coding-ai-shows-impressive-results-ohsu)).',
            },
          },
          {
            name: 'Notes and summaries',
            headline: 'Let doctors look at the patient, not the screen',
            today: 'Doctors type while the patient talks, then finish their notes after clinic or at home. Discharge summaries wait until someone has a free moment, so patients go home later than they could.',
            build: 'AI that listens to the visit and writes the first draft of the note.',
            steps: [
              'Listens to the visit, with consent',
              'Drafts the note or discharge summary in your format: history, findings and plan',
              'Waits for the doctor to correct and sign it before anything is saved',
            ],
            sample: {
              kind: 'wave',
              title: 'Visit recording, 11 minutes',
              rows: [
                { label: 'Reason for visit', value: 'Migraine, three weeks' },
                { label: 'Plan', value: 'New medicine, review in 14 days' },
                { label: 'Note', value: 'Draft, needs signature', state: 'check' },
              ],
            },
            fact: {
              label: 'A published result',
              text: '7,260 US doctors saved an estimated 15,791 hours of note-taking in 63 weeks with a tool like this ([AMA](https://ama-assn.org/practice-management/digital-health/ai-scribes-save-15000-hours-and-restore-human-side-medicine)).',
            },
          },
          {
            name: 'Patient history',
            headline: 'Know the patient’s story before they sit down',
            today: 'A new patient arrives with ten years of records: letters, lab results and scans from three hospitals. The doctor has a few minutes to find what matters, and asks the patient to remember the rest.',
            build: 'AI that reads the whole file and writes a one-page summary.',
            steps: [
              'Reads notes, letters, lab results and scanned papers from before the visit',
              'Writes a short summary: conditions, medicines, allergies and what changed',
              'Links every line to the page it came from, so the doctor can check it',
            ],
            sample: {
              kind: 'rows',
              title: 'Before the visit, Mrs Silva',
              rows: [
                { label: 'Pages read', value: '214', state: 'ok' },
                { label: 'New since last visit', value: 'Kidney result is lower', state: 'check' },
                { label: 'Every line', value: 'Linked to its source', state: 'ok' },
              ],
            },
          },
          {
            name: 'Quality reports',
            headline: 'Be ready for an inspection without weeks of searching',
            today: 'Before every deadline or inspection, the quality team goes through files to count infections, falls and waiting times. The evidence sits in different places, and a missing record is only noticed at the last minute.',
            build: 'AI that reads patient records all year and fills in the report.',
            steps: [
              'Finds the cases each quality measure needs in your patient records',
              'Fills in the report, with a link from each figure to the record behind it',
              'Shows gaps early, and leaves the final report for your quality team to approve',
            ],
            sample: {
              kind: 'rows',
              title: 'Quality report, this quarter',
              rows: [
                { label: 'Patient falls', value: '14, all with evidence', state: 'ok' },
                { label: 'Hand hygiene checks', value: '2 wards missing', state: 'check' },
                { label: 'Report', value: 'Draft, not approved' },
              ],
            },
          },
        ],
      },
      {
        name: 'Daily operations',
        text: 'Beds, shifts and medicines',
        items: [
          {
            name: 'Beds and discharges',
            headline: 'Free up beds sooner for the patients who are waiting',
            today: 'Patients wait in the emergency department because no bed is free on the ward. Meanwhile, some patients are well enough to go home but are still waiting for a test result, a medicine or a signature.',
            build: 'AI that predicts who can go home today and finds what is holding them up.',
            steps: [
              'Reads bed status, test results and care plans across your wards',
              'Lists who may be ready today, and what each patient is waiting for',
              'Reminds the right person to finish it. The doctor decides who goes home',
            ],
            sample: {
              kind: 'rows',
              title: 'Ward 5, this morning',
              rows: [
                { label: 'Bed 3', value: 'Waiting for medicines', state: 'check' },
                { label: 'Bed 7', value: 'Summary not signed', state: 'check' },
                { label: 'Bed 12', value: 'Staying, in treatment' },
              ],
            },
          },
          {
            name: 'Open nursing shifts',
            headline: 'Fill an open shift without a round of phone calls',
            today: 'A nurse calls in sick at five in the afternoon. The ward manager works down a list, calling one person after another, then pays an agency because nobody could be found in time.',
            build: 'an AI agent that finds, asks and books cover for the shift.',
            steps: [
              'Finds who is free, qualified for that ward and has had enough rest',
              'Messages the best matches first and answers their questions',
              'Books the first nurse who says yes, updates the rota and tells the manager',
            ],
            sample: {
              kind: 'rows',
              title: 'Friday night, intensive care',
              rows: [
                { label: 'Free and qualified', value: '4 nurses' },
                { label: 'Asked first', value: 'Two who know the ward' },
                { label: 'Shift', value: 'Filled, rota updated', state: 'ok' },
              ],
            },
          },
          {
            name: 'Medicines and delivery',
            headline: 'Have the medicine ready before the patient asks for it',
            today: 'Patients leave the doctor, queue at the pharmacy and sometimes find the medicine is out of stock. When you deliver, staff spend the day answering calls that ask where the order is.',
            build: 'AI that predicts which medicines you will need, and an agent that handles each order.',
            steps: [
              'Predicts demand for each pharmacy, so medicines are reordered before they run out',
              'Reads the prescription and prepares the order for the pharmacist to approve',
              'Answers “where is my order” without a call to your staff',
            ],
            sample: {
              kind: 'route',
              title: 'Order 2 of 14 today',
              step: 2,
              rows: [
                { label: 'Prescription', value: 'Checked', state: 'ok' },
                { label: 'Order', value: 'Packed at nearest pharmacy', state: 'ok' },
                { label: 'Delivery', value: 'Arriving 17:30' },
              ],
            },
          },
        ],
      },
      {
        name: 'Patient safety',
        text: 'Early warnings, before harm is done',
        items: [
          {
            name: 'Early ward warnings',
            headline: 'Notice sooner when a patient worsens',
            today: 'Nurses check pulse, blood pressure and oxygen every few hours. Each reading can look acceptable on its own, while together they show a patient slowly becoming very ill, often at night when fewer staff are on duty.',
            build: 'AI that watches every patient’s readings, day and night.',
            steps: [
              'Follows vital signs and lab results as they are recorded',
              'Looks for the patterns that come before sepsis and other emergencies',
              'Alerts the nurse and doctor, and shows the readings behind the alert. They decide what to do',
            ],
            sample: {
              kind: 'trend',
              title: 'Ward 3, bed 12',
              line: 'M0 128C70 126 120 122 170 116S260 88 300 68 360 46 400 38',
              dot: [254, 94],
              row: { label: 'Pulse up, blood pressure down', value: 'Nurse alerted', state: 'check' },
            },
            fact: {
              label: 'A published result',
              text: 'In [a study at five US hospitals](https://pmc.ncbi.nlm.nih.gov/articles/PMC9512693/), the death rate was 3.3 percentage points lower when staff confirmed a sepsis alert within three hours.',
            },
          },
          {
            name: 'Prescription safety',
            headline: 'Catch a harmful prescription before it reaches the patient',
            today: 'A patient’s allergies may sit in one system and their current medicines in another. A doctor with ten minutes per patient can’t always see both, so a dangerous combination can slip through.',
            build: 'a safety check on every prescription, with AI reading the notes and your rules deciding.',
            steps: [
              'Finds allergies, current medicines and test results, even when they are only written in a note',
              'Checks every new prescription against safety rules your pharmacists have approved',
              'Warns the doctor, and says why, before the prescription is final',
            ],
            sample: {
              kind: 'rows',
              title: 'New prescription',
              rows: [
                { label: 'Already taking', value: 'Warfarin' },
                { label: 'Doctor adds', value: 'Ibuprofen' },
                { label: 'Warning', value: 'Higher risk of bleeding', state: 'check' },
              ],
            },
            fact: {
              label: 'Why it matters',
              text: 'Medication errors cost an estimated $42 billion a year worldwide ([World Health Organization](https://www.who.int/initiatives/medication-without-harm)).',
            },
          },
          {
            name: 'Long-term conditions',
            headline: 'Call the right patients before they need emergency care',
            today: 'You look after thousands of people with diabetes or heart disease. Most are stable and some are quietly getting worse, but nobody has time to open every file to find them.',
            build: 'AI that goes through every patient’s file each week and finds rising risk.',
            steps: [
              'Goes through test results, refills and missed visits every week',
              'Picks out the patients whose risk is rising, and gives the reason',
              'Gives your care team a short call list, and records what was agreed',
            ],
            sample: {
              kind: 'rows',
              title: 'Call list, this week',
              rows: [
                { label: 'Mr Khan, 61', value: 'Sugar rising for 6 months', state: 'check' },
                { label: 'Mrs Silva, 54', value: 'No refill since May', state: 'check' },
                { label: 'Other 1,240 patients', value: 'Stable', state: 'ok' },
              ],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Forecasts, digital twins and quick answers',
        items: [
          {
            name: 'Digital twin of a hospital',
            headline: 'Try the new ward plan before you move a single bed',
            today: 'You want to open ten more beds, or move the discharge lounge. It looks right on paper. After the move, the queue has shifted from the ward to the X-ray department, and changing it back takes months.',
            build: 'a digital twin: a live computer model of how patients move through your hospital.',
            steps: [
              'Copies your patient flow from real arrivals, stays, tests and staffing',
              'Tries more beds, new rotas or a bad flu week, and shows where people would wait',
              'Stays up to date, so you can ask the next question too. Your managers decide',
            ],
            sample: {
              kind: 'dash',
              title: 'Plan A: ten more beds on ward 5',
              figures: [
                { label: 'Emergency wait', value: '−38 min', line: 1 },
                { label: 'Beds in use', value: '84%', line: 2 },
                { label: 'X-ray queue', value: '+12 min', line: 0 },
              ],
            },
            more: { label: 'How a digital twin for operations works', route: 'digital-twin-operations' },
          },
          {
            name: 'Planning for busy days',
            headline: 'Know the busy days in advance',
            today: 'Staff rotas are often planned weeks ahead from habit. Then a Saturday fills the emergency department, a ward runs short of beds, and managers spend the day finding extra people.',
            build: 'AI that predicts patients, beds and staff for the weeks ahead.',
            steps: [
              'Learns from past visits, seasons, holidays and local events',
              'Predicts how many patients to expect each day, by department',
              'Suggests where to add staff or beds. Your managers decide',
            ],
            sample: {
              kind: 'bars',
              title: 'Emergency visits, next week',
              values: [['Mon', 82], ['Tue', 64], ['Wed', 58], ['Thu', 61], ['Fri', 70], ['Sat', 88], ['Sun', 79]],
              alt: 'Expected visits by day, highest on Saturday at 88',
              rows: [{ label: 'Saturday', value: 'Add one nurse', state: 'check' }],
            },
          },
          {
            name: 'One view of all clinics',
            headline: 'Hear about a problem before patients complain',
            today: 'A card machine fails in one clinic and a nurse is missing in another. The news travels through WhatsApp groups and phone calls, so head office may hear about it hours later.',
            build: 'AI that reads every message and voice note, and sends each problem to the right person.',
            steps: [
              'Lets staff report a problem the way they do now, with a message or voice note',
              'Reads each report, works out how urgent it is and sends it to the person who can fix it',
              'Shows every clinic and its open problems on one screen',
            ],
            sample: {
              kind: 'grid',
              title: '20 clinics, now',
              count: 20,
              marked: [3, 10],
              alt: 'Twenty clinics, two with a problem',
              rows: [
                { label: 'Clinic 04', value: 'Card machine down', state: 'check' },
                { label: 'Clinic 11', value: 'Short one nurse', state: 'check' },
                { label: 'Other 18 clinics', value: 'No issues', state: 'ok' },
              ],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why waiting times rose, and get the answer in a minute',
            today: 'Someone exports data from several systems into a spreadsheet at the end of every month. The report shows that waiting times went up, but not why. Finding out takes another week and another spreadsheet.',
            build: 'an AI analyst that any manager can ask, in plain words.',
            steps: [
              'Answers from your records, beds, billing and staffing data, and shows where each number comes from',
              'Looks for the reason when a number moves, by ward, department or doctor',
              'Writes the weekly summary by itself. Your managers decide what to do',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a clinic manager',
              messages: [
                'What would you like to know?',
                'Why did waiting times rise last week?',
                'Mostly Tuesday. Two doctors were away and 31 visits moved to one room.',
              ],
            },
          },
          {
            name: 'Private AI for the hospital',
            headline: 'Ask about rules and records without sending them away',
            today: 'A nurse needs the current protocol at 2 a.m. The intranet has four versions. Someone pastes a patient’s notes into a public chatbot to get a quick summary.',
            build: 'a private assistant on Rokkun ONICX™ that stays inside your own systems.',
            steps: [
              'Answers from the approved protocol, and shows its date and page',
              'Opens patient records only for the people who care for that patient',
              'Records each question, and says when it doesn’t know',
            ],
            sample: {
              kind: 'chat',
              title: 'Night shift, 02:10',
              messages: ['Which protocol applies for a fall on the ward?', 'Falls protocol, version 7, page 2. It starts with a call to the doctor on duty.'],
            },
            more: { label: 'How private AI works', route: 'private-and-sovereign-ai' },
          },
          {
            name: 'Data that AI can use',
            headline: 'Get your data ready, so the AI gives right answers',
            today: 'The same patient can be “M. Khan” in the lab and “Mohammed Khan” in the clinic, and years of history sit in scanned letters. AI built on this data gives wrong answers, however good the model is.',
            build: 'a central data platform, with AI doing the matching and the reading.',
            steps: [
              'Matches records that belong to the same patient, and sends doubtful matches to a person',
              'Turns scanned letters and typed notes into data that can be searched and counted',
              'Checks for errors, and lets each person and each AI tool see only what they are allowed to',
            ],
            sample: {
              kind: 'rows',
              title: 'Three records, one patient',
              rows: [
                { label: 'Lab', value: 'M. Khan' },
                { label: 'Clinic', value: 'Mohammed Khan' },
                { label: 'Same birth date', value: 'Likely match', state: 'ok' },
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
        key: 'portal',
        name: 'Patient portal and app',
        short: 'Book, pay and see results',
        outcome: 'Patients call to book, pay or ask for a result. With a portal they do it themselves, at any hour.',
        builds: [
          'Booking, changing and cancelling visits',
          'Test results, once the doctor releases them',
          'Payments, receipts and insurance details',
          'One login for parents and carers',
        ],
        ai: 'Answers everyday questions, such as how to prepare for a scan, and passes medical ones to your staff.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Hello, Sara',
            s: 'Patient app',
            r: [['doc', 'Blood test', 'Result ready', 'ok'], ['users', 'Dr Rao, Tuesday', '10:20', ''], ['card', 'Last visit', 'Paid', 'ok']],
            n: 'Do I need to fast before my scan?',
          },
        },
      },
      {
        key: 'tele',
        name: 'Telemedicine',
        short: 'Follow-ups by video',
        outcome: 'Patients travel for an hour to hear that all is well. Suitable follow-ups can be a video visit, with the file open next to the call.',
        builds: [
          'Video visits in the browser or your app',
          'Booking and payment before the call',
          'Notes and prescriptions saved to the record',
          'An easy switch to a visit in person',
        ],
        ai: 'Collects symptoms before the call, so the doctor starts with a short summary.',
        tools: 'React · WebRTC · Node.js',
        sample: { draw: 'video', data: { t: 'Follow-up, 09:40', r: [['', 'Symptoms', 'Collected', 'ok'], ['', 'Notes', 'Draft', '']] } },
      },
      {
        key: 'clinic',
        name: 'Clinic management',
        short: 'Rooms, staff and stock',
        outcome: 'Each clinic keeps its own bookings, rotas and stock lists. One system runs them all the same way, and head office can compare them.',
        builds: [
          'One calendar for doctors, rooms and equipment',
          'Staff rotas, leave and cover',
          'Stock levels and orders',
          'Reports by clinic, doctor and service',
        ],
        ai: 'Predicts the busy hours, so you can open more slots or add staff.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'plan',
          data: { t: 'Clinic 04, today', r: [['Room 1', '110110'], ['Room 2', '011121'], ['X-ray', '100110']], f: ['Free slot', 'Filled', 'ok'] },
        },
      },
      {
        key: 'ehr',
        name: 'Health records (EHR)',
        short: 'One record per patient',
        outcome: 'Files sit on paper or in several systems, so patients repeat their history. One record gives every doctor the same facts.',
        builds: [
          'History, medicines, allergies, results and scans',
          'Note templates designed with your doctors',
          'Access by role, with a log of who opened a file',
          'Old records moved across and checked',
        ],
        ai: 'Sums up a long file before the visit, with a link to the source of each point.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Omar Khan, 61',
            s: 'Record',
            r: [['act', 'Blood sugar', 'Rising', 'wn'], ['warn', 'Allergy', 'Penicillin', ''], ['doc', 'Heart scan', 'June', '']],
            n: 'Summary of 42 pages, ready',
          },
        },
      },
      {
        key: 'bill',
        name: 'Billing system',
        short: 'Every claim, visit to payment',
        outcome: 'You see what was billed, but not which claims are stuck or why. This follows each charge until the money arrives.',
        builds: [
          'Charges created from the visit',
          'Claims sent, with the status of each one',
          'Rejected claims, sorted by value and deadline',
          'Patient bills, instalments and receipts',
        ],
        ai: 'Checks each claim for missing details before it goes out.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Claims',
            s: 'This month',
            r: [['Paid', '412', 0.82], ['With insurer', '96', 0.3], ['Rejected', '14', 0.1, 1]],
            f: ['14 to fix', 'Listed', 'wn'],
          },
        },
      },
      {
        key: 'therapy',
        name: 'Therapy programmes',
        short: 'Exercises between sessions',
        outcome: 'Patients stop their exercises at home and the therapist finds out weeks later. An app shows progress between sessions.',
        builds: [
          'Exercise videos chosen by the therapist',
          'Reminders, and a quick check of pain or mood',
          'Progress to review before each session',
          'Messages between patient and therapist',
        ],
        ai: 'Notices when someone is about to give up, and tells the therapist.',
        tools: 'Flutter · Python · PostgreSQL',
        sample: {
          draw: 'bars',
          data: { t: 'Knee programme', s: 'Week 3', v: [['M', 5], ['T', 6], ['W', 5], ['T', 3], ['F', 1]], f: ['Fewer exercises', 'Call', 'wn'] },
        },
      },
      {
        key: 'rpm',
        name: 'Remote patient monitoring',
        short: 'Readings from home',
        outcome: 'Once patients go home, you hear from them only when something goes wrong. Home readings help your nurses act sooner.',
        builds: [
          'Links to blood pressure, sugar and other devices',
          'An app where patients can type in a reading',
          'Alert limits set by your doctors',
          'A daily work list for your nurses',
        ],
        ai: 'Looks at the trend over several readings and suggests who to call first.',
        tools: 'Flutter · Python · Kafka',
        sample: {
          draw: 'app',
          data: {
            s: 'Good morning, Leela',
            t: 'Today’s readings',
            r: [['act', 'Blood pressure', '128/82', ''], ['bars', 'Blood sugar', 'Taken', 'ok'], ['users', 'Weight', '71 kg', '']],
            b: 'Message my nurse',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff type the same patient details into two or three systems. We link them, so a detail is entered once.',
        builds: [
          'Links between records, lab, imaging and billing',
          'Live updates, or a schedule for older systems',
          'Checks that stop a wrong or half-finished record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Finds records that may belong to the same patient, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Lab', 'act'], ['Imaging', 'win'], ['Wards', 'users'], ['Billing', 'card']],
            t: 'Patient record',
            r: [['Result', 'Added', 'ok'], ['Scan', 'Added', 'ok'], ['Name', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'A wrong answer can harm someone. So a qualified person on your team checks and approves anything that affects a patient’s treatment, before it is used or sent to anyone.',
    rows: [
      {
        work: 'Prescriptions',
        ai: 'Checks for allergies and harmful combinations, and warns',
        team: 'The doctor changes or confirms it',
      },
      { work: 'Scans and X-rays', ai: 'Marks the areas that look unusual', team: 'The radiologist or dentist diagnoses' },
      { work: 'Patient notes', ai: 'Writes the first draft', team: 'The doctor corrects and signs it' },
      { work: 'Insurance claims', ai: 'Suggests codes and finds missing papers', team: 'Your billing team approves and sends it' },
      {
        work: 'Reminders and bookings',
        ai: 'Sends them and moves visits on request',
        team: 'No approval needed. Your staff can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your staff see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'Patient records (EHR)', text: 'Reads history, results and notes' },
      { name: 'Booking and beds', text: 'Reads appointments, beds and staff rotas' },
      { name: 'Lab and imaging', text: 'Reads lab results, and scans from your PACS, as soon as they are ready' },
      { name: 'Pharmacy', text: 'Reads prescriptions and stock' },
      { name: 'Insurers', text: 'Checks cover, prepares requests and follows each claim until it is paid' },
      { name: 'Patient messages', text: 'Sends reminders and answers questions in your app, on WhatsApp or by SMS' },
    ],
  },
  data: {
    heading: 'How we protect patient data where you work',
    intro: 'If patient data can’t leave your hospital, the AI can run in your own cloud account or on your own servers.',
    laws: [
      {
        region: 'United States',
        law: 'HIPAA',
        text: 'We sign a business associate agreement, limit who can open each record and log every time one is opened.',
      },
      { region: 'UK and Europe', law: 'GDPR', text: 'We sign a data processing agreement and use only the patient details each task needs.' },
      {
        region: 'United Arab Emirates',
        law: 'UAE Health Data Law',
        text: 'We keep patient data inside the country, unless the law allows an exemption.',
      },
      { region: 'India', law: 'DPDP Act', text: 'We record the patient’s consent, and what it covers, before their data is used.' },
    ],
  },
  start: {
    intro: 'You see the result in one ward or one clinic before you pay for more. Then we take it to the rest of your organisation.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'Hospital', example: 'Example: discharge summaries on one ward' },
      { name: 'Clinic group', example: 'Example: insurance checks at one clinic' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We spend a few days on the ward and record how long patients wait for their discharge summary.',
          'We sit with the front desk for a few days and time how long each insurance check takes.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We connect to your records system and agree the summary format with your doctors.',
          'We connect your booking system and the insurers you deal with most.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI drafts each summary, and a doctor corrects and signs it. We track the corrections and the time saved.',
          'AI does the checks while your team still does them by hand. We compare the two every day.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once your doctors trust the drafts, we add the next ward, then the rest of the hospital.',
          'Once the results hold, your team stops the manual checks and we add the next clinic.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your digital health product from an idea to real use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Our healthcare work includes insurance checks for a US dental AI company and AI designed and tested for a hospital group in the Middle East.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI, and prove it on real, anonymised cases. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Our customers are asking for AI.',
        answer: 'We find where AI saves your users real time and add it to the product you already sell, inside the screens they know. No rebuild.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'demo',
        need: 'Our AI works in the demo, but not on real data.',
        answer: 'We train models for scans, medical language and messy records, build the data pipelines behind them, and test every release before it goes out.',
        link: { label: 'Improve your AI', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand healthcare.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a big customer. Now we have to go live.',
        answer: 'We act as your forward-deployed engineers. We connect your product to the customer’s systems, answer their security questions and support their staff, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who knows how hospitals and clinics really work.',
    points: [
      {
        title: 'Healthcare is familiar work',
        text: 'We have worked on insurance checks for a US dental AI company, and on prescriptions and pharmacy delivery for a hospital group in the Middle East.',
      },
      {
        title: 'We start with staff',
        text: 'We sit with the people who do the job today, so the system fits how your wards, clinics and front desk really work.',
      },
      {
        title: 'Patient safety comes first',
        text: 'Approvals, access rules and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One task costs your teams hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a digital health product',
    ],
    notFit: 'You want AI to treat patients without a clinician',
    questions: [
      {
        q: 'Our records system vendor is adding AI. Why not wait for it?',
        a: 'If your vendor already does what you need, use it, and we’ll tell you so. Those tools usually cover common tasks inside one system. We help when the work crosses several, such as records, insurer websites and phone calls, or when it follows rules that are your own.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'The AI will make mistakes. What happens then?',
        a: 'We plan for them. A discharge note stays a draft until a doctor signs it, and an unclear insurance check goes to your team with the reason. Before launch we test on your past cases and agree with you which errors are acceptable. After launch we study the corrections your staff make and fix the cause.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'Who is responsible if something goes wrong for a patient?',
        a: 'Your clinicians stay responsible for care, which is why they approve anything that affects it. We are responsible for what we build: how it was tested, how it is secured and how faults are fixed. We write down what the AI may and may not do before work starts, so your legal team can review it.',
      },
      {
        q: 'Where does patient data go when the AI reads it?',
        a: 'You choose: your own cloud account, a named country or your own servers. The AI gets only the details a task needs, and every access is logged. In the US we sign a business associate agreement. We use AI services under terms that don’t allow training on your data.',
        link: { label: 'See how we protect patient data', hash: 'data' },
      },
      {
        q: 'Our records system is old. Can you still connect to it?',
        a: 'Usually. Newer systems offer a standard connection. For older ones we can work with scheduled exports or read the database. If neither is possible, software can use the screens the way your staff do. We check this first, so you know before you pay for the build.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'Does this count as a medical device?',
        a: 'Booking, billing and drafting notes usually don’t. Software that analyses a scan or a heart signal usually does. In the US, a tool that supports a doctor’s decision can stay outside the rules if the doctor can check the reasons behind it. We look at this for each use case, and your regulatory adviser confirms it.',
        link: {
          label: 'Read the FDA guidance',
          href: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software',
        },
      },
      {
        q: 'Our AI pilot went nowhere. What would be different?',
        a: 'We agree one number before we start, such as minutes per discharge summary, and measure where it stands today. Then we work on your real cases, with the staff who will use it. If the number doesn’t move, you find out early, before you pay for a full rollout.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'How much of our doctors’ and nurses’ time will you need?',
        a: 'Some, and we plan it around their shifts. We need one clinician who can explain the work and check samples, one person from IT for access, and one person who can decide. We watch how the work is done today instead of holding long workshops, and agree the hours with you before we start.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how tidy the data is and whether medical device rules apply. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are a digital health startup. Do you build it, or join us?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as hospitals or insurers, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'Must we be HIPAA ready before our first US customer?',
        a: 'Yes, if you will handle their patient records. You sign a business associate agreement with the hospital, clinic or insurer, and the safeguards must be in place before the first real patient. Until then you can build and demo with invented data. Many customers also ask for a SOC 2 report, so we build with that in mind.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us what slows your hospital or clinic down.',
    text: 'Pick one task that takes too long, such as insurance checks, notes or filling shifts. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Hospitals, clinics, labs and pharmacies',
    top: ['Patient phone calls', 'Notes and summaries', 'Coding and claims'],
    same: {
      calls: 'Patient phone calls',
      docs: 'Prior authorisation',
      early: 'Early ward warnings',
      plan: 'Planning for busy days',
      data: 'Answers from data',
    },
  },
};
