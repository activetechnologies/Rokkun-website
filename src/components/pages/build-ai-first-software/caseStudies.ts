/* build-ai-first-software · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  id: 'proof',
  studio: true,
  eyebrow: c.proof.caseStudies,
  title: c.proof.builtAroundThe,
  intro: c.proof.aCRMAJob,
  cases: [
    {
      art: 'fintech',
      name: c.proof.aFirmsOwnCRM,
      client: c.proof.debtManagementFirmUK,
      metrics: [{ value: c.proof.s40Percent, label: c.proof.lowerRunningCostWith }],
      title: c.proof.aDebtManagementFirm,
      text: c.proof.aUKDebtManagement,
      change: {
        before: c.proof.before,
        after: c.proof.after,
        from: [c.proof.perSeatLicenceRising, c.proof.workflowsBentToFit, c.proof.payingForFeaturesNobody],
        to: [c.proof.codeAndIPOwned, c.proof.builtAroundItsOwn, c.proof.newFeaturesAddedWhen],
      },
    },
    {
      art: 'logistics',
      name: c.proof.jobPortal,
      client: c.proof.businessSweden,
      status: c.proof.caseStudyToCome,
      title: c.proof.aIPoweredJobPortal,
      text: c.proof.theStoryAndResult,
    },
    {
      art: 'health',
      name: c.proof.verification,
      client: c.proof.dubai,
      status: c.proof.caseStudyToCome,
      title: c.proof.backgroundVerificationPlatformDubai,
      text: c.proof.theStoryAndResult,
    },
  ],
};
