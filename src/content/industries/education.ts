/* Education: all words of the industry page, and of its card on the Industries overview page. */
import type { IndustryContent } from './types';

export const education: IndustryContent = {
  meta: {
    title: 'AI and software for education · Rokkun',
    description: 'AI and software for schools and universities. Everyday problems explained: what happens today and what we can build for you.',
  },
  name: 'Education',
  hero: {
    line1: 'More time to teach.',
    line2: 'Less time on admin.',
    lead: 'We build AI and software for schools and universities that cut the marking, emails and chasing.',
  },
  problem: {
    heading: 'Your staff came to teach, but admin takes up their time.',
    cards: [
      {
        title: 'Teachers',
        text: 'They plan, mark, fill in forms and write to parents after the last lesson.',
        help: 'AI drafts lesson plans, feedback and reports. The teacher changes and approves them.',
      },
      {
        title: 'Admissions teams',
        text: 'They answer the same questions by email, phone and chat, and can’t reach everyone.',
        help: 'AI answers common questions at any hour and passes the rest to your team.',
      },
      {
        title: 'Tutors',
        text: 'They look through registers and spreadsheets to find the students who need help.',
        help: 'AI brings the signs together and lists who to talk to first, with the reason.',
      },
      {
        title: 'Student services',
        text: 'They guide new students through forms, fees and deadlines before term starts.',
        help: 'AI reminds each student of the next step and tells you who has gone quiet.',
      },
    ],
  },
  useCases: {
    heading: 'Where AI can change the way that your education teams work.',
    groups: [
      {
        name: 'Admissions',
        text: 'From the first question to the first day',
        items: [
          {
            name: 'Student enquiries',
            headline: 'Answer every enquiry while the family is still interested',
            today: 'A parent or student asks about a course, fees or a visit. The message lands in a shared inbox, by phone or on WhatsApp, and waits its turn. By the time someone replies, the family may have chosen another school.',
            build: 'an AI agent that replies to every enquiry, at any hour.',
            steps: [
              'Answers questions on courses, fees, dates and entry rules, using only information you have approved',
              'Books a campus visit or a call',
              'Passes personal or unusual questions to a member of staff, with the whole conversation',
            ],
            sample: {
              kind: 'chat',
              title: 'Website chat, 21:40',
              messages: ['Hi, how can I help?', 'Can my daughter join year 9 in January?', 'Year 9 has places. Would you like to visit on Tuesday at 10:00?'],
            },
            fact: {
              label: 'Why it matters',
              text: 'In a 2025 test, 44% of 1,000 enquiries sent to university programmes never got a reply ([UPCEA](https://upcea.edu/secret-shopper-2025/)).',
            },
          },
          {
            name: 'Application papers',
            headline: 'Read applications without retyping every certificate',
            today: 'Applicants send transcripts, ID and certificates as photos and scans, from many countries and in many formats. Staff open each file, type the grades into your system and write back when a page is missing.',
            build: 'AI that reads every document and checks it against your entry rules.',
            steps: [
              'Reads each document and fills in names, subjects and grades',
              'Compares them with your entry rules and lists what is missing',
              'Messages the applicant about missing pages. An admissions officer makes the decision',
            ],
            sample: {
              kind: 'rows',
              title: 'Application, BSc Nursing',
              rows: [
                { label: 'Transcript', value: 'Grades filled in', state: 'ok' },
                { label: 'English test', value: 'Expired in May', state: 'check' },
                { label: 'Decision', value: 'Waiting for your officer' },
              ],
            },
          },
          {
            name: 'From offer to first day',
            headline: 'Keep the students who have already said yes',
            today: 'After the offer, a new student still has forms, fees, housing and sometimes a visa to sort out. Some get stuck on one step, don’t know who to ask, and never arrive.',
            build: 'an AI agent that walks each student to their first day.',
            steps: [
              'Knows which steps each student has finished and which are still open',
              'Sends a reminder for the next step and answers questions by text or WhatsApp',
              'Tells your team who has gone quiet, so a person can call',
            ],
            sample: {
              kind: 'chat',
              title: 'Text message, July',
              messages: [
                'Hi Maya, your housing form is due on Friday. Need help?',
                'I can’t find the deposit page',
                'Here is the link. It takes about 5 minutes.',
              ],
            },
            fact: {
              label: 'A published result',
              text: 'At Georgia State University, students who got help from a text assistant were 3.3 percentage points more likely to start in the autumn ([Brookings](https://www.brookings.edu/articles/freezing-summer-melt-in-its-tracks-increasing-college-enrollment-with-ai/)).',
            },
          },
        ],
      },
      {
        name: 'Teaching',
        text: 'Lessons, marking, practice and exams',
        items: [
          {
            name: 'Lesson planning',
            headline: 'Start each lesson plan from a good draft',
            today: 'A teacher plans several lessons a day, often in the evening. They search for materials, then rewrite them for students who need more help and for those who are ahead.',
            build: 'AI that drafts lessons from your own curriculum and materials.',
            steps: [
              'Drafts a lesson plan from your curriculum and the materials you already own',
              'Makes an easier and a harder version of each task',
              'Leaves the teacher to change, approve and share it',
            ],
            sample: {
              kind: 'rows',
              title: 'Year 8 science, lesson 4',
              rows: [
                { label: 'Plan', value: 'Draft ready', state: 'ok' },
                { label: 'Worksheet', value: '3 levels' },
                { label: 'Teacher', value: 'To check and approve', state: 'check' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'In a trial at 68 schools in England, science teachers who used ChatGPT with a guide spent 31% less time on planning ([Education Endowment Foundation](https://educationendowmentfoundation.org.uk/news/teachers-using-chatgpt-alongside-a-guide-to-support-them-to-use-it-effectively-can-cut-lesson-planning-time-by-over-30-per-cent)).',
            },
          },
          {
            name: 'Marking and feedback',
            headline: 'Give students feedback while the work is still fresh',
            today: 'One set of essays can take a teacher a whole weekend. Students get their marks weeks later, when the class has moved on, and two markers may score the same answer differently.',
            build: 'AI that reads each answer and prepares the first round of marking.',
            steps: [
              'Reads each answer against your own rubric or marking guide',
              'Suggests a mark and written feedback, and points to the lines behind it',
              'Flags unusual answers. The teacher sets the final mark',
            ],
            sample: {
              kind: 'rows',
              title: 'Essay 14 of 32',
              rows: [
                { label: 'Argument', value: 'Suggested 7 of 10' },
                { label: 'Evidence', value: 'Two sources missing', state: 'check' },
                { label: 'Final mark', value: 'Teacher to decide' },
              ],
            },
          },
          {
            name: 'Practice and revision',
            headline: 'Give every student a patient study partner',
            today: 'A student gets stuck on homework at nine in the evening and nobody is there to ask. They copy an answer or give up, and the teacher finds out at the test.',
            build: 'an AI tutor that teaches from your own course materials.',
            steps: [
              'Gives hints and asks questions, instead of handing over the answer',
              'Chooses the next exercise based on what the student got wrong',
              'Shows the teacher which topics the class finds hard',
            ],
            sample: {
              kind: 'chat',
              title: 'Maths, 20:50',
              messages: ['What do we do first with 3x + 5 = 20?', 'Divide by 3?', 'Close. Which number can we take away from both sides first?'],
            },
          },
          {
            name: 'Speaking practice',
            headline: 'Let every student speak in every lesson',
            today: 'In a class of thirty, each student speaks for a minute or two. Shy students say nothing. Trainee nurses, teachers and managers have the same problem: they rarely practise a difficult conversation before a real one.',
            build: 'an AI voice partner that students can talk to.',
            steps: [
              'Holds a spoken conversation at the student’s level, or plays a patient, a parent or a customer',
              'Gives feedback afterwards on words, pronunciation and what was left out',
              'Sends the teacher a short summary for each student',
            ],
            sample: {
              kind: 'chat',
              title: 'Speaking practice, French',
              messages: ['Bonjour ! Qu’est-ce que vous désirez ?', 'Je voudrais un café et deux croissants', 'Très bien ! Now ask me how much it costs.'],
            },
          },
          {
            name: 'Exam papers and question banks',
            headline: 'Build a balanced exam paper in less time',
            today: 'Setting a paper means searching old exams, checking that every topic is covered and making sure no question was used last year. Several drafts go back and forth by email.',
            build: 'AI that drafts questions and puts together a balanced paper.',
            steps: [
              'Sorts your past questions by topic, difficulty and when they were last used',
              'Suggests a paper that covers the syllabus, and drafts new questions to fill gaps',
              'Sends it to your examiners to edit and approve, with a record of every change',
            ],
            sample: {
              kind: 'bars',
              title: 'Paper 2, marks by topic',
              values: [['Algebra', 24], ['Graphs', 18], ['Ratio', 14], ['Shapes', 9]],
              alt: 'Marks by topic, highest for algebra at 24',
              rows: [{ label: 'Shapes', value: 'Too few marks', state: 'check' }],
            },
          },
        ],
      },
      {
        name: 'Student support',
        text: 'Support, attendance and messages',
        items: [
          {
            name: 'Students at risk',
            headline: 'Notice a struggling student in week three, not at the exam',
            today: 'A student skips two classes, hands in one task late and stops opening the course page. Three different people each see one sign, and nobody sees all of them together.',
            build: 'AI that spots a change in a student early, and says why.',
            steps: [
              'Brings together attendance, grades, late work and course activity',
              'Picks out students whose pattern has changed, and gives the reason',
              'Suggests who should talk to them, and records what was agreed',
            ],
            sample: {
              kind: 'trend',
              title: 'Sam, year 10: signs of falling behind',
              line: 'M0 122C70 120 120 118 170 110S260 86 300 66 360 48 400 42',
              dot: [246, 94],
              row: { label: 'Missed classes and late work', value: 'Tutor alerted', state: 'check' },
            },
            fact: {
              label: 'A published result',
              text: 'After Georgia State University began using early alerts and adviser meetings, students finished about half a semester sooner on average ([NPR](https://www.npr.org/sections/ed/2016/10/30/499200614/how-one-university-used-big-data-to-boost-graduation-rates)).',
            },
          },
          {
            name: 'Attendance',
            headline: 'Follow up every absence the same morning',
            today: 'The register shows who is missing. The office then calls parents one by one, leaves voicemails and types up the reasons. A child who misses one day every week can go unnoticed for a whole term.',
            build: 'an AI agent that contacts parents and finds the patterns behind absences.',
            steps: [
              'Messages parents as soon as the register closes, in their own language',
              'Records the reason, and alerts staff at once if a child is unaccounted for',
              'Spots patterns, such as every Monday, and lists families who need a call',
            ],
            sample: {
              kind: 'rows',
              title: 'Register, 09:15',
              rows: [
                { label: 'Absent today', value: '18 students' },
                { label: 'Parents replied', value: '15', state: 'ok' },
                { label: 'No answer yet', value: '3, office to call', state: 'check' },
              ],
            },
            fact: {
              label: 'A published result',
              text: 'In a study of 108 US primary schools, text messages to parents lowered long-term absence by 2 to 7 percentage points ([US Institute of Education Sciences](https://ies.ed.gov/use-work/evaluations/impact-evaluation-parent-messaging-strategies-student-attendance)).',
            },
          },
          {
            name: 'Everyday questions',
            headline: 'Answer the same questions without the queue',
            today: 'How do I change a module? When is the fee due? Where do I get a letter for my visa? The answers are spread over web pages and PDFs, so students email or queue, and staff type the same reply all day.',
            build: 'an AI agent that answers students and completes simple requests.',
            steps: [
              'Finds the answer in your own rules and shows where it comes from',
              'Handles simple requests, such as an enrolment letter, from start to finish',
              'Hands worries about health, money or safety to a person straight away',
            ],
            sample: {
              kind: 'chat',
              title: 'Student app',
              messages: ['What do you need today?', 'A letter to show I’m enrolled', 'Done. It’s in your documents. Do you need it stamped?'],
            },
          },
          {
            name: 'Messages to parents',
            headline: 'Keep parents informed without another hour of emails',
            today: 'Teachers write reports, trip letters and replies to parents after school. Some parents don’t read the school’s language, and important news gets lost among many messages.',
            build: 'AI that drafts and translates messages from the teacher’s own notes.',
            steps: [
              'Drafts reports and replies from the notes and marks a teacher has already entered',
              'Translates each message into the parent’s language',
              'Sends it once the teacher has read and approved it',
            ],
            sample: {
              kind: 'rows',
              title: 'Term report, Aisha',
              rows: [
                { label: 'Draft', value: 'From marks and notes', state: 'ok' },
                { label: 'Language', value: 'English and Arabic' },
                { label: 'Send', value: 'Teacher to approve', state: 'check' },
              ],
            },
          },
          {
            name: 'Courses and careers',
            headline: 'Show each student where a course can lead',
            today: 'A student picks subjects from a list and hopes for the best. The careers adviser has 600 students and twenty minutes for each. Many find out too late that a course was missing.',
            build: 'an AI guide that connects your courses with the jobs students want.',
            steps: [
              'Asks what the student likes, and looks at results so far',
              'Shows two or three paths, with the courses and skills each one needs',
              'Books time with the adviser, who gets a short summary first',
            ],
            sample: {
              kind: 'chat',
              title: 'Course guide',
              messages: ['I like biology, but I also want to work with computers.', 'Bioinformatics brings both together. You would need statistics next term.', 'Can I talk to someone?', 'Yes. Ms Rao has time on Tuesday at 14:00.'],
            },
          },
        ],
      },
      {
        name: 'Daily operations',
        text: 'Timetables, cover, rooms and purchases',
        items: [
          {
            name: 'Timetables',
            headline: 'Build a timetable that works for rooms, staff and students',
            today: 'One person spends weeks fitting teachers, rooms and groups together. Then someone leaves or a room closes, and a single change breaks ten other lessons.',
            build: 'AI that works through millions of combinations to find a timetable that fits.',
            steps: [
              'Takes your rules: rooms, class sizes, part-time staff and subjects that must not clash',
              'Finds timetables that fit all of them, and shows where two rules conflict',
              'Works out the smallest change when something moves. Your team approves it',
            ],
            sample: {
              kind: 'rows',
              title: 'Autumn timetable, draft 3',
              rows: [
                { label: 'Lessons placed', value: '412 of 412', state: 'ok' },
                { label: 'Clashes', value: 'None', state: 'ok' },
                { label: 'Part-time staff', value: '1 day to agree', state: 'check' },
              ],
            },
          },
          {
            name: 'Covering absences',
            headline: 'Arrange cover before the first bell',
            today: 'Two teachers call in sick at seven in the morning. Someone checks who is free, asks them one by one, finds the lesson plans and updates the board while students are already arriving.',
            build: 'an AI agent that has a cover plan ready before the first bell.',
            steps: [
              'Finds who is free, who teaches the subject and who has covered most this month',
              'Suggests a fair plan for the cover manager to approve',
              'Tells each teacher and sends them the lesson and class notes',
            ],
            sample: {
              kind: 'rows',
              title: 'Cover, Tuesday',
              rows: [
                { label: 'Period 1, maths', value: 'Mr Lee', state: 'ok' },
                { label: 'Period 2, maths', value: 'Ms Ortiz', state: 'ok' },
                { label: 'Period 4, art', value: 'Nobody free', state: 'check' },
              ],
            },
          },
          {
            name: 'Rooms and repairs',
            headline: 'Fix the projector before the lecture starts',
            today: 'A projector fails or a tap leaks. Someone mentions it in a corridor or sends an email that sits unread, and the next class walks into the same problem.',
            build: 'AI that understands a photo or message and sends the job to the right team.',
            steps: [
              'Takes a photo or a message from staff or students',
              'Works out the room, the problem and how urgent it is, and sends it to the right team',
              'Shows every open repair, and points out rooms and equipment that keep failing',
            ],
            sample: {
              kind: 'grid',
              title: '40 teaching rooms, now',
              count: 40,
              marked: [6, 23],
              alt: 'Forty rooms, two with a problem',
              rows: [
                { label: 'Room 2.07', value: 'Projector fails, third time', state: 'check' },
                { label: 'Room 3.04', value: 'Leaking tap', state: 'check' },
              ],
            },
          },
          {
            name: 'Invoices, purchases',
            headline: 'Pay the right invoice without typing it in',
            today: 'Invoices for books, meals, repairs and trips arrive by email and on paper. Someone types each one in, looks for the order it belongs to and asks a department to confirm. A wrong price or a double payment is easy to miss.',
            build: 'AI that reads every invoice and compares it with what you ordered.',
            steps: [
              'Reads the invoice, in any layout, and fills in your finance system',
              'Compares it with the order, the agreed price and earlier payments',
              'Lists what doesn’t match and asks the right person. Finance approves every payment',
            ],
            sample: {
              kind: 'rows',
              title: 'Invoices, this week',
              rows: [
                { label: 'Read and matched', value: '46 of 49', state: 'ok' },
                { label: 'Science supplies', value: 'Price is 8% higher', state: 'check' },
                { label: 'Bus company', value: 'Sent twice', state: 'check' },
              ],
            },
          },
        ],
      },
      {
        name: 'Planning and data',
        text: 'Forecasts, inspections and quick answers',
        items: [
          {
            name: 'Planning next year',
            headline: 'Know how many students to expect before you hire',
            today: 'Class sizes, teachers and rooms are planned from last year’s numbers and a guess. If more or fewer students arrive, you hire in a hurry or run half-empty classes.',
            build: 'AI that predicts student numbers for the year ahead.',
            steps: [
              'Learns from past years, applications, offers and how many students stay',
              'Predicts numbers for each year group or course, with a high and a low case',
              'Shows what that means for teachers, rooms and income. Your leaders decide',
            ],
            sample: {
              kind: 'bars',
              title: 'New students expected, by course',
              values: [['Law', 118], ['Nursing', 164], ['Design', 72], ['History', 54]],
              alt: 'Expected new students by course, highest for nursing at 164',
              rows: [{ label: 'Nursing', value: 'One more group needed', state: 'check' }],
            },
          },
          {
            name: 'Accreditation and inspection',
            headline: 'Be ready for an inspection without a month of searching',
            today: 'Before a review, staff collect course outlines, results, policies and training records from shared drives and inboxes. Gaps show up in the last week, when there is little time to fix them.',
            build: 'AI that reads your documents all year and matches them to each standard.',
            steps: [
              'Links each standard to the documents and data that prove it',
              'Shows early where evidence is missing or out of date',
              'Drafts the report with a source beside each statement, for your team to edit and approve',
            ],
            sample: {
              kind: 'rows',
              title: 'Review in March',
              rows: [
                { label: 'Teaching quality', value: '12 of 12 found', state: 'ok' },
                { label: 'Staff training', value: '4 records missing', state: 'check' },
                { label: 'Report', value: 'Draft, not approved' },
              ],
            },
          },
          {
            name: 'Answers from data',
            headline: 'Ask why attendance fell, and get the answer in a minute',
            today: 'Attendance sits in one system, grades in another and fees in a third. Someone joins them in a spreadsheet before each board meeting. The report shows that attendance fell, but not why, and finding out takes another week.',
            build: 'an AI analyst that any leader can ask, in plain words.',
            steps: [
              'Answers from your attendance, grades, enquiries and fees data, and shows where each number comes from',
              'Looks for the reason when a number moves, by year, course or campus',
              'Writes the weekly summary by itself. Your leaders decide what to do',
            ],
            sample: {
              kind: 'chat',
              title: 'Question from a principal',
              messages: ['What would you like to know?', 'Why did attendance fall in October?', 'Mostly year 9 on Mondays. 14 students account for half of it.'],
            },
          },
          {
            name: 'Data that AI can use',
            headline: 'Get your data ready, so the AI gives right answers',
            today: 'A student can be “Li Wei” in admissions, “Wei Li” in the library and a number in the fees system, and old files are scans. AI built on this data gives wrong answers, however good the model is.',
            build: 'a central data platform, with AI doing the matching and the reading.',
            steps: [
              'Matches records that belong to the same student, and sends doubtful matches to a person',
              'Turns scanned files and notes into data that can be searched and counted',
              'Checks for errors, and lets each person and each AI tool see only what they are allowed to',
            ],
            sample: {
              kind: 'rows',
              title: 'Three records, one student',
              rows: [
                { label: 'Admissions', value: 'Li Wei' },
                { label: 'Library', value: 'Wei Li' },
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
        key: 'lms',
        name: 'Learning platform (LMS)',
        short: 'Courses, homework and marks',
        outcome: 'Lessons, homework and marks are spread over email, chat and paper. Here students see what is next, and teachers who has done it.',
        builds: [
          'Courses with lessons, videos and quizzes',
          'Homework handed in, marked and returned',
          'A gradebook that follows your grading rules',
          'Views for students, teachers and heads',
        ],
        ai: 'Drafts quizzes from the teacher’s own material and points out who is stuck.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            w: 240,
            t: 'Year 9 maths',
            s: 'This week',
            r: [['Lesson watched', '26 of 28', 0.93], ['Homework in', '21 of 28', 0.75], ['Quiz passed', '17 of 28', 0.6, 1]],
            f: ['4 stuck on fractions', 'See who', 'wn'],
          },
        },
      },
      {
        key: 'exam',
        name: 'Online exams',
        short: 'Tests without the paper',
        outcome: 'Printing, collecting and scanning papers takes days. Students take the test on a computer, and marking can start the same day.',
        builds: [
          'A question bank by topic and difficulty',
          'Timed tests, with extra time where needed',
          'Answers saved while students type',
          'Marking, second marking and results',
        ],
        ai: 'Prepares a first mark for written answers. The teacher decides.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Biology test', s: '32 left', r: [['', 'Question', '8 of 20', ''], ['', 'Answers', 'Saved', 'ok'], ['', 'Extra time', 'Added', 'ok']] },
        },
      },
      {
        key: 'live',
        name: 'Live online classes',
        short: 'Join from anywhere',
        outcome: 'Students who are ill, travelling or working miss the lesson. They can join live or catch up later, in your own platform.',
        builds: [
          'Live classes with chat, polls and small groups',
          'Attendance taken when students join',
          'Recordings filed under the right course',
          'Designed for phones and weak connections',
        ],
        ai: 'Writes a short summary of each lesson for students who missed it.',
        tools: 'React · WebRTC · Node.js',
        sample: { draw: 'video', data: { t: 'Physics, lesson 12', r: [['', 'Joined', '24 of 27', ''], ['', 'Summary', 'Ready', 'ok']] } },
      },
      {
        key: 'sis',
        name: 'Student records (SIS)',
        short: 'Application to graduation',
        outcome: 'Every office keeps its own version of a student’s details. One record follows each student from application to graduation.',
        builds: [
          'Details, courses, grades and attendance',
          'Transcripts, certificates and letters',
          'Access by role, with a log of every change',
          'Old records cleaned and moved across',
        ],
        ai: 'Finds duplicates and missing details, for your office to confirm.',
        tools: 'React · Java · PostgreSQL',
        sample: {
          draw: 'list',
          data: {
            w: 240,
            t: 'Maya Lopes',
            s: 'Year 2',
            r: [['doc', 'Transcript', 'Up to date', 'ok'], ['act', 'Attendance', '94%', ''], ['users', 'Emergency contact', 'Missing', 'wn']],
            n: '2 records may be the same person',
          },
        },
      },
      {
        key: 'admit',
        name: 'Admissions portal',
        short: 'Applications in one place',
        outcome: 'Applicants email documents, can’t see what happens next, and call. A portal shows them and your team where each file stands.',
        builds: [
          'Forms that change with the course or year group',
          'Documents, fees and interview booking',
          'A status the family can see at any time',
          'Review screens and offer letters',
        ],
        ai: 'Checks that each file is complete and readable before an officer opens it.',
        tools: 'React · Python · PostgreSQL',
        sample: {
          draw: 'list',
          data: { t: 'Application', s: 'Nursing', r: [['', 'Transcript', 'Received', 'ok'], ['', 'ID', 'Blurred', 'wn'], ['', 'Interview', '12 May', '']] },
        },
      },
      {
        key: 'fees',
        name: 'Fees and payments',
        short: 'Who has paid, who hasn’t',
        outcome: 'Finding out who has paid means comparing bank statements with a list. Here each payment is matched to the right student.',
        builds: [
          'Invoices by term, course or bus route',
          'Online payment, instalments and receipts',
          'Discounts and scholarships',
          'Polite reminders, and a list for finance',
        ],
        ai: 'Spots families who may need a payment plan, so that you can offer one early.',
        tools: 'React · Node.js · PostgreSQL',
        sample: {
          draw: 'prog',
          data: {
            t: 'Term 2 fees',
            s: '612 families',
            r: [['Paid', '540', 0.88], ['Instalments', '51', 0.3], ['Late', '21', 0.12, 1]],
            f: ['Payment plan', 'Offer to 6', 'ok'],
          },
        },
      },
      {
        key: 'app',
        name: 'Student and parent app',
        short: 'The school day on a phone',
        outcome: 'Parents call to ask about homework, fees or the bus. An app gives them the answer and gives your office its morning back.',
        builds: [
          'Timetable, homework, marks and attendance',
          'Messages in the family’s own language',
          'Fees, permission slips and trip payments',
          'Where the bus is, and when it will arrive',
        ],
        ai: 'Answers everyday questions from information you have approved.',
        tools: 'Flutter · Node.js · PostgreSQL',
        sample: {
          draw: 'app',
          data: {
            s: 'Good morning',
            t: 'Today for Adam',
            r: [['doc', 'Maths homework', 'Due', 'wn'], ['users', 'Bus 4', '07:42', ''], ['card', 'Museum trip', 'Paid', 'ok']],
            b: 'Ask the school',
          },
        },
      },
      {
        key: 'link',
        name: 'Connected systems',
        short: 'Type it once, use it everywhere',
        outcome: 'Staff type the same student details into two or three systems. We link them, so a detail is entered once.',
        builds: [
          'Links between records, learning and finance',
          'One login for staff and students',
          'Checks that stop a wrong or half-finished record',
          'Alerts to IT when a link stops working',
        ],
        ai: 'Flags records that don’t match, for your staff to confirm.',
        tools: 'Python · Kafka · REST APIs',
        sample: {
          draw: 'wire',
          data: {
            src: [['Lessons', 'win'], ['Library', 'doc'], ['Finance', 'card'], ['Cards', 'lock']],
            t: 'Student record',
            r: [['Course', 'Added', 'ok'], ['Fees', 'Paid', 'ok'], ['Name', 'Check', 'wn']],
          },
        },
      },
    ],
  },
  control: {
    intro: 'A mark or an admission can change a young person’s whole future. So a member of your own staff makes every decision that affects a student, and AI only prepares the work.',
    rows: [
      { work: 'Marks and grades', ai: 'Suggests a mark and shows why', team: 'The teacher sets the final mark' },
      { work: 'Admissions', ai: 'Checks that documents are complete', team: 'Your admissions team decides on places' },
      {
        work: 'Students who may need help',
        ai: 'Points out a change in attendance or grades',
        team: 'A tutor talks to the student and agrees a plan',
      },
      { work: 'Reports to parents', ai: 'Writes and translates the first draft', team: 'The teacher corrects and approves it' },
      {
        work: 'Reminders and bookings',
        ai: 'Sends them, and books visits or meetings',
        team: 'No approval needed. Your staff can step in',
      },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    intro: 'Keep the systems that already work well for you. We connect the AI to them, so your staff see the results on the screens they already know and have nothing new to learn.',
    items: [
      { name: 'Student records (SIS)', text: 'Reads names, classes, history' },
      { name: 'Learning platform (LMS)', text: 'Reads courses, tasks and submitted work' },
      { name: 'Admissions', text: 'Reads applications and files' },
      { name: 'Timetable and rooms', text: 'Reads lessons, rooms and hours' },
      { name: 'Fees and finance', text: 'Reads what is due and what has been paid' },
      { name: 'Messages', text: 'Sends reminders and answers questions in your app, on WhatsApp, by SMS or by email' },
    ],
  },
  data: {
    heading: 'How we protect student data where you work',
    intro: 'If student data can’t leave your organisation, the AI can run in your own cloud account or on your own servers.',
    laws: [
      { region: 'United States', law: 'FERPA', text: 'We use student records only for the work you give us, and log every time one is opened.' },
      { region: 'UK and Europe', law: 'GDPR', text: 'We sign a data processing agreement and use only the student details each task needs.' },
      {
        region: 'United Arab Emirates',
        law: 'Personal Data Protection Law',
        text: 'We record the consent the law asks for, and limit who can see each record.',
      },
      { region: 'India', law: 'DPDP Act', text: 'For students under 18, we build in a parent’s verified consent wherever the law asks for it.' },
    ],
  },
  start: {
    intro: 'You see the result in one year group or one faculty before you pay for more. Then we take it to everyone else.',
    note: 'We agree the number to beat before we start. If it isn’t moving, you find out early, before you have paid for a full rollout.',
    options: [
      { name: 'School', example: 'Example: attendance follow-up in one year group' },
      { name: 'University', example: 'Example: student enquiries for one faculty' },
    ],
    steps: [
      {
        title: 'Measure',
        text: [
          'We sit with the school office for a few days and record how long each absence takes to follow up.',
          'We sit with the admissions team for a few days and record how long each enquiry waits for a reply.',
        ],
      },
      {
        title: 'Organise',
        text: [
          'We connect to your register and agree the messages with your year head.',
          'We collect the approved answers on courses, fees and dates, and connect your enquiry inbox.',
        ],
      },
      {
        title: 'Validate',
        text: [
          'AI prepares each message and the office sends it. We track the replies and the time saved.',
          'AI drafts each reply and your team sends it. We track the corrections and the waiting time.',
        ],
      },
      {
        title: 'Evolve',
        text: [
          'Once the results hold, simple messages go out on their own and we add the next year group.',
          'Once your team trusts the answers, AI replies to simple questions itself and we add the next faculty.',
        ],
      },
    ],
  },
  founders: {
    heading: 'Bring your learning product from an idea to real daily use.',
    intro: 'Build your product AI-first, or add AI to the product you already sell. Our engineers join you where you are today, and they stay with you as your product and team grow.',
    proof: 'Our team has worked on education projects, and Bay Area founders trust us, from bootstrapped builders to Series D.',
    needs: [
      {
        kind: 'idea',
        need: 'We have an idea, but no product.',
        answer: 'We start with the riskiest part, usually the AI, and try it with a small group of real learners. Then we build the first version you can put in front of users and investors.',
        link: { label: 'Build your first version', route: 'product-engineering' },
      },
      {
        kind: 'ai',
        need: 'Learners already ask free chatbots.',
        answer: 'We add what a chatbot doesn’t do to the product you already sell. It knows the course, remembers what each learner finds hard and makes them think before it gives the answer.',
        link: { label: 'Add AI to your product', route: 'ai-engineering' },
      },
      {
        kind: 'demo',
        need: 'Our AI works in the demo, but not with real learners.',
        answer: 'We train and test models on your own subject, level and language, build the data pipelines behind them, and check every release for wrong answers before it goes out.',
        link: { label: 'Improve your AI', route: 'ai-engineering' },
      },
      {
        kind: 'team',
        need: 'We need engineers who understand education.',
        answer: 'AI, product and data engineers join your team and work in your tools. The first standup is within five business days, and you can scale up or down as you grow.',
        link: { label: 'Add engineers', route: 'remote-teams' },
      },
      {
        kind: 'live',
        need: 'We signed a big customer. Now we have to go live.',
        answer: 'We act as your forward-deployed engineers at each school group, university or training company. We connect sign-in and course data, and answer their privacy questions, while your team keeps building.',
        link: { label: 'Set up each customer', route: 'forward-deployment-engineering' },
      },
    ],
  },
  why: {
    heading: 'A partner who starts by learning how your school runs.',
    points: [
      {
        title: 'We start with staff',
        text: 'We sit with the teachers and office staff who do the job today, so the system fits how your days really run.',
      },
      {
        title: 'We build the AI and the software',
        text: 'One company for the learning platform, the app, the data behind them and the AI inside them.',
      },
      {
        title: 'Students come first',
        text: 'Staff approval, access rules and a record of every AI suggestion are part of the first version. We are ISO 27001 certified.',
      },
      { title: 'It belongs to you', text: 'You own the code and the documentation, and your own team can run it and change it.' },
    ],
  },
  faq: {
    fit: [
      'One task costs your staff hours every week',
      'Someone can decide on budget and system access',
      'Or you are building a learning product',
    ],
    notFit: 'You want AI to grade or admit students without a person',
    questions: [
      {
        q: 'Our learning platform already has AI. Why build something?',
        a: 'If it does what you need, use it, and we’ll tell you so. Built-in tools usually help with common tasks inside that one platform. We help when the work crosses several systems, such as admissions, records and email, or when it has to follow your own course and marking rules.',
        link: { label: 'See the problems we can solve', hash: 'use-cases' },
      },
      {
        q: 'How do we stop students using it to cheat?',
        a: 'A study tool we build gives hints, asks the next question and refuses to write the finished answer. Teachers see the conversation, so they can tell help from copying. You decide which tasks allow it. No tool can stop a student from using another chatbot at home, so we also help you design tasks where that doesn’t work.',
      },
      {
        q: 'How do we know the AI is fair to every student?',
        a: 'We test it on your past work and compare results between groups, such as students writing in a second language. If one group gets lower marks for the same quality, we fix it before launch and keep checking. In the EU, AI that marks or admits students can count as high risk, with extra duties from December 2027.',
        link: {
          label: 'Read the EU update',
          href: 'https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo',
        },
      },
      {
        q: 'What if the AI suggests the wrong mark?',
        a: 'The teacher sees the suggested mark next to the lines it is based on, and changes it if it is wrong. Nothing reaches a student until the teacher approves it. We compare the AI’s marks with your teachers’ on past papers first, and tell you which kinds of task it handles badly.',
        link: { label: 'See what AI does and what people decide', hash: 'decides' },
      },
      {
        q: 'Where does student data go, and must parents agree?',
        a: 'The data can stay in your own cloud account or a named country, and the AI gets only what a task needs. AI services may not train on it. Whether parents must agree depends on the country, the student’s age and the task. We settle that with your data protection lead before we build, and help write the note to parents.',
        link: { label: 'See how we protect student data', hash: 'data' },
      },
      {
        q: 'Our student records system is old. Can you connect to it?',
        a: 'Usually. Newer systems offer a standard connection. For older ones we can work with scheduled exports or read the database. If neither is possible, software can use the screens the way your staff do. We check this first, so you know before you pay for the build.',
        link: { label: 'See what we connect to', hash: 'systems' },
      },
      {
        q: 'Our teachers are tired of new tools. Why use this one?',
        a: 'Because it removes a task and adds no new place to log in to. Drafts appear where teachers already mark or plan. We start with a few teachers who want to try it, change it with them, and let the others see the result before anyone is asked to switch.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'How will we know it works?',
        a: 'We agree one number before we start, such as hours spent marking per week or days to answer an applicant, and measure where it stands today. One year group or service tries it first. If the number doesn’t move, you find out early, before you pay for a full rollout.',
        link: { label: 'See how we would start', hash: 'start' },
      },
      {
        q: 'When in the school year should we start?',
        a: 'Start talking a term before you want to use it. Connecting and testing fit in quieter weeks, and the first classes can begin at the start of a term. We don’t switch anything new on during exams or the first days of term.',
      },
      {
        q: 'What does a first project cost, and how long does it take?',
        a: 'A pilot takes from a few weeks to a few months. Three things change the price: how many systems we connect, how tidy the data is and whether the AI touches marks or admissions. You pay a fixed fee for an agreed scope, or time and materials. We also estimate the monthly running cost before you decide.',
        link: { label: 'See usual AI project costs in India', route: 'guide-ai-implementation-cost-india' },
      },
      {
        q: 'What if we stop working with you?',
        a: 'You keep the code, the documentation and the test cases, and the system runs in your accounts. Your own team or another supplier can take it over, and we help with the handover.',
      },
      {
        q: 'We are an edtech startup. Do you build it, or join our team?',
        a: 'Either. We can take the first version from design to launch, or add engineers who work in your tools and report to you. The code and the IP are yours. When you sign larger customers, such as schools, universities or training companies, we can also set the product up at each one.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
      {
        q: 'What will a school ask before it buys our product?',
        a: 'Usually five things: sign-in with school accounts, class lists that update by themselves, a signed privacy agreement, screens that students with disabilities can use, and proof that it helps students learn. We build the first four into the product and make sure it records what you need for the fifth.',
        link: { label: 'See how we help founders', hash: 'founders' },
      },
    ],
  },
  closing: {
    heading: 'Tell us what takes your staff away from students.',
    text: 'Pick one task that takes too long, such as marking, enquiries or attendance. We’ll tell you whether AI can help and what we would build.',
  },
  overview: {
    who: 'Schools, universities and trainers',
    top: ['Marking and feedback', 'Student enquiries', 'Students at risk'],
    same: {
      calls: 'Student enquiries',
      docs: 'Application papers',
      early: 'Students at risk',
      plan: 'Planning next year',
      data: 'Answers from data',
    },
  },
};
