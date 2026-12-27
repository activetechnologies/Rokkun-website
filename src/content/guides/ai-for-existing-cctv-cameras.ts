/** Guide "AI for the CCTV cameras you already have". To check the figures again: IEC 62676-4:2025 as explained by Axis ("Pixel density based on IEC 62676-4:2025"), price pages of two video analytics suppliers in India (February and July 2026), the DPDP Rules (Gazette, November 2025), ICO "Monitoring workers", and Article 5 of the EU AI Act. The moulding press figures are those of the case study `case-press-monitoring`. */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'AI for the CCTV cameras you already have: uses, cost | Rokkun',
    description: 'AI for existing CCTV cameras in restaurants, factories, warehouses, shops and hospitals: what it can see, prices in India, privacy rules, and a camera check.',
  },
  need: 'AI for existing cameras',
  hero: {
    eyebrow: 'Guide',
    title: 'AI for the CCTV cameras you already have',
    lead: 'Most cameras only record, and someone looks at the video after something went wrong. AI can watch the same picture live and tell your team when a table, a truck or a patient has waited too long. This guide shows where that works, what your cameras must deliver and what it costs.',
    button: 'Ask about your cameras',
    facts: ['For owners, operations and IT heads', 'Checked on 27 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'uses', chapter: 'Uses by place', eyebrow: 'AI CCTV use cases', title: 'What AI can notice through ordinary cameras, place by place',
      lead: 'Every use below works the same way. You mark an area in the picture, the AI measures what happens in it, and the nearest person gets a message. Ask what waits in your business, and who should know.',
      head: ['Place', 'What the AI notices', 'Who gets the message'], strong: 0,
      rows: [
        { cells: ['Restaurant', 'Guests who sit without a server, tables that need clearing', 'The server for that area'] },
        { cells: ['Hospital or clinic', 'A waiting room that fills up, a queue at one desk', 'The front desk manager'] },
        { cells: ['Factory', 'A machine that needs cleaning, a missed assembly step', 'The operator at that station'] },
        { cells: ['Loading dock', 'A truck that stands idle, a pallet at the wrong door', 'The dock supervisor'] },
        { cells: ['Warehouse', 'A blocked aisle, a person too close to a forklift', 'The shift leader'] },
        { cells: ['Shop', 'A long checkout queue, an empty shelf', 'The store manager'] },
        { cells: ['Poultry or livestock farm', 'How many animals pass a gate, and where they crowd together', 'The farm manager'] },
        { cells: ['Office or apartment building', 'A blocked fire exit, a full loading bay', 'Security or the building manager'] },
      ],
    },
    {
      type: 'table', id: 'picture', chapter: 'Is the picture good enough?', eyebrow: 'Camera quality', title: 'How wide a view can be before the AI loses the detail it needs',
      lead: 'Divide the width of the picture in pixels by the width of the scene in metres. A full HD camera is 1,920 pixels wide. The levels come from the international standard for video surveillance.', leadSource: 1,
      head: ['Width of the scene', 'Pixels per metre in full HD', 'What can be seen'], strong: 1,
      rows: [
        { cells: ['48 metres', '40', 'The outline of something and the direction it moves in'] },
        { cells: ['24 metres', '80', 'Whether it is a person, a vehicle or an animal'] },
        { cells: ['7.7 metres', '250', 'What a person is doing, and the type of a vehicle'] },
        { cells: ['1.3 metres', '1,500', 'Who the person is, with high certainty'] },
      ],
      note: 'The standard describes what a person can see on a screen. We use it as a first estimate for AI and then test on your own video. Counting people or tables needs far less detail than recognising a face, so an ordinary camera is often enough.',
    },
    {
      type: 'table', id: 'limits', chapter: 'Easy and hard', eyebrow: 'What to expect', title: 'Which jobs are easy for camera AI, and which ones need more work',
      lead: 'This is our own view from building camera systems. Start with a job from the left column. A job on the right can still be worth it, but plan for a new camera, more light or more time.',
      head: ['Usually works with your cameras', 'Often needs more'], even: true,
      rows: [
        { cells: ['Counting people, vehicles or free places', 'Counting in a dense crowd seen from a low angle'] },
        { cells: ['Measuring how long someone or something waits', 'Following one person from camera to camera'] },
        { cells: ['Noticing that an area is empty, full or blocked', 'Finding small defects on a product, which needs a close camera and its own light'] },
        { cells: ['Seeing a helmet or a vest close to the camera', 'Seeing gloves or safety glasses from far away'] },
        { cells: ['Rooms with steady light', 'Glare, darkness, steam, or a dirty lens'] },
      ],
    },
    {
      type: 'stats', id: 'result', chapter: 'A result from our work', eyebrow: 'From our own projects', title: 'What camera AI changed at a components manufacturer',
      lead: 'We put cameras on moulding presses that spoiled parts when debris stayed on the cutter. The AI tells staff which press to clean. A person still stops the press, cleans it and restarts it.',
      items: [
        { value: '15% to 11%', text: 'defective parts, measured on the line before and within six months after. Other things may also have changed in that time.' },
        { value: '5 zones', text: 'are scored on each press, so staff know where the debris is.' },
        { value: '3 answers', text: 'are possible: clean, needs cleaning, or not checked. When the view is poor, the system says so.' },
      ],
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'AI CCTV cost', title: 'What it costs in India to add AI to the cameras you have today',
      lead: 'Ready-made software is the cheap way to count and to send common alerts. A system of your own makes sense when the job is special, or when the message has to reach your booking, order or ERP system.',
      unit: '₹ lakh', max: 80, ticks: [0, 20, 40, 60, 80],
      rows: [
        { name: 'A computer on your site', text: 'One box that analyses the video of 8 to 32 cameras, so it can stay in the building.', price: '₹50,000 to ₹2 lakh', time: 'Once', from: 0.5, to: 2, source: 2 },
        { name: 'Ready-made software, 16 cameras', text: 'Worked out from ₹500 to ₹2,000 per camera a month. Another price guide starts at ₹200.', price: '₹1 lakh to ₹4 lakh', time: 'Every year', from: 1, to: 4, source: 2 },
        { name: 'Your own system, small', text: 'One job in one place, tested on your video.', price: '₹8 lakh to ₹15 lakh', time: 'Once', from: 8, to: 15, source: 4 },
        { name: 'Your own system, large', text: 'Many places or jobs, connected to your other systems.', price: '₹35 lakh to ₹80 lakh', time: 'Once', from: 35, to: 80, source: 4 },
      ],
      notes: [
        { title: 'Old analogue cameras can stay', text: 'A recorder with a network connection, or a small converter, can pass their picture on. Check the picture first, because many old cameras deliver too few pixels.', source: 2 },
        { title: 'Ask what an alert costs you', text: 'A system that sends forty wrong alerts a day is switched off within a week. Ask each supplier how many alerts a shift you will get, and how many of them were right in a test.' },
      ],
    },
    {
      type: 'check', id: 'cameras', chapter: 'Check your cameras', eyebrow: 'Camera check', title: 'Are your cameras ready for AI? Tick the lines that are true today',
      lead: 'Choose one job and the camera that sees it best. Open its live picture on a computer, then go through the list. It takes about ten minutes, and you need no technical knowledge for most of it.',
      items: [
        { text: 'The camera sees the whole area we care about', help: 'With no pillar, plant or open door in front.', gap: 'Turn or move the camera, or choose another one that sees the area.' },
        { text: 'The scene is less than about 24 metres wide', help: 'For a full HD camera.', gap: 'Use a camera that is closer, or one with more pixels.' },
        { text: 'The picture is clear at the busiest and the darkest hour', help: 'Look at a recording of both.', gap: 'Clean the lens and improve the light before you pay for software.' },
        { text: 'The camera or recorder is on a network', help: 'You can open its picture on a computer.', gap: 'Ask your camera installer for a network connection to the recorder.' },
        { text: 'It can share its picture with other software', help: 'Look for RTSP or ONVIF in its manual.', gap: 'Ask the maker if RTSP or ONVIF can be turned on. A converter may help.' },
        { text: 'We know what should happen after an alert', help: 'Who gets it, and what they do.', gap: 'Name one person per shift and the action you expect.' },
        { text: 'We can count the problem today', help: 'Such as minutes waited or tables turned.', gap: 'Count it by hand for a week, so that you can see later if it improved.' },
        { text: 'Staff and visitors know about the cameras', help: 'And what the AI will do.', gap: 'Tell your staff first, then update the sign at the door.' },
      ],
      levels: [
        { upTo: 2, title: 'Start with the cameras', text: 'Fix the view, the light and the network first. That also makes your normal recordings more useful.' },
        { upTo: 5, title: 'Close a few gaps', text: 'The idea can work. The list below shows what to repair before a test.' },
        { upTo: 7, title: 'Ready for a test', text: 'Try it on one camera for a few weeks, next to the way you work now.' },
        { upTo: 8, title: 'Start with this camera', text: 'Agree the number that should change and an end date, and begin.' },
      ],
      ...checkWords, sentence: 'From the camera check: {n} of {total}. Not true yet: {gaps}.',
    },
    {
      type: 'ask', id: 'privacy', chapter: 'Privacy', eyebrow: 'Privacy and staff', title: 'How to use camera AI in a way that your staff can accept',
      lead: 'Measure tables, queues and machines, and leave names out. That is easier to explain to your team, and it means less personal data to protect. This is general information, so ask your lawyer about your own case.',
      items: [
        { q: 'Tell people before you start', why: 'In India, the duty to give notice under the data protection act applies from 13 May 2027. In the UK, the regulator already expects you to tell workers what you monitor and why.' },
        { q: 'Write down why you need it', why: 'The UK regulator asks for a data protection impact assessment before you monitor workers by video. It is a good habit everywhere.' },
        { q: 'Leave emotions alone', why: 'The EU has banned AI that reads the emotions of people at work since 2 February 2025, except for medical or safety reasons.' },
        { q: 'Keep faces out of it', why: 'Blur them, or store only counts and times. Face recognition is a different project with stricter rules.' },
        { q: 'Turn the sound off', why: 'Recording what people say goes much further than a picture, and none of the uses here needs it.' },
        { q: 'Keep video on your site', why: 'A computer in the building can analyse it and send out only the alert. Delete what you no longer need.' },
      ],
    },
    {
      type: 'flow', id: 'plan', chapter: 'How to begin', eyebrow: 'A first test', title: 'From one camera to a decision in about eight weeks',
      lead: 'This is our own plan for one job and one place. Use a real week with all its odd moments, because a demo in an empty room tells you very little about a full one.',
      items: [
        { time: 'Week 1', name: 'Count', text: 'Choose the job and count the problem by hand.' },
        { time: 'Week 2', name: 'Look', text: 'Check the picture at the busiest and the darkest hour.' },
        { time: 'Weeks 3 to 5', name: 'Watch silently', text: 'The AI runs, and only the project team sees its alerts.' },
        { time: 'Weeks 6 to 7', name: 'Send alerts', text: 'One shift gets them and says which ones were useful.' },
        { time: 'Week 8', name: 'Decide', text: 'Compare with week 1. Stop, improve or add the next camera.' },
      ],
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'See what camera AI would look like in your own industry',
      lead: 'Each page shows what we would build, with a sample screen. The case study tells the moulding press story in full, from the first camera to the result.',
      items: [
        { name: 'Restaurants and hotels', text: 'Table service: see which table is waiting.', to: 'industry-hospitality#use-table-service' },
        { name: 'Hospitals and clinics', text: 'Waiting rooms: open another desk before the queue grows.', to: 'industry-healthcare#use-waiting-rooms' },
        { name: 'Buildings', text: 'Shared areas: clear a blocked fire exit in minutes.', to: 'industry-real-estate#use-shared-areas' },
        { name: 'Factories', text: 'Inspection, assembly steps, loading and safety.', to: 'industry-manufacturing#use-cases' },
        { name: 'Case study: camera AI on moulding presses', text: 'Defective parts fell from 15% to 11% within six months.', to: 'case-press-monitoring' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common camera questions',
    items: [
      { q: 'Can I add AI to my existing CCTV cameras?', a: 'Usually, if the cameras or their recorder are on a network and can share the picture through RTSP or ONVIF. Most IP cameras can. The AI then runs on a computer in your building or in the cloud, and the cameras stay as they are.' },
      { q: 'Do I need to buy AI cameras?', a: 'Only when no camera sees the area well, or when you open a new place anyway. AI cameras do simple jobs such as counting inside the camera. For a job that is special to your business, software that works with any camera is easier to change later.' },
      { q: 'How accurate is it?', a: 'It depends on your picture, so be careful with a figure from a brochure. Ask for a test on a week of your own video, and count two things: how many real events it missed, and how many alerts were wrong.' },
      { q: 'Can a camera count animals, parcels or products?', a: 'Yes. The most reliable way is to count what crosses a line, such as a gate or a conveyor belt. A camera that looks over a full shed or a heap counts only what it can see at that moment, so its number goes up and down.' },
      { q: 'Can my CCTV cameras find defects on products?', a: 'Seldom. A defect needs a camera close to the part, with its own light. Our guide to AI in manufacturing shows what quality inspection needs and costs.', link: { label: 'Read the guide to AI in manufacturing', to: 'guide-ai-in-manufacturing' } },
      { q: 'Does the video leave our building?', a: 'It does not have to. A computer on your site can analyse the video and send out only a short message, such as “table 7 has waited three minutes”.', link: { label: 'See private and sovereign AI', to: 'private-and-sovereign-ai' } },
      { q: 'Will our staff accept it?', a: 'They are more likely to if they hear about it first and it helps them during the shift. Send the alert to the person who can act, and do not use it to rank people. In our moulding press project the screen names a press, never a person.' },
      { q: 'Does it work at night or outdoors?', a: 'Yes, when the camera has infrared or there is enough light. Rain, fog, headlights and insects near the lens cause wrong alerts, so test for at least a few weeks and include bad weather.' },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the figures on cameras, prices and privacy come from', lead: 'Prices are list prices of suppliers, checked in December 2026. Your quote will depend on the job. The pixel levels describe what people can see on a screen.',
    items: [
      { by: 'International Electrotechnical Commission, 2025', what: 'IEC 62676-4:2025, video surveillance systems, levels of pixel density, as explained by a camera maker.' },
      { by: 'A video analytics supplier in India, February 2026', what: 'Prices per camera and per on-site computer, and what older cameras need.' },
      { by: 'A price guide in India, July 2026', what: 'Video analytics in the cloud, from ₹200 to over ₹2,000 per camera a month.' },
      { by: 'A software supplier in India', what: 'Prices for computer vision projects, 2026.' },
      { by: 'Government of India, November 2025', what: 'Digital Personal Data Protection Rules, 2025, and the dates on which the parts of the act start to apply.' },
      { by: 'Information Commissioner’s Office, UK', what: 'Guidance on data protection and monitoring workers.' },
      { by: 'European Union', what: 'AI Act, Article 5, prohibited practices, in force since 2 February 2025.' },
    ],
  },
  enquiry: {
    title: 'Ask about your cameras',
    text: 'Tell us what you would like to notice sooner, and which cameras you have. We will say whether they are good enough and what we would test first.',
    question: 'What should your cameras notice?',
    example: 'For example: we have 24 cameras in three restaurants and want to know when a table waits more than five minutes.',
  },
};
