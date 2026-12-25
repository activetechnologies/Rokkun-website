/* ai-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/ai-engineering.ts. */
import { content, offer, stack } from '@/content/pages/ai-engineering';
import { Dock, Faq, Hero, Paragraph, Section, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { Build, How, Situations, Stack, StartupOffer } from '@/components/phone/startup';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  const p = c.problem;
  return (
    <Situations eyebrow={p.theGapAfterThe} title={p.theDemoWorkedReal} lead={p.aIFeaturesRarelyFail} start={p.whereWeStart} end={p.whatSeparatesYourDemo} items={[
      [p.aNewAINative, p.aIIsTheProduct, p.buildAINative, '#offer-1'],
      [p.aFeaturePromisedTo, p.salesPromisedItIt, p.addAIToYour, '#offer-2'],
      [p.aPrototypeThatBreaks, p.itShinesOnClean, p.prototypeToProduction, '#offer-3'],
      [p.aTeamThatMust, p.yourEngineersOwnThe, p.seeWhatWeTake, '#feature'],
    ]} />
  );
}

function Rokkun() {
  const r = c.rokkun;
  return (
    <Why c={r} title={r.seniorAIEngineersWho} end={[r.checkedAgainst, r.yourReleaseBar]}
      reasons={[[r.engineeringUnderTheHood, r.weFineTuneRoute], [r.measuredNotDemoed, r.everyFeatureShipsAgainst], [r.aISpeedsUsUp, r.aIDraftsCodeTests], [r.yoursFromDayOne, r.codePromptsTestSets]]} />
  );
}

function Questions() {
  const f = c.faq;
  return (
    <Faq c={f} title={f.beforeYouBringIn}
      fit={[[f.theRightFitWhen, [f.youHaveAnAI, f.youCanShareReal, f.someoneCanDecideWhat]], [f.notTheRightFit, [f.youNeedADemo, <>{f.yourDataIsntCollected} <a className="rk-il" href={href('data-engineering')}>{c.offer.dataEngineering}</a>)</>]]]}
      items={([
        [f.whoOwnsTheCode, f.youDoCodePrompts, f.seeWhatYouGet, '#offer'],
        [f.canYouWorkAlongside, f.yesWeJoinYour, c.top.seeHowWeWork, '#feature'],
        [f.whichModelsDoYou, f.whicheverPassesYourTests, f.seeWhenWeUse, '#capabilities'],
        [f.howDoYouStop, f.weGroundAnswersIn, f.seeHowWeSet, '#feature'],
        [f.howDoYouKeep, f.permissionsAreAppliedBefore, f.seeHowWeReady, '#feature'],
        [f.canAnAgentTake, f.onlyWithinLimitsYou, f.seeAgentsAndAgentic, '#capabilities'],
        [f.doYouUseAI, f.yesForDraftsTests, f.seeWhoDecidesWhat, '#feature'],
        [f.canTheModelsRun, f.yesWeCanRun, f.privateAndSovereignAI, href('private-and-sovereign-ai')],
        [f.howFastCanYou, f.signedContractToFirst, c.top.discussYourProject, href('contact')],
        [f.whatHappensAfterLaunch, f.weWatchQualityLatency, f.seeReleaseAndImprove, '#feature'],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.theGapAfterThe], ['offer', offer.eyebrow], ['capabilities', c.capabilities.aIAndMLCapabilities], ['tech', c.tech.technologies], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.aIEngineering} title={`${c.top.shipAIThatWorks} ${c.top.onRealData}`} lead={c.top.weBuildTestAnd} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="ai-engineering" id="capabilities" eyebrow={c.capabilities.aIAndMLCapabilities} title={c.capabilities.everyKindOfAI} lead={c.capabilities.lLMsAndAgentsClassic} />
      <Stack eyebrow={c.tech.technologies} title={c.tech.ourAIAndML} lead={c.tech.commercialAPIsAndOpen} areas={stack} />
      <How of={howWeWork} />
      <Cases page="ai-engineering" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Section id="paper"><PaperFeature page="ai-engineering" /></Section>
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
