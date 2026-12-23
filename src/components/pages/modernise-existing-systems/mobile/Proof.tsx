/* modernise-existing-systems · mobile · section "proof": the shared case study section. */
import { CaseStudiesMobile } from '@/components/shared/CaseStudies';
import { caseStudies } from '../caseStudies';

export default function Proof() {
  return <CaseStudiesMobile {...caseStudies} />;
}
