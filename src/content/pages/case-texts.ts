/**
 * The written story of every project: how it began, what made it hard, what we engineered and why it was built that way (docs/CASE-STUDIES.md).
 * It stands under the banner of each story page. Written fresh from the project's record: no client, no product name, no country, and nothing the record does not show.
 * A project that has ended is told in the past tense.
 */
import type { ArtId } from './case-studies';

export interface CaseText {
  /** One plain sentence that says what the project was really about. */
  title: string;
  /** Who came to us, and what they needed. */
  open: string;
  /** Three passages: a heading and a few sentences. */
  parts: [string, string][];
  /** The one idea that the rest of the work follows from. */
  idea: string;
}

export const textLabels = { eyebrow: 'The project', idea: 'The idea behind it' };

export const texts: Record<ArtId, CaseText> = {
  press: {
    title: 'A small piece of debris was costing good parts.',
    open: 'A components manufacturer was rejecting 15 of every 100 parts it moulded. The hard part was seeing the cause in time.',
    parts: [
      ['Where the parts were lost', 'A moulding press leaves material on its cutters as it works. If nobody removes it, every part that follows can be spoiled. Staff cannot watch the inside of each press all day, so the debris was often found after the bad parts had been made.'],
      ['What the camera had to learn', 'We tuned a vision model on what debris looks like on a cutter. The model reads the cutter as five zones and scores each of them, so the answer is a place to clean and not only a warning. We also taught the system to judge its own view. When the picture is poor, it says that it has not checked the press.'],
      ['How it joined the shift', 'The cameras only watch. Nothing in the presses was changed, and the system cannot stop a machine. Staff see one screen with every press on it, and they decide when to stop, clean and restart. Within six months, 11 parts in every 100 were defective.'],
    ],
    idea: 'The camera shows staff which zone to clean, and they decide when to stop.',
  },
  dental: {
    title: 'Before the model, there had to be data.',
    open: 'A startup wanted people to check their teeth with a phone before they ever saw a dentist. It had a clear idea and no images to teach an AI with.',
    parts: [
      ['Why the data came first', 'No credible set of dental photos was for sale. We asked practising dentists to label 50,000 images to one shared guideline, then added 75,000 more where the model needed better examples. General labellers were the other option, but a clinic has to be able to trust the labels.'],
      ['How the model was built', 'We took an existing vision model and tuned it on the dentists’ labels. It looks for decay, gum disease, plaque and wear, and it gives a confidence score with each result. In our validation tests it passed 95% accuracy for the key conditions.'],
      ['From a model to a product', 'A model alone does not run a clinic. We built the patient’s side, from the photo to the video call, and the dentist’s side, with records, reports and follow-up. Patient data is handled to HIPAA rules. Dental and orthodontic practices use the platform today, and we still work on it.'],
    ],
    idea: 'It launched as a screening aid. The AI points, and the dentist decides.',
  },
  cloud: {
    title: 'AI does the cloud work. A person approves it.',
    open: 'Setting up cloud infrastructure means writing code, checking it and hoping that nothing else has changed. The goal was to let a team do all of that from a chat.',
    parts: [
      ['What made it hard', 'A cloud has thousands of kinds of resources, and each needs its own details. A general AI model guesses the missing ones, and a wrong guess can take a system down. The published documentation did not give us what the platform needed. So we researched and built our own engine, which knows more than 3,700 types of resource on three clouds.'],
      ['How the agents work', 'One supervising agent reads the request and hands it to a specialist: for infrastructure code, for each cloud, for servers, for advice. We tried several designs first. When agents passed messages to each other, context got lost, so today they share one state. The agent asks for what is missing, writes the code and shows the plan.'],
      ['What keeps it safe', 'Plans are checked again just before they run. Two people cannot change the same system at once, older versions can be restored, and the platform compares its records with the real cloud. More than 7,200 automated tests cover the backend. A security product in the same suite, now in beta, scans websites, code and cloud accounts.'],
    ],
    idea: 'The AI may write anything. It may build nothing until a person has read the plan.',
  },
  desk: {
    title: 'Too many tabs became one place to work.',
    open: 'A large recruitment firm used a separate tool for almost every task, and each had its own sign-in. It wanted one workspace, with AI that could take on the small jobs between the tools.',
    parts: [
      ['Where the time went', 'A recruiter’s morning was full of small steps: find the candidate, open the calendar, copy the details, write the email, attach the file. None of them is hard. Together they take the time that should go to people.'],
      ['One platform, and agents on top', 'We built the workspace on Deskmate, the platform that runs our own company. Candidate search, clients, documents, signatures, meetings, email, timesheets and HR share one sign-in and one design. On top of it work AI agents for staff, candidates and clients. They find answers in the firm’s own documents and act in the tools that staff already use.'],
      ['How we kept it under control', 'Nobody has access to an application until an admin gives it, and each agent stays within its own access. If a request is unclear, the agent asks. After it acts, there are 30 seconds to undo it, and every action is logged. A small, fast model handles everyday requests, and a larger one steps in when a task needs it.'],
    ],
    idea: 'We had lived with this platform ourselves before a client did.',
  },
  pay: {
    title: 'Sending an invoice is easy. Knowing it was paid is the work.',
    open: 'A payments startup saw the same problem in many companies: invoices left from one system, money arrived in another, and somebody matched the two by hand. It asked us to build one platform for both.',
    parts: [
      ['Why matching is hard', 'A bank line rarely looks like the invoice it pays. The name is short, the reference is missing, or one transfer covers three bills. People can solve this puzzle, but only one line at a time, and usually at the end of the month.'],
      ['A payment that knows its invoice', 'An invoice goes out with a payment link, and the customer pays by card, wallet or bank without an account. AI reads the documents, pairs each payment with its invoice and flags a payment that looks wrong. In the other direction, a company can pay a supplier by card while the supplier still receives a bank transfer.'],
      ['What finance teams need to trust it', 'Large payments climb to the right approver, and a stalled one moves on by itself. Every approval is recorded. The platform was built for PCI DSS Level 1, the strictest level for card data, and it works through licensed payment partners.'],
    ],
    idea: 'AI pairs each payment with its invoice, so nobody matches them by hand.',
  },
  rent: {
    title: 'A year of rent, without a drawer full of cheques.',
    open: 'In this market a tenant often hands over a few large cheques, each dated months ahead. A startup wanted rent to work like any other monthly payment.',
    parts: [
      ['Who had the problem', 'Tenants had to find large sums at once. Landlords kept paper cheques, watched the dates and called when one failed. Property companies did the same for whole buildings. Each contract was typed in by hand, in one of two languages.'],
      ['From a contract to a schedule', 'The platform reads the tenancy contract, in English or Arabic, and fills in the form. It checks the tenant’s identity, the owner’s title and the bank account. Then the tenant chooses how to split the rent, and each payment is taken on its day. Property companies use the same engine through payment links, QR codes, a branded checkout or an API.'],
      ['Why the engine matters most', 'Money must move once, and only once. The system rejects a duplicate payment, checks every amount on the server and compares its records with the payment providers. Several gateways sit behind one engine, so adding a new way to pay does not mean building the product again.'],
    ],
    idea: 'One payment engine runs the links, the QR codes, the checkout and the API.',
  },
  astro: {
    title: 'An old practice, with an AI that writes for one reader.',
    open: 'This is a product of our own, designed, built and run by our team. It starts from exact facts about one person, and answers what that person wants to know.',
    parts: [
      ['What people were missing', 'A newspaper horoscope gives the same text to everyone born in the same month. People who take astrology seriously have questions of their own, about a job, a partner or a move, and nowhere simple to ask them.'],
      ['Calculate first, then write', 'The app takes the date, time and place of birth and works out the chart by calculation. It adds the position of the planets today. Only then does the AI write, and it answers the question that was asked. Two systems of astrology, Vedic and KP, sit behind each reading.'],
      ['Running it as a business', 'The first reading comes after three steps, and readings stay in the account. There is a free start, there are paid plans, and a full refund can be asked for within 24 hours. The app says clearly that a reading is guidance and never professional advice. We host it, test it and support it ourselves.'],
    ],
    idea: 'The chart is calculated. Only the words are generated.',
  },
  email: {
    title: 'Two sides of one market, finally on one platform.',
    open: 'A media startup sells email advertising. It needed the companies that advertise, and the publishers that own the audiences, to work in the same place.',
    parts: [
      ['What was in the way', 'Campaigns, contact lists and invoices lived in different tools. Bad addresses raised the cost and hurt delivery. And an email that lands in the spam folder is an advert that nobody has seen, however good it is.'],
      ['Three portals on one engine', 'We built three portals on one engine. Advertisers set up a campaign in four steps. Publishers upload contacts and see what they have earned. The operator approves, invoices and watches it all. Under them is a data platform that cleans and updates more than 10 million contact records, with the controls that GDPR asks for.'],
      ['Where the AI helps', 'Each email can leave through several providers. Models learn which route is most likely to reach the inbox, and which audience opens what. Delivery improved by more than 12%. The platform now sends three million emails a day, and a campaign stops by itself when it reaches its credit limit.'],
    ],
    idea: 'The models learn which route is most likely to reach the inbox.',
  },
  clinical: {
    title: 'Three moments where a warning helps most.',
    open: 'A hospital group wanted to use AI in care, not only in the office. It asked us where AI could help patients most. We chose three moments where an earlier signal matters.',
    parts: [
      ['Three moments that matter', 'A patient has to guess which kind of doctor to see. A new medicine can conflict with an old one, and in a busy clinic that is easy to miss. A long-term illness can show in the lab results before the patient feels it.'],
      ['Three systems, one for each moment', 'The first system reads symptoms in plain words and suggests the right specialty. The second compares each new prescription with the patient’s allergies, reactions, conditions and other medicines. The third looks through results and visit history for early signs of risk, and gives the care team a list of people to call.'],
      ['How we kept it safe', 'None of them makes a diagnosis. Urgent symptoms go straight to urgent care, and a drug conflict appears with its level of severity, before the prescription is final. The systems are in a pilot now, where doctors can judge how useful each warning is.'],
    ],
    idea: 'The warning comes early, and the doctor still decides.',
  },
  property: {
    title: 'Most of property management is passing messages on.',
    open: 'A tenant reports a leak. The manager calls a plumber, calls the tenant back, waits for a quote, asks the owner and calls again. A startup asked us to give those calls to AI.',
    parts: [
      ['Why it does not scale', 'Every new building adds more messages, and the work grows with them. The facts are spread over spreadsheets, contracts and chats. So taking on more homes usually means hiring more people.'],
      ['Three agents share the work', 'Three agents share the work. One answers questions about the portfolio in plain words. One takes a repair on WhatsApp, judges how urgent it is, finds a vendor and agrees the visit. One collects a new tenant’s documents and checks them. To start, AI reads the files a company already has: Excel, CSV, PDF and photos.'],
      ['Where AI is not allowed', 'Rent, tax and balances are worked out by fixed rules, because a sum should never be guessed. A quote goes to a person before work begins. A change to a record needs a yes. Every step an agent takes is on record.'],
    ],
    idea: 'AI handles the messages, fixed rules do the sums and a person approves.',
  },
  supply: {
    title: 'Planners don’t lack data. They lack time to read it.',
    open: 'A startup is building an AI assistant for supply chain planners in the car industry. Our remote engineers work on it as part of the startup’s own team.',
    parts: [
      ['A day spent on emergencies', 'By the startup’s estimate, planners give 50 to 60% of their time to urgent problems. An order changes, a supplier is late, a part runs short. The signs are often there earlier, in data that nobody had time to read.'],
      ['What the team works on', 'The assistant follows orders, stock and suppliers, and explains what has changed. Models predict where a plan is likely to fail. Agents then gather the facts and draft the message to the supplier. Our AI and backend engineers work on the models, the agents and the links to the planning data.'],
      ['How far it may go alone', 'The assistant can work in two ways: beside the planner, or in the planner’s place on routine tasks. Each warning can be traced to the data behind it, so a planner can check it before acting. A message or an update waits for approval.'],
    ],
    idea: 'Each warning shows the data behind it, so a planner can check it first.',
  },
  coal: {
    title: 'A market built on phone calls, moved to a live auction.',
    open: 'Coal is sold in thousands of tonnes, often between people who already know each other. The company wanted an open market, where a good offer counts more than a good contact.',
    parts: [
      ['What the old way cost', 'A buyer saw only the sellers they knew. The price was whatever the caller said that day. Bids went back and forth by phone, so nobody saw the whole market.'],
      ['The whole path of a deal', 'We built the whole path of a deal. A seller lists the grade, the tonnes and the place, or a buyer posts what they need, and AI suggests who fits. In an auction, each bid shows at once and the lot closes on the minute. The contract is written, agreed and signed online, and payment follows on the platform.'],
      ['How strangers can trade', 'Trust had to come from the platform. Traders go through an identity check before they deal, and price trends are open to look at by the week, month, quarter and year. More than 500 verified traders use it, on the web and in two mobile apps. We still work on it.'],
    ],
    idea: 'Every trader sees the same bids, whoever they already know.',
  },
  deals: {
    title: 'The best way in is a colleague. But which one?',
    open: 'A startup builds AI for bankers and investors. It finds the deal, and the person inside the firm who can open the door. Our remote engineers worked in its team.',
    parts: [
      ['What a CRM does not tell you', 'Contact lists grow old. On the startup’s average, 30% of the entries are duplicates and 20% are out of date. And a list never shows that a colleague two desks away went to school with the buyer.'],
      ['What the product does', 'It follows news, filings and job moves, and compares each with what a team looks for. A map of relationships then shows who knows whom, from a shared employer, team or school. The banker gets a short brief, a drafted introduction and a reason to call today.'],
      ['Where our engineers worked', 'Our backend and frontend engineers worked on the services behind the map, the briefs and the contact records, and on the screens where bankers read them. A tester in the same team checked each release. The product also answers other AI tools, through an MCP server.'],
    ],
    idea: 'The brief says why to call today, and the map shows who can introduce you.',
  },
  coach: {
    title: 'A good coach works with what is in the room.',
    open: 'A sports startup wanted serious training for athletes who don’t have a serious gym. Our remote engineers work on its iPhone app, inside its team.',
    parts: [
      ['Why most plans fail', 'A fixed plan assumes a rack, a bench and a full set of weights. Many athletes have two bands and a bench, or a hotel room. Half of the plan is no use to them, and the plan cannot change.'],
      ['What the team works on', 'The athlete names a goal and ticks the equipment they have. AI writes the full session, with video drills. Each set is logged, and the next session uses it. A coach in the chat answers questions about form, food or the next drill at any hour. The app also has guided sessions for focus before a game.'],
      ['Who is on it', 'Our part of the team has three to five people, for AI, backend, mobile, data, testing and project management. They work to the startup’s plan. The app has 4.8 of 5 in the App Store, from 60 ratings, and we still work on it.'],
    ],
    idea: 'Each session is written for the equipment that the athlete has.',
  },
  super: {
    title: 'One app for the patient. Many systems behind it.',
    open: 'A hospital group had clinics, a pharmacy, laboratories and home visits. A patient had to deal with each of them separately. The group wanted all of it in one app.',
    parts: [
      ['What a patient sees', 'They choose a doctor from more than 25 specialties and meet by video or in person. Lab and scan results open in the app. A prescription is uploaded, and the medicine comes to the door. The whole family can be on one account.'],
      ['The part that nobody sees', 'We built the part that nobody sees. The backend holds the accounts, the bookings and the records. An order engine takes each pharmacy order from the prescription to the payment and the delivery, for more than 50,000 products. Drivers have an app of their own, so the patient can follow the order.'],
      ['Where care needs a check', 'A pharmacy order is not like other orders. A pharmacist looks at the prescription before anything is sent. People pay by card, by wallet or later. Our testers checked the app and the systems behind it together, because a patient only notices the whole.'],
    ],
    idea: 'The patient sees one app, tested together with the systems behind it.',
  },
  payers: {
    title: 'The question is simple. Getting the answer took days.',
    open: 'Is this patient covered? Dental practices asked insurers that question for every visit, mostly by phone. A health startup wanted a machine to ask it, and our engineers joined its team.',
    parts: [
      ['What it cost a practice', 'Front desks spent 20 to 40 hours a week on calls and insurer websites. If they missed a limit, the mistake came back later as a refused claim.'],
      ['A conversation, then a calculation', 'An AI agent takes the patient through admission in a conversation, by text or by voice, and collects the insurance details. A rules engine then works out the cover, down to the code of each treatment. More than 300 insurers are connected, so a full day of patients is checked in seconds. The answer lands in the practice’s own system.'],
      ['Why rules decide, and not AI', 'A language model is good at a conversation and poor at a percentage that must be right. So AI talks, and fixed rules decide. The same case always gets the same answer. Our engineers also trained and tested the models that read X-rays for the platform.'],
    ],
    idea: 'Use AI where people talk, and rules where money is decided.',
  },
  ats: {
    title: 'The agency had grown. Its hiring system had not.',
    open: 'A recruitment agency ran on software that could not grow with it. It wanted a system of its own, and a better way for its clients to take part.',
    parts: [
      ['Where work got stuck', 'Interview times were agreed by email and phone. Details from each CV were typed in by hand. A job was posted again on every website, and invoices lived in another system.'],
      ['Two systems on the same data', 'We built two systems on the same data. Recruiters have search, full profiles and a workflow for each kind of role, and AI fills in the profile from the CV. Clients have a portal where they post a job, read CVs, shortlist and book the interview. One advert goes out to several job sites, and billing runs inside.'],
      ['What the portal changed', 'The clients now do a part of the process themselves, at the moment that suits them. The agency measured a 40% more efficient process. Its recruiters no longer carry messages between two sides that look at the same candidate.'],
    ],
    idea: 'Clients and recruiters work from the same data, each on their own screens.',
  },
  market: {
    title: 'A marketplace where the seller keeps the whole price.',
    open: 'A startup believed that business suppliers were paying too much to be found. It wanted a marketplace without a commission, and it needed a team to build it from nothing.',
    parts: [
      ['A different deal for suppliers', 'Most marketplaces take a share of each sale. This one asked for a small subscription and stayed out of the deal. A buyer sent an enquiry, and the two sides agreed on price and delivery between them.'],
      ['Built around the enquiry', 'We built the listings, the search, the enquiries and the supplier accounts. Suppliers could answer from their phone, so the apps mattered as much as the website. One shared codebase served both iPhone and Android, which kept the work and the cost down.'],
      ['One team for all of it', 'Eighteen people worked on the product, from analysts to developers, with four testers. The same team ran the hosting, the releases and the monitoring. New features came sprint after sprint, and the startup had one partner to call.'],
    ],
    idea: 'The marketplace brought the two sides together and left the deal to them.',
  },
  fit: {
    title: 'A tailor’s knowledge, turned into software.',
    open: 'People come in thousands of shapes, and online shops sell them small, medium or large. A clothing founder wanted every shop to offer a custom fit. The result was an engine that other brands could use too.',
    parts: [
      ['First, was it possible?', 'Before we built anything, we did a feasibility study. It showed the founder what could be built, and what it would take. The study also helped the founder win an innovation grant.'],
      ['An engine that plugs in', 'The engine took the customer’s numbers and worked out the garment for that one person. We built it as a plug-in, so a brand kept its own website and its normal checkout. The order arrived with everything needed to make one piece.'],
      ['Why it could be sold twice', 'Each brand had its own products and its own cut, and one engine served them all. That made it something to license. Two brands were live, and the cash flow was positive, within seven months. A team of two to four people was enough.'],
    ],
    idea: 'One engine, made so that any shop could plug it in.',
  },
  orders: {
    title: 'The same order, typed in every week.',
    open: 'A manufacturer had loyal customers who bought the same products again and again. Each time, somebody on the sales team entered the order as if it were new.',
    parts: [
      ['A habit that cost time', 'Repeat business should be the easiest kind. Here it made work: every order was created by hand and waited until a colleague had checked it. The tool that should have helped was unstable.'],
      ['One question: once, or every time?', 'We built an ordering app for customers with one question that matters: once, or every time? The answer goes straight into Salesforce, the CRM that the sales team already used. When the day comes, a custom application creates the next order, with no check by staff.'],
      ['From the first talk to daily use', 'Six people worked on it at the start, and it was in daily use after eight months. We didn’t replace the CRM. We gave it the one job it could not do, and the company’s subsidiaries now share it.'],
    ],
    idea: 'A customer sets a repeat order once, and the next ones create themselves.',
  },
  ride: {
    title: 'First we built the service. Then we taught it to look ahead.',
    open: 'A ride-hailing company needed everything: the apps, the dispatch, the payments and the call centre. Once the rides were running, it came back with a second question. Could it know where the next ones would be?',
    parts: [
      ['The service came first', 'We built an app for passengers, one for drivers and accounts for companies. A ride could be booked now, later or by phone. Drivers signed up in the app, passed background checks and were paid automatically. Staff rides came together on one monthly invoice.'],
      ['Then the data', 'Every ride, search and call flowed into one warehouse on Google Cloud. Models learned from the history when and where people would need a car. Drivers saw the busy areas on their map before they filled up. The call centre used the same idea to plan for its calls.'],
      ['What it changed', 'The demand forecast was right 85% of the time. Questions to the data were answered 70% faster than before. The platform handled more than 2,500 transactions a day, and it kept working when the number of rides doubled.'],
    ],
    idea: 'The forecast showed drivers where the next rides would come from.',
  },
  parking: {
    title: 'The space was free. Nobody knew.',
    open: 'Drivers often circle a car park that still has room, because they cannot see which space is empty. A startup came to us with an idea to change that, and we built the system.',
    parts: [
      ['Three problems in one place', 'Drivers lost time. Operators had no live picture of their own site, so good spaces stayed empty. And without that picture, parking rules were hard to enforce.'],
      ['A sensor, an app and a camera', 'Sensors report if each space is free or taken. The app reads that signal, guides the driver to a free one and lets them book and pay ahead. Cameras read number plates and flag the cars that break the rules. The operator sees busy hours and unused spaces on one dashboard.'],
      ['What came of it', 'Drivers spent 40% less time looking for a space, operators used their spaces 25% better, and violations fell by 60%. The system runs on Google Cloud, so a new site can be added without stopping the others.'],
    ],
    idea: 'One picture of the site serves the driver, the operator and the rules.',
  },
  billboard: {
    title: 'Online ads were measured. Billboards were guessed.',
    open: 'An outdoor media company sold space on digital screens. Advertisers kept asking the question that every website could answer: who saw it? The company asked us for a first version of an answer.',
    parts: [
      ['A first version, on real streets', 'We ran the first version on 25 screens. A small number is enough to see different places and hours, and it can still be changed quickly. The aim was to learn if cameras could describe an audience well enough to sell by it.'],
      ['Screens that count and price themselves', 'Cameras at each screen fed a vision model that counted the traffic and described the audience as a group. The platform used those figures to suggest screens for a campaign and to set a price by place and hour. Advertisers booked, uploaded and followed their ads online.'],
      ['What the test showed', 'The model described the audience with 85% accuracy. Advertisers who moved or changed an ad during the campaign saw 30% better engagement. The project has ended, and the figures came from real screens.'],
    ],
    idea: 'Start with 25 screens, while the idea can still be changed quickly.',
  },
  checks: {
    title: 'A check is only worth as much as its proof.',
    open: 'A screening company checks people for employers: who they are, where they worked, what they studied. The demand was growing, and most of the work was still done by hand.',
    parts: [
      ['Slow, and hard to follow', 'Staff collected records one by one and entered them into different systems. Errors slipped through. Clients asked for an invoice in one place, a report in another and help in a third.'],
      ['One platform for everyone in the check', 'An employer buys credits and invites the candidate online. The platform fetches data from trusted sources for identity, criminal record, jobs and education, and marks anything a person should look at. Verification partners around the world work in their own portal and are paid automatically. A check now takes half the time.'],
      ['How a result stays true', 'A report can be shown to many people, so nobody should be able to change it quietly. Each result is written to a blockchain and can be traced back to its source. Documents are encrypted, access is limited, and the platform follows GDPR.'],
    ],
    idea: 'The software collects and flags. A person makes the judgement.',
  },
  portal: {
    title: 'Graduates and employers had no place to meet.',
    open: 'International students finished their studies and then struggled to find an employer. The companies that needed them did not know they were there. We planned and built the portal between them.',
    parts: [
      ['Fairness was part of the brief', 'The portal had to give every student the same chance. It also had to keep out people who were not students at all. And the universities wanted to see what happened to their graduates after the last exam.'],
      ['Proof first, then the match', 'Each profile is checked against education records before it goes live. AI compares the profile with the role, in the same way for everyone, and shows the reasons for a match. A language model helps recruiters write a clear advert. Interviews are planned in the portal, and universities follow applications as they happen.'],
      ['The first three months', 'More than 16,000 student profiles were verified in the first three months. Of the companies that posted a job, 95% found a suitable candidate within a week. The time to hire became 25% shorter.'],
    ],
    idea: 'Every match shows its reasons, so a recruiter can question it.',
  },
  cash: {
    title: 'The figures existed. The report was put together by hand.',
    open: 'A property developer needed one view of each project: every payment in and every payment out, from the first day to today. The data was there. It was spread over exports and spreadsheets.',
    parts: [
      ['How it was done before', 'Each month, people took data out of SAP, joined it with files from sales, construction, land and staff costs, and grouped it again by hand. The result was a fixed report. If a leader asked what was behind a number, the search began again.'],
      ['A data engine under the report', 'We built a data engine in the company’s own Google Cloud. It collects 21 sources, cleans them and gives every line the right project and heading. Power BI shows the result in the layout that the finance team knew, now with filters and the detail behind each figure. The data refreshes every day.'],
      ['Why we kept the old layout', 'People already knew this report and where to look in it. So we changed how it is made and left how it reads. The finance team checked it before it went live, and we trained them on the finished report.'],
    ],
    idea: 'Keep the report that people trust. Replace the work behind it.',
  },
  leads: {
    title: 'Buyers look for a home in the evening. The office was closed.',
    open: 'Most of a property developer’s enquiries arrived after 7 pm. Nobody was there to answer, so each one waited until the next day.',
    parts: [
      ['More channels than people', 'Buyers wrote on Instagram, WhatsApp, the website and by email, and some preferred to call. In busy hours, calls had to wait. The sales team answered the same questions about rates and amenities all day, which left less time for serious buyers.'],
      ['Agents that answer and call', 'We built one platform where the developer sets up its own chat and voice agents. They answer from the developer’s own project information. If a buyer asks for a call, the agent phones. After each conversation it updates Salesforce and sets the next task.'],
      ['One memory for every channel', 'The hard part is the change from a chat to a call. A shared layer keeps what was said, so the buyer never starts again. When an agent doesn’t know, a salesperson answers, and the agents learn from that answer.'],
    ],
    idea: 'The buyer has one conversation, whatever they use to have it.',
  },
  demand: {
    title: 'The startup had the plan. We brought the people for it.',
    open: 'A startup was building AI that helps large companies decide what to stock. It needed engineers who understood machine learning, and it needed them inside its team.',
    parts: [
      ['What the product had to do', 'A normal forecast is one number, and it is almost always a little wrong. The product worked with a range instead, and with the chance of each outcome. That lets a planner see which products carry a real risk, and start with those.'],
      ['What our engineers did', 'We put together a remote team of five. Most were AI engineers, who worked on the software behind the forecasts. Testers worked beside them, so a fault was found in the team and not by a customer.'],
      ['How the team fitted in', 'The startup kept the direction, the plan and the product. Our people worked to its priorities as one group. The engagement has ended.'],
    ],
    idea: 'The testers worked in the same team, so faults were found before customers saw them.',
  },
  audit: {
    title: 'A large platform needed a team, not a list of CVs.',
    open: 'A technology company was building the audit platform of a global audit firm. The work was large, it ran on Azure, and it needed more engineers than the company had free.',
    parts: [
      ['Why hiring one by one was not enough', 'An audit platform has many parts, and people need time to learn it. If engineers join one after another and leave again, the learning never stops. A group that starts together and stays together avoids that.'],
      ['Who we brought', 'We gave it more than ten people: full stack engineers with Azure experience, QA engineers and DevOps engineers. Developers built the features, testers checked each change, and DevOps engineers looked after the releases and the cloud environments.'],
      ['A year and a half on one platform', 'The team worked remotely with the client’s own engineers for 17 to 18 months. The knowledge stayed in the group, and the client had one partner to speak to. The engagement has ended.'],
    ],
    idea: 'One team built the features, tested them and looked after the releases.',
  },
  medical: {
    title: 'In an emergency, nobody unlocks a phone.',
    open: 'A health startup had a strong idea: keep a person’s critical medical facts behind a code that a paramedic can scan. But the first version was slow, costly to run and took too long to set up.',
    parts: [
      ['Why we started again', 'The form was long, the pages were slow and the hosting was expensive. These problems came from how it was built, so small repairs would not have solved them. We rebuilt the front end and the backend from scratch.'],
      ['A chat, a code and a lighter cloud', 'Sign-up became a chat that asks one thing at a time. The product works in more than 35 languages, and so does the profile a paramedic opens. The code can sit on a lock screen or on a card in the wallet. The cloud set-up starts small and adds capacity only when more people come.'],
      ['Open to help, closed to curiosity', 'Anyone who scans the code must be able to read it, so the public profile shows no name and no address. A severe allergy stands out in red at the top. The data is stored encrypted. The startup has a dashboard for sign-ups and subscriptions, with its own email tool built in.'],
    ],
    idea: 'The public profile shows the medical facts, and no name or address.',
  },
  care: {
    title: 'The founder had built it with AI. It worked. It could not grow.',
    open: 'A founder without a technical background had made a real product with an AI coding assistant. It brings together the people around a child with special needs. We were asked to make it ready for many families.',
    parts: [
      ['What AI had left behind', 'The product did what it should. Under the surface, the screens, the rules and the AI were one block of code. That makes every new feature a risk to an old one. The cloud bill was also higher than it needed to be.'],
      ['Three parts in place of one block', 'We separated the code into three parts, each with one job: the front end, the back end and the AI. We cleaned it and brought it to production standard. Then we moved the app and all of its user data to a new cloud, which halved the cost. The landing page was redesigned to explain why a shared space matters.'],
      ['Why we did not take it over', 'After a clean-up like this, a founder often depends on developers for every change. We arranged the code so that the same AI assistant can work in it safely. The founder still makes the changes.'],
    ],
    idea: 'We left the founder with a better product, and still in charge of it.',
  },
  invoice: {
    title: 'A new system was ready. The old invoices were not.',
    open: 'A company was moving to a new ERP. Around 2,000 invoices sat in the old one as documents, and the new system could not read them. Somebody had to turn pages into data.',
    parts: [
      ['What made them difficult', 'Most of the invoices were printed, but some were handwritten. Some had one page, and others ran to many. Simple text recognition is made for clean print. Handwriting would have gone back to people.'],
      ['One process for every page', 'We used AI vision models that read a page as a picture, so print and handwriting go through the same process. Every invoice took the same path, whatever its length. The results then passed several checks and rounds of review by our team.'],
      ['Ready for the next system', 'Correct data in the wrong shape is still work. We arranged every field to the client’s specification, and the client downloaded one file in the format the new ERP needed.'],
    ],
    idea: 'We designed it backwards, from the file that the client needed.',
  },
  nurse: {
    title: 'The first agency to answer got the shift.',
    open: 'Hospitals posted open shifts on a booking website, and several agencies wanted them. Checking a list of nurses by hand took time, and the shift could be gone.',
    parts: [
      ['A race against a screen', 'Somebody at the agency had to watch the website, read each new shift, remember who liked which ward and check who was free. Then they booked it, if it was still there. It was simple work, and it never stopped.'],
      ['Read, compare, book', 'Staff entered each nurse once, with the wards and hours they preferred. The tool read new shifts as they appeared and compared the ward, the time and the nurse. If all three fitted, it booked the shift, wrote the record and sent an email. The agency used it to book real shifts.'],
      ['Why we used rules, not AI', 'The decision had clear answers: the ward fits or it doesn’t, the nurse is free or not. Fixed rules make that choice faster than a model, in the same way every time, and staff can see why a shift was booked. This first version is no longer in use.'],
    ],
    idea: 'Fixed rules made this decision faster than a model would.',
  },
  cv: {
    title: 'The right person was in the pile. Nobody had time to look.',
    open: 'A recruitment agency received more CVs than its team could read. Details were copied out by hand, and a good candidate could be missed because their CV used other words than the job advert.',
    parts: [
      ['The problem with keywords', 'A normal search looks for exact words. A project lead does not appear when you look for a programme manager. And two recruiters who read the same CV can judge it in different ways.'],
      ['A model that reads for meaning', 'A language model reads each CV, whatever its layout, and turns it into the same clear profile. It reads the job description too, and compares the two by meaning. We trained the system on labelled CVs and job descriptions, so it learned the terms and the career paths of each industry.'],
      ['What recruiters do now', 'They begin with a shortlist and use their time on conversations. A CV takes over 60% less time to process, and the agency reports 38% better matches between people and jobs.'],
    ],
    idea: 'Compare people by what they have done, whatever words they use for it.',
  },
  debt: {
    title: 'The firm paid rent on its most important tool.',
    open: 'A debt management firm ran on a CRM that belonged to somebody else. The price rose every year, and the product never quite fitted. It decided to own its software.',
    parts: [
      ['Learning how people really worked', 'Before we wrote any code, we studied how the staff used the rented system. Which screens did they open for one case? What did they copy, and where to? A new CRM that ignored those habits would have been a step back.'],
      ['The whole case on one screen', 'One screen shows the whole case: the debts, the history and every conversation. Credit, address and bank checks run inside it. Customers send their papers as a photo on WhatsApp, and the photo files itself in the right case. Follow-ups are set by the system. Each part of the CRM is separate, so one can change without the others.'],
      ['What ownership brought', 'It costs 40% less to run than the rented CRM. Daily work is 30% more efficient, and contact with customers is 25% more effective. When a rule in the industry changes, the firm changes its own software and doesn’t wait for a supplier.'],
    ],
    idea: 'Study the old system first. It knows how the firm works.',
  },
  uni: {
    title: 'Every department had its own numbers.',
    open: 'A large university collected data in every department, and each department kept its own. When leaders needed an answer for the whole university, they waited for a report.',
    parts: [
      ['Two problems, not one', 'The first was technical: separate data and slow reports. The second was human. The tools were so complicated that most staff did not use them. A new platform would fail if it solved only the first.'],
      ['One warehouse, a view for each role', 'We brought the data into one warehouse, with access and privacy rules applied there. Dashboards show each role what it needs and nothing more. Models forecast enrolment and student progress, so support and resources can be planned earlier.'],
      ['Getting people to use it', 'We kept the screens simple and trained academic and administrative staff in separate sessions. After the launch, user engagement reached 80%. Manual work with data fell by half, and the platform took on 40% more data with no extra resources.'],
    ],
    idea: 'Simple screens and separate training got staff to use the dashboards.',
  },
  hotel: {
    title: 'Guests notice a hotel when something goes wrong.',
    open: 'A hospitality startup wanted hotels to act before that moment. It asked us to build a platform that plans the staff, watches the rooms and remembers the guest.',
    parts: [
      ['Always one step behind', 'In many hotels a repair begins with a complaint. Managers write rosters by hand. What a guest liked last time is known by the person who was on shift.'],
      ['Rooms, rosters and voice', 'Models read data from the rooms and warn when something is likely to fail. A planning engine, which we adapted deeply, matches each task with a person by skill, hours and workload. Staff see their tasks on a phone. Guests control the room and ask for services by voice.'],
      ['What hotels gained', 'Time spent on schedules and tasks fell by 20%, and guest ratings rose by 15%. Managers follow performance and feedback for each hotel as it comes in.'],
    ],
    idea: 'The platform warns staff of a likely fault before a guest has to call.',
  },
  music: {
    title: 'Selling a track was easy. Proving it was yours was not.',
    open: 'A startup wanted independent musicians to earn from their beats and jingles. Brands and creators were ready to pay. What was missing was a place where both sides could trust the deal.',
    parts: [
      ['What stopped musicians', 'A track that is online can be copied in a second. Rights were agreed in messages and were hard to prove later. And payment depended on the goodwill of the buyer.'],
      ['A mark, a record and a payout', 'Musicians proved who they were and added a bank account. Every upload received a watermark that nobody can hear, so a copy could be traced. Each licence was written to a blockchain, where it could not be changed. Buyers could listen without waiting, buy the rights and leave a review.'],
      ['What came of it', 'More than 1,000 musicians were verified in the first year, and over 2,000 licence transactions were made in six months. Earnings went straight to the musician’s bank account, and the platform kept a commission. The project has ended.'],
    ],
    idea: 'Every upload carried a hidden watermark, so a copy could be traced.',
  },
  wash: {
    title: 'Two cars, one bay, the same hour.',
    open: 'A car care startup was popular, and its booking book could not keep up. Slots were sold twice, customers waited, and nobody could say how far a job was.',
    parts: [
      ['One cause behind many complaints', 'Bookings, staff plans and customer details were not connected. So a slot could be free in one place and taken in another. Customers had to call to ask about their car.'],
      ['Three lists became one system', 'We connected all three. A slot can only be booked when somebody is free to do the work. The job then goes to that person, and the customer sees the progress in the app. Services and prices follow the model of the car. When the car is ready, a message asks for a review by WhatsApp, text or web.'],
      ['What the owners can see', 'Each job is checked against a quality standard. Peak hours, revenue and customer trends are on one view, which helps to set prices and plans. Booking became 35% more efficient, and we still work on the system.'],
    ],
    idea: 'A slot is only offered when somebody is free to do the work.',
  },
  donors: {
    title: 'A gift at the door is the start of a relationship.',
    open: 'A charity collected gifts in person, at people’s doors. It had outgrown its systems, so what happened after the gift was harder than it should have been.',
    parts: [
      ['What had been outgrown', 'Gifts, calls and messages were in different systems that did not talk to the accounts. Large payment runs were slow and brought errors. Collectors had no secure way to take a card payment on a doorstep.'],
      ['One CRM, and an iPad at the door', 'We built one CRM for profiles, gifts, conversations and support requests, and an iPad app for collectors. A gift taken at the door was encrypted, processed and added to the donor’s record straight away. A message of thanks went out by email, text or WhatsApp.'],
      ['What it made possible', 'Donations were processed 30% faster, donor engagement rose by 15%, and the number of donors grew by 35%. The leadership saw giving trends and forecasts in one place. The project has ended.'],
    ],
    idea: 'One record for each donor, from the doorstep to the thank-you.',
  },
};
