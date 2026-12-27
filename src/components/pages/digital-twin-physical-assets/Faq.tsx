/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBuildA} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.oneMachineOrLine, f.itAlreadyHasA, f.someoneUsuallyThePlant] },
        { name: f.notTheRightFit, list: [f.youWantAShowpiece, <FitLink key="l" text={f.noMachineOrMaintenance} label={c.offer.prepareYourDataAnd} to="data-and-systems" />] },
      ]}
      items={[
        { q: f.whatIsADigital, a: f.aLiveModelOf, link: { label: f.seeWhatATwin, to: '#twin' } },
        { q: f.weAlreadyHaveSCADA, a: f.sCADAShowsWhatIs, link: { label: f.seeWhatATwin, to: '#twin' } },
        { q: f.isIoTPartOf, a: f.yesIoTIsThe, link: { label: f.seeTheStack, to: '#sempta' } },
        { q: f.ourMaintenanceTeamKnows, a: f.theyDoAndThe, link: { label: f.seeTheQuestionsIt, to: '#signs' } },
        { q: f.howSoonWillWe, a: f.youSeeHowAccurate, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.isThisJustPredictive, a: f.noFewerBreakdownsIs, link: { label: f.seeWhatYouGet, to: '#value' } },
        { q: f.whereShouldWeStart, a: f.usuallyWithTheMachine, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.weBuildMachinesCan, a: f.yesWeCanBuild, link: { label: f.seeNewWaysTo, to: '#value' } },
        { q: f.doWeNeedNew, a: f.usuallyNotToStart, link: { label: f.seeHowItConnects, to: '#hood' } },
        { q: f.canYouConnectTo, a: f.yesThroughStandardProtocols, link: { label: f.seeHowItConnects, to: '#hood' } },
        { q: f.canItRunOn, a: f.yesTheTwinCan, link: { label: f.seeWhereItRuns, to: '#hood' } },
        { q: f.doesItWorkWith, a: f.yesJobsTheTwin, link: { label: f.seeWhatWeDo, to: '#offer' } },
        { q: f.whoseDataIsIt, a: f.yourDataIsAlways, link: { label: f.seeWhyRokkun, to: '#rokkun' } },
        { q: f.howIsItPriced, a: f.aFixedFeeFor, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
