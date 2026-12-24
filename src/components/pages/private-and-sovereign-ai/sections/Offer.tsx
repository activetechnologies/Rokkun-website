/* private-and-sovereign-ai · What we do: the three services in the shared tabs, each with its own sample. The layout for every screen. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { type StudioTab } from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/private-and-sovereign-ai';
import { href } from '@/lib/href';
import Sample from './Sample';

const { offer: o, journey, value } = content.sections;

const tabs: StudioTab[] = [
  {
    name: o.dataRiskReview, title: o.isItSafeTo, text: o.weTraceWhereThe, pointsLabel: o.whatWeDeliver,
    points: [o.aMapOfWhere, o.whoCouldSeeQuestions, o.lawsRegulatorRulesAnd, o.aRecommendedSetupWith],
    gets: [[o.youGet, [o.dataMap, o.accessMap, o.recommendedSetup].join(' · ')], [o.builtWith, [o.dataFlowMapping, o.threatModelling, o.iSO27001Practices]]],
    picture: (
      <Sample label={o.illustrationADataFlow} caption={o.dataFlowMapSample} before={o.mapping} after={o.s2ToCheck}
        rows={[
          { name: o.documents, text: o.yourSystems, tag: o.yours },
          { name: o.searchIndex, text: o.yourAccount, tag: o.yours },
          { name: o.languageModel, text: o.providerCloud, tag: o.check, wait: true },
          { name: o.tracingTool, text: o.outsideSaaS, tag: o.check, wait: true },
          { name: o.chatHistory, text: o.yourAccount, tag: o.yours },
        ]} />
    ),
  },
  {
    name: o.buildAndDeploy, title: o.canWeRunIt, text: o.weBuildTheAI, pointsLabel: o.whatWeDeliver,
    points: [o.searchThatRespectsPermissions, o.personalAndSensitiveDetails, o.modelsDeployedInYour, o.recordsRetentionAndAudit],
    gets: [[o.youGet, [o.workingSystem, o.yourKeys, value.auditLog].join(' · ')], [o.builtWith, o.azureOpenAIAmazonBedrock.split(' · ')]],
    picture: (
      <Sample label={o.illustrationADeploymentChecklist} caption={o.deploymentSample} before={o.s0Of5Set} after={o.s5Of5Set}
        rows={[
          { name: o.region, text: o.yourChosenCountry },
          { name: o.model, text: o.openWeightInYour },
          { name: o.encryptionKeys, text: o.heldByYou },
          { name: o.trainingOnYourData, text: o.off },
          { name: o.logRetention, text: o.s30DaysYourLogs },
        ]} />
    ),
  },
  {
    name: o.testAndProve, title: o.howDoWeProve, text: o.beforeLaunchAndAfter, pointsLabel: o.whatWeDeliver,
    points: [o.attackTestsForPrompt, o.checksThatAnswersNever, o.accuracyTestedOnYour, o.evidenceMappedToISO],
    gets: [[o.youGet, [o.testReport, o.evidencePack, o.reTestAfterChanges].join(' · ')], [o.builtWith, o.trustModelOWASPLLMTop.split(' · ')]],
    picture: (
      <Sample label={o.illustrationAnIndependentTest} caption={o.testReportSample} before={o.running} after={o.allPassed} result={o.readyForGoLive}
        rows={[
          { name: o.promptInjection, tag: o.s48Of48Blocked },
          { name: o.answersOutsidePermissions, tag: o.s0Found },
          { name: o.answersWithASource, tag: o.s97Of100 },
          { name: o.personalDataInLogs, tag: o.masked },
        ]} />
    ),
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={o.whatWeDo} eyebrow={o.whatWeDo} title={o.threeServicesFromFirst} lead={o.weStartWithOne}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{o.vendorNeutral}</b> {o.weWorkWithOpenAI}</span>
        <span className="of-q">{o.wantAReadyPlatform}<a className="stb-l" href="#lyzr"><span>{o.ourLyzrPartnership}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{o.alreadyRunningAI}<a className="stb-l" href={href('run-and-scale')}><span>{journey.runAndScale}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
