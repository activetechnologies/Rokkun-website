/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouScale} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.atLeastOneUse, f.moreTeamsWantAI, f.severalAISystemsOr] },
        { name: f.notTheRightFit, list: [<FitLink key="l" text={f.noPilotHasProved} label={c.layer.putAIToWork} to="put-ai-to-work" />, f.youWantAPlatform] },
      ]}
      items={[
        { q: f.howDoWeKnow, a: f.atEveryReviewYou, link: { label: f.seeHowWeProve, to: '#portfolio' } },
        { q: f.howIsItPriced, a: f.outcomeDrivenWeAgree, link: { label: f.talkToASpecialist, to: 'contact' } },
        { q: f.isSupportRoundThe, a: f.ifYouNeedIt, link: { label: f.seeHowWeRun, to: '#run' } },
        { q: f.doWeNeedA, a: f.noWeBuildIn, link: { label: f.seeTheApproach, to: '#layer' } },
        { q: f.canWeTakeIt, a: f.yesHandoverIncludesThe, link: { label: f.seeHowWeRun, to: '#run' } },
        { q: f.doYouOnlyRun, a: f.noAgentsWeBuild, link: { label: f.seeTheApproach, to: '#layer' } },
        { q: f.whenDoesAnAgent, a: f.whenItsTracesShow, link: { label: f.seeHowWeImprove, to: '#trace' } },
        { q: f.willTracesStoreSensitive, a: f.sensitiveFieldsAreMasked, link: { label: f.seeHowWeImprove, to: '#trace' } },
        { q: f.whatDoesReinforcementLearning, a: f.correctionsAndOutcomesBecome, link: { label: f.seeHowWeImprove, to: '#trace' } },
        { q: f.howManyUseCases, a: f.itIsBuiltTo, link: { label: f.seeTheApproach, to: '#layer' } },
        { q: f.whatHappensWhenA, a: f.wePinModelVersions, link: { label: f.seeTheApproach, to: '#layer' } },
      ]}
    />
  );
}
