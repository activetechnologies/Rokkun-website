/**
 * Careers: every word on the page, for desktop and for phone and tablet.
 * Both layouts read from here, so a change here shows on every screen size.
 * Imported from the published claude.ai artifact 1d8382f4-03cc-453e-9ec1-ffa0d50f5bc7.
 */
import type { PageContent, Question } from '@/content/types';

export const content = {
  meta: {
    title: "Careers at Rokkun",
    description: "Careers at Rokkun: open roles in AI, product, data, cloud, design and delivery in Bengaluru, an in-browser role matcher for your CV, and how we hire.",
  },
  sections: {
    top: {
      hiringInBengaluru: "Hiring in Bengaluru",
      buildAIPeople: "Build AI people",
      relyOnEveryDay: "rely on every day.",
      joinTheEngineersWho: "Join the engineers who build and run AI and software for startups and growing companies.",
      seeOpenRoles: "See open roles",
    },
    roles: {
      openRoles: "Open roles",
      findTheRoleThat: "Find the role that fits your work.",
      everyRoleWorksOn: "Every role works on real client products, with senior engineers beside you. Paste your CV or describe your work, and we sort the openings by your fit.",
      findYourFit: "Find your fit",
      runsOnThisPage: "Runs on this page",
      pasteYourCVOr: "Paste your CV or describe your work",
      forExample6Years: "For example: 6 years as a Python engineer. Built a RAG assistant on Pinecone and OpenAI for support tickets, deployed on AWS. I want to work more on agents.",
      tryAnExample: "Try an example",
      pythonDevMovingInto: "Python dev moving into AI",
      seniorReactEngineer: "Senior React engineer",
      finalYearStudent: "Final-year student",
      matchMeToRoles: "Match me to roles",
      uploadYourCV: "Upload your CV",
      uploadYourCVAs: "Upload your CV as PDF or text",
      nothingIsSentOr: "Nothing is sent or saved until you apply.",
      team: "Team",
      searchRoles: "Search roles",
      level: "Level:",
      allLevels: "All levels",
      level2: "Level",
      graduate: "Graduate",
      mid: "Mid",
      senior: "Senior",
      lead: "Lead",
      gone: "That role is no longer open. Here are the roles we have now.",
      noneTitle: "No open roles right now",
      noneText: "Send us your CV. An engineer reads every one, and we write to you when a role fits.",
      noneButton: "Send your CV",
    },
    join: {
      benefits: "Benefits",
      whatYouGetWhen: "What you and your family get when you join our team at Rokkun.",
      careForYouAnd: "You get care for you and your family, time and money to keep learning, and work that people around the world use. Here is what that means in practice, benefit by benefit.",
    },
    hire: {
      howWeHire: "How we hire",
      fiveStepsRealProblems: "Five steps with real problems to solve, and no puzzles.",
      youMeetTheEngineers: "You meet the engineers you would work with at every step. You also know in advance what each step is for and how to prepare for it, so you can show us your best work.",
      hiringSteps: "Hiring steps",
      you: "You",
      ourPromise: "Our promise",
      weAimToFinish: "We aim to finish within three weeks",
      youHearWhereYou: "You hear where you stand after every step",
    },
    grow: {
      yourFirstYear: "Your first year",
      learnByBuildingNext: "Learn by building, next to people who have done it before.",
      youLearnFastestOn: "You learn fastest on real work, sitting beside senior engineers who have done it before. We also set time aside for you, so that you can explore new tools and ideas.",
      week1: "Week 1",
      settleIn: "Settle in",
      youMeetYourTeam: "You meet your team, get set up and ship something small.",
      pointInYourFirst: "Point in your first year",
      dragTheSliderOr: "Drag the slider, or tap a point, to move through the year.",
      whatYouWillHave: "What you will have done",
      of12: "of 12",
      alongTheWay: "Along the way",
      aIBuildersProgramme: "AI builders programme",
      quarterlyResearchLab: "Quarterly research lab",
      peerReviewOnEvery: "Peer review on every change",
      workAcrossIndustries: "Work across industries",
      seeLifeAtRokkun: "See life at Rokkun",
    },
    faq: {
      questionsCandidatesAsk: "Questions candidates ask",
      beforeYouApply: "Before you apply.",
      straightAnswersToWhat: "Straight answers to what candidates ask before they apply.",
      stillHaveAQuestion: "Still have a question? Get in touch",
    },
    contact: {
      yourNextStep: "Your next step",
      noRoleThatFits: "No role that fits yet? Tell us what you would build.",
      sendAShortNote: "Send a short note and your CV. An engineer reads every application, and we reach out when a role fits.",
      sendYourProfile: "Send your profile",
      fiveMinutesYourDetails: "Five minutes. Your details are used only for hiring at Rokkun.",
    },
    crDw: {
      close: "Close",
      backToTheRole: "Back to the role",
    },
  },
} as const satisfies PageContent;

/** The questions and answers, drawn by src/components/shared/FaqList.tsx. */
export const questions: Question[] = [
  { q: 'Do I need AI experience to join?', a: 'Not for most roles. Product, data, cloud, QA and design engineers learn to build with AI through our AI builders programme. The AI engineering roles ask for hands-on work with LLMs or machine learning.', link: { label: 'See how you grow', to: '#grow' } },
  { q: 'Is there a coding test?', a: 'No puzzles or trick questions. The technical conversation is a real problem from our work, and the build session is pair work with a senior engineer, with AI coding tools welcome.', link: { label: 'See the five steps', to: '#hire' } },
  { q: 'How does the matcher use my CV?', a: 'Matching runs in your browser: your text is not sent or saved. The AI second opinion sends your text to an AI model only when you choose it. When you apply, we use your details only for hiring at Rokkun, and keep them for future roles only if you tick the box.' },
  { q: 'Where will I work?', a: 'Each role says where it is based. Most are at our engineering office in Bengaluru, and some include travel to client sites. Ask about working arrangements in your intro call.' },
  { q: 'Will I work with clients in other time zones?', a: 'Often. Many teams work with startups and companies in the US, UK, Europe and Asia Pacific, with a daily overlap agreed for each team.' },
  { q: 'Can I apply for more than one role?', a: 'Yes. Apply for the closest fit and mention the others in your note. We’ll consider you for every role that fits.', link: { label: 'See open roles', to: '#roles' } },
  { q: 'Do you hire graduates?', a: 'Yes, when a graduate role is open. Graduates get a structured first year: a client team, a senior engineer to pair with, and the AI builders programme.', link: { label: 'See open roles', to: '#roles' } },
  { q: 'What if no role fits me today?', a: 'Send a general application. An engineer reads it, and we’ll reach out when a role opens that fits.' },
];
