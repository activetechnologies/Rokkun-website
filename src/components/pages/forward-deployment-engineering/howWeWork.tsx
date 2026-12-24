/* forward-deployment-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromYour,
  intro: c.feature.weLearnYourProduct,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.learnYourProduct,
      text: c.feature.ourEngineersWorkInside,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.readsYourCodeDocs },
        { label: c.feature.ourEngineerDecides, text: c.feature.whatIsStandardWhat },
      ],
      own: c.feature.aDeploymentPlaybook,
    },
    {
      title: c.feature.prepareTheCustomer,
      text: c.feature.weMeetTheirIT,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsSecurityAnswersFrom },
        { label: c.feature.ourEngineerDecides, text: c.feature.agreesThePlanWith },
      ],
      own: c.feature.aGoLivePlan,
    },
    {
      title: c.feature.customiseAndDeploy,
      text: c.feature.weBuildTheirCustomisations,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsExtensionsConnectorsInstall },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryChangeRuns },
      ],
      own: c.feature.deploymentCodeInYour,
    },
    {
      title: c.feature.runAndFeedBack,
      text: c.feature.weRunTheCustomer,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.groupsTicketsAndRequests },
        { label: c.feature.ourEngineerDecides, text: c.feature.sortsEachRequestWith },
      ],
      own: c.feature.liveCustomersASorted,
    },
  ],
  note: c.feature.dedicatedForwardDeployedEngineers,
};
