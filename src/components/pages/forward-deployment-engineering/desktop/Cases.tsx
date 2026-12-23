/* forward-deployment-engineering · desktop · section "cases": the shared case study section. */
import { CaseStudiesDesktop } from '@/components/shared/CaseStudies';
import { caseStudies } from '../caseStudies';

export default function Cases() {
  return <CaseStudiesDesktop {...caseStudies} />;
}
