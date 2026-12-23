/* modernise-existing-systems · desktop · section "proof": the shared case study section. */
import { CaseStudiesDesktop } from '@/components/shared/CaseStudies';
import { caseStudies } from '../caseStudies';

export default function Proof() {
  return <CaseStudiesDesktop {...caseStudies} />;
}
