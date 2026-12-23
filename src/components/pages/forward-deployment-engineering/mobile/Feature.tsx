/* forward-deployment-engineering · mobile · section "feature": the shared How we work section. */
import { HowWeWorkMobile } from '@/components/shared/HowWeWork';
import { howWeWork } from '../howWeWork';

export default function Feature() {
  return <HowWeWorkMobile {...howWeWork} />;
}
