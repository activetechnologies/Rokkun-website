/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouModernise} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.aSystemTheBusiness, f.aIOrNewIntegrations, f.youNeedItTo] },
        { name: f.notTheRightFit, list: [f.theSystemRunsOn, <FitLink key="l" text={f.youNeedABrand} label={c.offer.buildAIFirstSoftware} to="build-ai-first-software" />] },
      ]}
      items={[
        { q: f.shouldWeRewriteFrom, a: f.usuallyInStagesA, link: { label: f.seeTheFourOptions, to: '#ready' } },
        { q: f.howDoYouAvoid, a: f.oldAndNewRun, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.howLongDoesIt, a: f.theModernisationMapTakes, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.whichTechnologiesDoYou, a: f.pHPNETAndJava, link: { label: f.seeWhatWeDo, to: '#offer' } },
        { q: f.willWeLoseData, a: f.noRecordMovesWithout, link: { label: f.seeHowYourData, to: '#scope' } },
        { q: f.doesAIDoThe, a: f.aIHelpsUsRead, link: { label: f.seeWhatWeDo, to: '#offer' } },
        { q: f.canWeKeepChanging, a: f.yesBecauseWeWork, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.willOurTeamsHave, a: f.noWeRedesignThe, link: { label: f.seeWhatWeDo, to: '#offer' } },
        { q: f.whatDoesItCost, a: f.theMapIsA, link: { label: f.talkToASpecialist, to: 'contact' } },
        { q: f.whoOwnsTheResult, a: f.youOwnAllThe, link: { label: f.talkToASpecialist, to: 'contact' } },
      ]}
    />
  );
}
