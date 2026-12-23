/* forward-deployment-engineering · mobile · section "cases": the shared case study section. */
import { CaseStudiesMobile } from '@/components/shared/CaseStudies';
import { caseStudies } from '../caseStudies';

export default function Cases() {
  return <CaseStudiesMobile {...caseStudies} />;
}
