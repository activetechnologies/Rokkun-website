/**
 * Privacy policy: all words. It describes what the site does today, checked in the code on 25 Dec 2026.
 * Change it in the same pull request as any change to the contact form, Careers applications, analytics, embedded
 * services or storage periods, and update `updated`. Draft until a lawyer approves it (facts.legalText in company.ts).
 */
import { company } from '@/content/site/company';
import type { LegalDoc } from './types';

export const privacy: LegalDoc = {
  meta: {
    title: 'Privacy policy | Rokkun',
    description: 'What personal data Rokkun collects through this website, why we use it, who we share it with, how long we keep it and the choices you have.',
  },
  title: 'Privacy policy',
  lead: 'What we collect when you use this website, what we do with it, and the choices you have.',
  updated: '2026-12-30',
  short: [
    'We collect what you choose to send us, such as an enquiry, a white paper request or a job application.',
    'We use it to reply to you, to discuss your project or to consider you for a role.',
    'We count visits with Google Analytics. Where you allow it, your browser keeps a note of the pages you read, which comes with your enquiry or white paper request.',
    'When you enquire, we may look up public information about you and your company.',
    'We do not sell personal data or show adverts.',
    'You can ask to see, correct or delete your data at any time.',
  ],
  sections: [
    {
      id: 'who-we-are', title: 'Who we are', blocks: [
        `This website is run by ${company.legalName} (“Rokkun”, “we”, “us”). We decide how and why the personal data described here is used. In data protection law, that makes us the data fiduciary in India and the controller in the UK and the European Union.`,
        { offices: true },
        'This policy covers this website, enquiries, white paper requests and job applications. When we handle personal data inside a client’s systems, we follow that client’s instructions and our contract with them, and the client’s own privacy policy applies.',
      ],
    },
    {
      id: 'what-we-collect', title: 'What we collect and why', blocks: [
        { rows: [
          { title: 'Enquiries', what: 'Your message, any file you attach, your name and email address and, if you give them, your phone number, company and country. We also keep the topic, industry and timing taken from your message, and your answer to our follow-up question. With it we save your approximate location (city, region and country) and local time, which our hosting provider estimates from your internet connection. If your browser keeps our visit note, we also get how you found us, the pages you read and how often you came. If you come back later, we add those visits.', why: 'To understand what you need, reply to you at a good time of day and prepare a proposal.', keep: 'Up to 24 months after our last contact. If you become a client, for as long as our contract and the law require.' },
          { title: 'Public information about you and your company', what: 'Your job title, professional profile and city, and your company’s name, website, industry, size, location and general phone number. They come from public sources, such as your company’s website, LinkedIn and news.', why: 'To know who we are talking to and prepare our reply. We do not look for your private phone number.', keep: 'The same as for enquiries.' },
          { title: 'White paper requests', what: 'Your name, company name and work email address, the papers you asked for and whether you want to hear about new ones. With them we save your approximate location (city, region and country) and local time, which our hosting provider estimates from your internet connection. We do not save your IP address with them. If your browser keeps our visit note, we also get how you found us, the pages you read and how often you came, and later visits.', why: 'To email you the paper, to know which companies our papers interest, and to write to you about the subject of the paper if we think we can help. You can tell us to stop at any time. We email you about new papers only if you ticked the box.', keep: 'Up to 24 months after our last contact. If you asked to hear about new papers, until you tell us to stop.' },
          { title: 'Job applications', what: 'Your name, email address, phone number, profile link, CV and anything else you send us.', why: 'To consider you for a role and tell you the outcome.', keep: 'Up to 6 months after the decision, or up to 12 months if you ask us to keep your profile for future roles. If we have not decided, up to 12 months after you applied.' },
          { title: 'Calls and messages', what: 'Your contact details and what you tell us by phone, WhatsApp, LinkedIn or email.', why: 'To answer you and keep a record of what we agreed.', keep: 'The same as for enquiries.' },
          { title: 'Visits', what: 'The pages you open and how far you read them, the links and files you choose, the website you came from, your approximate location, and your browser, device and language. A cookie with a random number tells one visitor from another.', why: 'To see which pages are useful and improve them.', keep: 'The cookies up to 13 months. In Google Analytics, the details of a visit 2 months, and what is linked to your cookie’s number up to 14 months after your last visit. After that we keep totals only.' },
          { title: 'Technical data', what: 'Your IP address, the country it suggests, browser type and the pages requested.', why: 'To deliver the website, suggest your country in the form, add an approximate location to an enquiry or white paper request you send, limit repeated requests and block abuse.', keep: 'For the short time our hosting provider keeps its security logs. We do not use this data to build a profile of you.' },
          { title: 'Visit note', what: 'How you found us, the pages you read, the dates and number of your visits, and a random number. It stays in your browser until you send an enquiry or ask for a white paper.', why: 'To answer with what you have read in mind, and to notice when you come back.', keep: 'In your browser, and in our customer system for later visits, up to 12 months after your last visit. What came with an enquiry or a white paper request, as long as that request.' },
        ] },
        'Please leave out sensitive information, such as health, financial account or identity document details, unless we have asked for it.',
        'You do not have to give us any personal data to read this website. We need a name and an email address to reply to an enquiry, and your name, company name and work email address to send you a white paper.',
      ],
    },
    {
      id: 'contact-form', title: 'How the contact form works', blocks: [
        'The shorter enquiry forms on our service pages, in our guides and behind “Get in touch” on phones work the same way. If you use a calculator in a guide, its numbers stay in your browser unless you choose to send them with your enquiry. What you type in these shorter forms also stays in your browser, so that a reload does not empty them. It is removed when you send the enquiry or close the tab.',
        { list: [
          '**When you press Continue,** your message is read by an AI model, Claude from Anthropic, which suggests a short summary and one follow-up question. This happens before you send the enquiry. Anthropic’s business terms do not allow it to train its models on this text without permission.',
          '**While you fill in your details,** we check that your email address can receive mail. Only the part after the @ is looked up.',
          '**When you press Send,** your enquiry goes to our internal customer system and by email to our team, with your approximate location and local time. We do not ask your browser for your exact position. You get an automatic confirmation, and we check whether it was delivered.',
        ] },
        '**After you send it,** the same AI model may search the web for public information about you and your company, starting from your name and work email. One of us checks each result before it is added to your contact details. You can object to this at any time, and we will stop and delete what we found.',
        'If you ask something in “Where to next?” on a phone, the same AI model reads your words to answer from our pages and suggest one. The country your IP address suggests decides the currency of a price, there and in the calculators of our guides. If our website does not have the answer, we keep the question in new words, without who asked it, so that we can answer it for others. We do not keep what you typed.',
        'From the pages you read when you come back, our system counts a simple interest level, so that we know whom to call first. The AI does not decide whether we work with you. A person reads every enquiry.',
      ],
    },
    {
      id: 'white-papers', title: 'How white paper requests work', blocks: [
        'When you ask for a white paper, we check that your email address can receive mail and that your name and company name are not random letters. We compare the company name with the part of your address after the @. If they differ, you still get the paper, and one of us checks the company. Your request goes to our internal customer system and by email to our team. We do not search the web for you automatically because of it.',
      ],
    },
    {
      id: 'careers', title: 'How Careers works', blocks: [
        'The tool on our [Careers](careers) page that matches your CV to open roles runs in your own browser. The text or file you add to it is not sent to us. We receive your details only when you send us your application. If you used the tool, your application includes the fit it showed for that role.',
        'If you start on the contact page and we send you to Careers, what you wrote is carried over inside your browser and removed as soon as the page has read it. If you had already pressed Continue, the contact form’s AI may have read your message, as described above.',
      ],
    },
    {
      id: 'cookies', title: 'Cookies and similar storage', blocks: [
        'We use Google Analytics to count visits. It sets cookies whose names start with “_ga”. We have switched off its advertising features, and we set no advertising cookies.',
        'The visit note is our own and is not shared with Google. It is kept in your browser’s storage. We receive it only if you send an enquiry or ask for a white paper. After that, your browser tells us when you visit again and which pages you read, and we add this to your details.',
        { list: [
          '**In the European Economic Area, the UK and Switzerland,** we ask you first, and you can accept one and not the other. Nothing from Google Analytics loads and no note is kept unless you accept, and the website works the same if you decline.',
          '**In other countries,** counting and the note start when you visit. If your browser sends the Global Privacy Control signal, we do neither.',
          '**You can change your answer at any time** with “Cookie settings” at the foot of every page. If you decline there, counting stops and its cookies are removed. The note is deleted from your browser, and later visits from our customer system. What came with an enquiry or a white paper request stays with it, and you can ask us to delete that too.',
        ] },
        'Your answer is kept in your browser for 12 months, so that we do not ask on every page. Our hosting provider may set a cookie that is strictly needed for security.',
        'Some pages keep a small note in your browser, for example that you have already seen a tip, which service you asked about, or which pages you have read, so that we can suggest one you have not. It stays on your device and is cleared when you close the tab.',
        'If you choose the light or the dark theme with the switch in the header, your browser keeps that choice so the next page opens in the same one. It stays on your device until you clear your browser data, and is not sent to us.',
      ],
    },
    {
      id: 'sharing', title: 'Who we share it with', blocks: [
        'We do not sell personal data or share it for advertising. We use these providers to run the website and answer you:',
        { list: [
          '**Cloudflare** hosts this website, protects it, and stores CVs and our encrypted backups.',
          '**Google** provides Google Analytics, which counts visits for us.',
          '**DigitalOcean** hosts our internal customer and hiring systems, which also send the white papers.',
          '**Anthropic** provides the AI model that reads messages from our enquiry forms and searches for public information about people who enquire.',
          '**Resend** and our company email provider deliver our emails.',
          '**jsDelivr** delivers the tool that opens a PDF in your browser. It receives your IP address, but not your file.',
        ] },
        'Links to LinkedIn, WhatsApp and Google Maps open those services, and their own privacy policies apply. We may also share data with our professional advisers, with an authority when the law requires it, or with a buyer if our business is sold.',
      ],
    },
    {
      id: 'transfers', title: 'Where your data goes', blocks: [
        'Our team is based mainly in India, and our providers work in several countries, including the United States. Your data may therefore be handled outside your own country.',
        'When data protected by UK or EU law leaves the UK or the European Economic Area, we rely on an adequacy decision or on approved contract terms, such as the standard contractual clauses. You can ask us for details.',
      ],
    },
    {
      id: 'legal-grounds', title: 'Our legal grounds', blocks: [
        { list: [
          '**In India,** we use data that you give us voluntarily for the purpose you gave it, or with your consent.',
          '**In the UK and the European Union,** we rely on steps you ask us to take before a contract, on our legitimate interests in answering enquiries, knowing who we are dealing with, sending the papers people ask for and writing to them about the same subject, hiring and keeping the website secure, on our legal duties, and on your consent where we ask for it.',
        ] },
        'Where we rely on consent, you can withdraw it at any time. This does not affect what we did before you withdrew it.',
      ],
    },
    {
      id: 'security', title: 'How we protect it', blocks: [
        'Data is encrypted on its way to us. Only the people who need it for their work can open it, and our backups are encrypted. Data we delete can stay in those backups for up to 12 months before it is overwritten.',
        'No system is completely secure. If a breach affects your personal data, we will tell you and the authorities as the law requires. Our [Trust and security](trust-and-security) page describes how we work.',
      ],
    },
    {
      id: 'your-rights', title: 'Your rights', blocks: [
        'Depending on where you live, you can ask us to:',
        { list: [
          'tell you what data we hold about you and give you a copy',
          'correct or complete it',
          'delete it',
          'stop or limit how we use it, or object to our use of it',
          'send it to you or to another company in a common format',
          'in India, record a person you nominate to use your rights if you die or cannot act yourself',
        ] },
        'Use the [contact page](contact), call us or write to our Bengaluru office. There is no charge. We may need to confirm who you are, and we aim to reply within one month.',
      ],
    },
    {
      id: 'complaints', title: 'Complaints', blocks: [
        'Please tell us first if something is wrong, in the same way. We will confirm that we have your complaint within 30 days, look into it and tell you the outcome.',
        'You can also complain to the authority where you live. In the UK this is the [Information Commissioner’s Office](https://ico.org.uk/make-a-complaint/), in the European Union your national data protection authority, and in India the Data Protection Board of India once its complaints process applies.',
      ],
    },
    {
      id: 'children', title: 'Children', blocks: [
        'This website is meant for businesses and job applicants. We do not knowingly collect data from anyone under 18. If you think a child has sent us personal data, tell us and we will delete it.',
      ],
    },
    {
      id: 'changes', title: 'Changes to this policy', blocks: [
        'We update this page when the website or the law changes, and we change the date at the top. If a change affects how we use data you have already given us, we will tell you directly where we can.',
      ],
    },
  ],
  contact: { title: 'Questions about your data?', text: 'Send us a message and start it with the word “Privacy”, so that it reaches the right person.' },
};
