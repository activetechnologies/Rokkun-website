/**
 * Careers: every word on the page, for desktop and for phone and tablet.
 * Both layouts read from here, so a change here shows on every screen size.
 * Imported from the published claude.ai artifact 1d8382f4-03cc-453e-9ec1-ffa0d50f5bc7.
 */
import type { PageContent } from '@/content/types';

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
    },
    join: {
      benefits: "Benefits",
      whatYouGetWhen: "What you get when you join Rokkun.",
      careForYouAnd: "Care for you and your family, time and money to learn, and work that people around the world use.",
    },
    hire: {
      howWeHire: "How we hire",
      fiveStepsRealProblems: "Five steps, real problems, no puzzles.",
      youMeetTheEngineers: "You meet the engineers you would work with at every step, and you know what each step is for and how to prepare.",
      hiringSteps: "Hiring steps",
      you: "You",
      ourPromise: "Our promise",
      weAimToFinish: "We aim to finish within three weeks",
      youHearWhereYou: "You hear where you stand after every step",
    },
    grow: {
      yourFirstYear: "Your first year",
      learnByBuildingNext: "Learn by building, next to people who have done it.",
      youLearnFastestOn: "You learn fastest on real work, beside senior engineers, with time set aside to explore.",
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
