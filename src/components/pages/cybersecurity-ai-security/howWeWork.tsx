/* cybersecurity-ai-security · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromUnknown,
  intro: c.feature.aIToolsSpeedUp,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.mapTheRisk,
      text: c.feature.weLookAtThe,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.scansCodeCloudAnd },
        { label: c.feature.ourEngineerDecides, text: c.feature.ranksRisksByReal },
      ],
      own: c.feature.aRiskMapAnd,
    },
    {
      title: c.feature.fixWhatMatters,
      text: c.feature.twoWeekSprintsThat,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsFixesAndConfig },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryChange },
      ],
      own: c.feature.fixesInYourRepository,
    },
    {
      title: c.feature.buildItIn,
      text: c.feature.scanningGuardrailsAccessRules,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.checksEveryPullRequest },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsTheRulesAnd },
      ],
      own: c.feature.securityChecksInCI,
    },
    {
      title: c.feature.proveAndKeepWatch,
      text: c.feature.anIndependentPenTest,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.collectsEvidenceGroupsAlerts },
        { label: c.feature.ourEngineerDecides, text: c.feature.handlesFindingsAndIncidents },
      ],
      own: c.feature.reportsEvidenceAndRunbooks,
    },
  ],
  note: c.feature.fixedFeeForA,
};
