/**
 * Prepare your data and systems: every word on the page, for desktop and for phone and tablet.
 * Both layouts read from here, so a change here shows on every screen size.
 * Imported from the published claude.ai artifact 048bfa9d-22f9-46d7-a626-6a2f4cff21f4.
 */
import type { PageContent } from '@/content/types';

export const content = {
  meta: {
    title: "Prepare your data and systems · Rokkun",
    description: "",
  },
  sections: {
    hdr: {
      rokkunHome: "Rokkun home",
      main: "Main",
      forEnterprises: "For enterprises",
      forTechStartups: "For tech startups",
      insights: "Insights",
      about: "About",
      getInTouch: "Get in touch",
      menu: "Menu",
    },
    menu: {
      helloRokkunIo91: "+91 98868 73001",
    },
    top: {
      prepareYourDataAnd: "Prepare your data and systems",
      getYourDataReady: "Get your data ready",
      beforeAIGoesLive: "before AI goes live.",
      weMakeSureAI: "We make sure AI can reach your data, trust it and work inside the systems your teams use.",
      discussYourAIInitiative: "Discuss your AI initiative",
    },
    pnav: {
      onThisPage: "On this page",
    },
    offer: {
      close: "Close",
    },
    rokkun: {
      whyRokkun: "Why Rokkun",
      wePrepareDataFor: "We prepare data for the AI we also build.",
      dataWorkAndAI: "The engineers who prepare your data also build the AI that runs on it.",
      preparedForLiveAI: "Prepared for live AI",
      weBuildTheAgents: "We build the agents and retrieval that run on this data, so we shape it for how they read it.",
      governedFromDayOne: "Governed from day one",
      accessControlsAuditTrails: "Access controls, audit trails and quality checks built into every pipeline. ISO 27001 certified.",
      seniorEngineersLeadIt: "Senior engineers lead it",
      theWorkIsLed: "The work is led by senior engineers, not handed down from a sales team. You meet them before you sign.",
      builtToHandOver: "Built to hand over",
      documentedPipelinesRunbooksAnd: "Documented pipelines, runbooks and metric definitions your team can run, with support only if you want it.",
      s19: "19",
      yrs: "yrs",
      softwareAndDataEngineering: "software and data engineering",
      s100: "100",
      engineers40InAI: "engineers, 40+ in AI",
      s37: "37",
      mo: "mo",
      averageEngagement: "average engagement",
      s9210: "9.2 / 10",
      ratedByOurClients: "rated by our clients",
      iSO: "ISO",
      s9001And27001: "9001 and 27001",
      whyLeadersChooseUs: "Why leaders choose us",
      itemised: "Itemised",
      trackRecord: "Track record",
      theRecordBehindIt: "The record behind it",
      s92: "9.2",
      s10: "/10",
      iSO900127001: "ISO 9001 · 27001",
      certifiedForQualityAnd: "Certified for quality and information security",
      shapedFor: "Shaped for",
      howAIReadsAnd: "How AI reads and writes",
    },
    faq: {
      questionsLeadersAsk: "Questions leaders ask",
      beforeYouStart: "Before you start.",
      straightAnswersToWhat: "Straight answers to what leaders ask before they commit.",
      theRightFitWhen: "The right fit when",
      aFirstAIUse: "A first AI use case has been chosen",
      dataOwnersCanGive: "Data owners can give time and access",
      someoneCanDecideOn: "Someone can decide on metric definitions",
      startWith: "Start with",
      aIStrategy: "AI strategy",
      when: "when",
      theFirstAIUse: "The first AI use case is still being chosen",
      youWantAData: "You want a data platform before its first use is agreed",
      stillHaveAQuestion: "Still have a question? Ask a specialist",
      startWithAIStrategy: "Start with AI strategy when",
      seeAIStrategy: "See AI strategy",
      canYouConnectAI: "Can you connect AI to our ERP or CRM?",
      yesWeIntegrateThrough: "Yes. We integrate through the system's APIs, webhooks or queues, and agree the access and permissions before any build starts. Every write back is validated and logged, so a retry updates the existing record instead of creating a duplicate. Older systems are connected in stages, each tested on live traffic, with every cutover planned to avoid downtime.",
      seeHowItIs: "See how it is built for AI",
      willOurSensitiveData: "Will our sensitive data be exposed to AI models?",
      sensitiveFieldsAreMasked: "Sensitive fields are masked before any model sees them, and access is checked on every record. Where data can't leave your environment, AI runs in your cloud or on-premises. We take only the access the agreed scope needs, in a test environment first, and remove it at the end. We're ISO 27001 certified.",
      seeWhatReadyMeans: "See what ready means",
      doWeNeedPerfect: "Do we need perfect data before we start?",
      noDataNeedsTo: "No. Data needs to be good enough, and checked, for the use case. We fix what that use case depends on first.",
      seeTheScope: "See the scope",
      doWeNeedTo: "Do we need to replace our warehouse or BI tool?",
      notNecessarilyWeWork: "Not necessarily. We work within your stack where it fits and add the layers it lacks. Where a new platform is needed, we recommend one based on your workloads, your team's skills and the running cost, not on a partnership.",
      seeTheOfferings: "See the offerings",
      howLongDoesIt: "How long does it take?",
      aFocusedScopeTypically: "A focused scope typically takes a few weeks. A wider estate takes a few months. The map sets the timeline before any build starts.",
      seeHowItRuns: "See how it runs",
      whoOwnsTheCode: "Who owns the code, pipelines and documentation?",
      youDoEverythingIs: "You do. Everything is handed over, and you can run it with your team or keep us on for support.",
      howIsTheWork: "How is the work priced?",
      afterTheMapWith: "After the map, with a fixed fee for an agreed scope. Ranges are confirmed for each deal.",
      talkToASpecialist: "Talk to a specialist",
    },
    contact: {
      yourNextStep: "Your next step",
      bringUsTheAI: "Bring us the AI use case your data keeps holding back.",
      wellMapTheData: "We'll map the data and systems it needs, show you what to fix first, and tell you how readiness will be confirmed.",
      a30MinuteConversation: "A 30-minute conversation with a specialist. No proposal, no commitment.",
      backToAIStrategy: "Back to AI strategy",
      nextPutAITo: "Next: Put AI to work",
    },
    dk: {
      openChapters: "Open chapters",
      chapter: "Chapter",
      isYourDataReady: "The readiness gap",
    },
  },
} as const satisfies PageContent;

/** The readiness gap: signs to tick, and what they add up to (sections/Signs.tsx, assets/js/pages/data-and-systems/studio.js) */
export const signs = {
  head: {
    chapter: "The readiness gap",
    eyebrow: "The readiness gap",
    title: "AI rarely fails because of the model.",
    lead: "It fails when it meets the data and systems it has to work with.",
  },
  label: "Signs your data isn't ready",
  signs: [
    "Two reports give different answers for the same number.",
    "The same customer appears in three systems, with three different records.",
    "An AI test worked on sample data, but you don't know if it holds up on live data.",
    "Teams export data to spreadsheets before every decision.",
    "Nobody can say who owns the definition of a key metric.",
  ],
  /** One line for each number of ticks, from none to five */
  sums: [
    "Tick the ones you recognise.",
    "One sign. Worth a closer look.",
    "Two of five. This stage is for you.",
    "Three of five. This stage is for you.",
    "Four of five. This stage is for you.",
    "All five. A clear place to start.",
  ],
  figure: "60%",
  figureText: "of AI projects without AI-ready data will be abandoned through 2026,",
  source: "Gartner predicts",
  sourceUrl: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk",
} as const;

/** What ready means: name, what it is, the evidence the client keeps (sections/Ready.tsx) */
export const ready = {
  head: {
    chapter: "What ready means",
    eyebrow: "What ready means",
    title: "Ready is something you can check.",
    lead: "Good enough, and checked, for the work AI will do.",
  },
  evidence: "Evidence you keep",
  confirmed: "of 5 confirmed.",
  then: "Ready for live work.",
  conditions: [
    ["Data is reachable", "AI can get the records and documents it needs from your systems, without manual exports.", "A source map and running pipelines"],
    ["Numbers are agreed", "Each key metric has one definition, used by both your reports and AI.", "A signed-off metric list and a baseline report"],
    ["Data is protected", "Sensitive fields are masked before AI sees them, permissions are checked on every record, and data stays where it legally must.", "An access and data-handling record"],
    ["Systems connect", "AI can read from your systems and write back to them, with every write validated and logged.", "Integration tests on live data"],
    ["Someone owns it", "A named owner for what each key number means, and for each pipeline and integration.", "An ownership and handover record"],
  ],
} as const;

/** Where this page sits in Rokkun MOVE™ (src/components/shared/MoveSteps.tsx) */
export const move = {
  head: {
    chapter: "Rokkun MOVE",
    eyebrow: "Where this fits",
    title: "The second step of Rokkun MOVE™.",
    lead: "It starts once the investment is approved, before the pilot.",
  },
  steps: [
    { name: "Measure", when: "Before this stage", text: "Find where AI pays back, and agree the number it has to move.", link: "AI strategy" },
    { name: "Organise", when: "You are here", text: "Get the data and systems behind that use case ready.", link: "See how it runs" },
    { name: "Validate", when: "Once your data is ready", text: "Put AI into live work and prove it against your baseline.", link: "Put AI to work" },
    { name: "Evolve", when: "Once the return is proven", text: "Roll it out team by team, then start the next use case.", link: "Run and scale" },
  ],
} as const;

/** How it runs: the four steps and their samples (sections/Run.tsx) */
export const run = {
  eyebrow: "How it runs",
  headline: "Four steps, from map to handover.",
  lead: "The map comes first, fixed in scope, so you know the size of the work.",
  outputLabel: "You own",
  nextLabel: "Next:",
  last: { label: "See what we do", href: "#offer" },
  tag: "Sample",
  phases: [
    { name: "Map", title: "Know what needs fixing first.", text: "We map the data and systems your use case needs, check their quality and access, and list the gaps in priority order.", output: "A source map and a gap list" },
    { name: "Fix", title: "Make the data right.", text: "We build or repair pipelines, reconcile records, agree definitions, and add quality checks.", output: "Pipelines and code, metric definitions and quality checks" },
    { name: "Test", title: "Connect, and test on live data.", text: "We connect the systems AI must read from and write to, and test every integration. No AI goes into live work in this step.", output: "Integration tests and interface documentation" },
    { name: "Hand over", title: "Confirm it is ready, and hand it over.", text: "We record the baseline, check the five readiness conditions, and hand everything over. Support afterwards is optional, under an agreed scope.", output: "A baseline report and runbooks" },
  ],
  samples: [
    { title: "Data map: invoice processing", rows: [["CRM: customer records", "Duplicates"], ["ERP: orders and invoices", "No API access"], ["Documents: contracts and scans", "Not indexed"], ["Warehouse: reporting data", "Updated nightly"]], note: "Every gap listed, in priority order." },
    { title: "Quality report: invoice processing", rows: [["Records checked", "864,120"], ["Duplicates merged", "1,406"], ["Data age", "2 min"], ["Sensitive fields", "Masked"]], note: "Checks keep running on every pipeline." },
    { title: "Integration tests", rows: [["Read customer from the CRM", "Passed"], ["Write invoice status to the ERP", "Validated"], ["Send the same write again", "No duplicate"], ["Permission on every record", "Checked"]], note: "Tested on live data, with every write logged." },
    { title: "Readiness sign-off", rows: [["Readiness conditions", "5 of 5"], ["Baseline report", "Recorded"], ["Runbooks", "Handed over"], ["Owners", "Named"]], note: "Ready to put AI to work." },
  ],
  notes: [
    ["What we need from you", "Access to the systems and data owners involved, one person who can decide on definitions, and the use case chosen in AI strategy."],
    ["Covered in other stages", "Strategy and governance policy are set in AI strategy. People, training and adoption are part of Run and scale."],
  ],
} as const;

/** What we do: the tabs and the pictures beside them (sections/Offer.tsx) */
export const offer = {
  head: {
    chapter: "What we do",
    eyebrow: "What we do",
    title: "Together, data and systems AI can rely on.",
    lead: "We recommend the mix your first use case needs.",
  },
  tabs: [
    {
      name: "Data engineering",
      title: "Can AI reach and trust your data?",
      text: "We connect your sources into one governed platform, so AI works from data that is complete, current and traceable. Built with Snowflake, Databricks, BigQuery or dbt.",
      points: ["Batch and streaming pipelines from every source", "Quality, lineage and freshness checks on each one", "Documents indexed for AI, with access rules kept"],
      link: "Ask about data engineering",
    },
    {
      name: "BI and analytics",
      title: "Will everyone use the same numbers?",
      text: "We agree one set of numbers with your leaders and build it once, so AI is judged against figures everyone trusts. Built with Tableau, Power BI, Superset or Grafana.",
      points: ["KPI definitions in one governed semantic layer", "Dashboards and alerts for the teams that act on them", "A baseline report before any AI goes live"],
      link: "Ask about BI and analytics",
    },
    {
      name: "Systems integration",
      title: "Can AI work inside your systems?",
      text: "We connect AI to the systems your teams already use, so it can read from them and write back safely. Built with Node.js, Python, REST APIs and Kafka.",
      points: ["Your CRM, ERP, databases and industry systems", "Every write validated, permission-checked and logged", "Older systems modernised in stages, without downtime"],
      link: "Ask about systems integration",
    },
  ],
  pictures: {
    platform: {
      caption: "Every source on one platform · Illustrative",
      boxes: ["CRM", "ERP", "Databases", "Files", "Documents", "APIs"],
      base: "One governed platform",
      parts: ["Quality checked", "Lineage traced", "Access rules kept", "2 minutes old"],
    },
    number: {
      caption: "Revenue this quarter: three versions, one definition · Illustrative",
      rows: [["$4.31M", "Sales report"], ["$4.18M", "Finance report: the agreed definition, owned by Finance"], ["$3.96M", "Ops dashboard"]],
    },
    log: {
      caption: "Integration log · Illustrative",
      rows: [["Event", "Order created in the ERP"], ["Read", "Customer record from the CRM"], ["Write", "Invoice status, validated and logged"], ["Retry", "Existing record updated, no duplicate"]],
    },
  },
  neutral: "Vendor-neutral.",
  neutralText: "We recommend the platform that fits your workloads and running cost, on AWS, Google Cloud or Microsoft Azure.",
  build: "Build AI-first software",
  modernise: "Modernise existing systems",
} as const;

/** Built for AI: a platform for reports beside one for AI (sections/Ai.tsx) */
export const builtForAi = {
  head: {
    chapter: "Built for AI",
    eyebrow: "Built for AI",
    title: "Reports can wait for tomorrow. AI can't.",
    lead: "AI reads and acts on data while the work is happening.",
  },
  label: "Data built for reports compared with data built for AI",
  reports: "Built for reports",
  ai: "Built for AI",
  rows: [
    ["Freshness", "Updated overnight", "Updated as the work happens"],
    ["Access", "Checked when a dashboard opens", "Checked on every record AI retrieves"],
    ["Documents", "Left in shared drives", "Indexed, with access rules kept"],
    ["Definitions", "Written into each report", "One layer that AI and BI both use"],
    ["Direction", "Read-only", "AI writes back, validated and logged"],
  ],
} as const;

/** How we scope it: what the second use case takes over from the first (sections/Scope.tsx) */
export const scope = {
  head: {
    chapter: "How we scope it",
    eyebrow: "How we scope it",
    title: "Scoped to one use case. Built for the next.",
    lead: "We build what your first use case needs, and the next one reuses it.",
  },
  /** The label that marks a part as new for the second use case */
  fresh: "New",
  cases: [
    { label: "Use case 1 · Illustrative", name: "Invoice processing", sum: "Six parts built", parts: [["Pipelines", "Built"], ["Metric definitions", "Built"], ["Access rules", "Built"], ["ERP integration", "Built"], ["Quality checks", "Built"], ["Document index", "Built"]] },
    { label: "Use case 2 · Illustrative", name: "Supplier queries", sum: "Five reused, one new", parts: [["Pipelines", "Reused"], ["Metric definitions", "Reused"], ["Access rules", "Reused"], ["ERP integration", "Reused"], ["Quality checks", "Reused"], ["CRM integration", "New"]] },
  ],
  note: "The second use case starts with data that is already connected, checked and owned, so it costs less and goes live sooner.",
} as const;

/** Rokkun ONICX™: the layers built in this stage, under the ones that come later (sections/Onicx.tsx) */
export const onicx = {
  head: {
    chapter: "Rokkun ONICX",
    eyebrow: "Rokkun ONICX™",
    title: "The foundation every agent will stand on.",
    lead: "What we build here is the base of our AI engineering stack.",
  },
  bands: [
    { kind: "far", when: "Comes in Run and scale", layers: [["Outcome layer", "Checked against its baseline"], ["Govern", "One control layer for every team"], ["Assure", "Starts in the pilot"], ["Run", "Starts in the pilot"]] },
    { kind: "next", when: "Comes in Put AI to work", layers: [["Decision layer", "The right technique for each call"], ["Agents and workflows", "Act, or hand over to a person"], ["Applications", "Results where people work"]] },
    { kind: "here", when: "Built here", layers: [["Context and knowledge", "Documents and rules"], ["Data and ontology", "One governed platform"], ["Integrations", "CRM, ERP, files, APIs"]] },
  ],
} as const;
