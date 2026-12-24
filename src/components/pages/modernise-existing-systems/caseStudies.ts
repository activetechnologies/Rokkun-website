/* modernise-existing-systems · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  id: 'proof',
  studio: true,
  eyebrow: c.proof.caseStudies,
  title: c.proof.oldSystemsReplaced,
  intro: c.proof.aCRMRebuilt,
  cases: [
    {
      art: 'fintech',
      name: c.proof.saaSToOwned,
      client: c.proof.debtManagementFirmUK,
      metrics: [{ value: c.proof.s40Percent, label: c.proof.lowerCostWithCustom }],
      title: c.proof.aFirmsOwnCRM,
      text: c.proof.aUKDebtManagement,
      change: {
        before: c.top.before,
        after: c.top.after,
        from: [c.proof.perSeatLicenceRising, c.proof.workflowsBentToFit, c.proof.payingForFeaturesNobody],
        to: [c.proof.codeAndIPOwned, c.proof.builtAroundItsOwn, c.proof.newFeaturesAddedWhen],
      },
    },
    {
      art: 'logistics',
      name: c.proof.stagedModernisation,
      client: c.proof.phpNetOrJava,
      status: c.proof.caseStudyToCome,
      title: c.proof.aPHPNETOr,
      text: c.proof.theStoryAndResult,
    },
  ],
};
