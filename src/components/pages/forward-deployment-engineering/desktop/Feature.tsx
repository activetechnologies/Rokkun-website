/* forward-deployment-engineering · desktop · section "feature": the shared How we work section. */
import { HowWeWorkDesktop } from '@/components/shared/HowWeWork';
import { howWeWork } from '../howWeWork';

export default function Feature() {
  return <HowWeWorkDesktop {...howWeWork} />;
}
